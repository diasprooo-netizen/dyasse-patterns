import { createHash } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { customerIdentity, originMatches } from '@/lib/customer'
import { hasPayPalMerchantConfiguration, isPayPalId } from '@/lib/paypal-server'
import { readLocalOrder, recoverOrder } from '@/lib/paypal-delivery'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function POST(req: NextRequest) {
  if (!originMatches(req)) return NextResponse.json({ error: 'Origin not allowed' }, { status: 403 })
  if (!hasPayPalMerchantConfiguration()) return NextResponse.json({ error: 'PayPal unavailable' }, { status: 503 })
  if (Number(req.headers.get('content-length') || 0) > 1024) return NextResponse.json({ error: 'Request too large' }, { status: 413 })
  const input = await req.json().catch(() => null)
  const orderId = input?.orderId
  const claim = req.cookies.get('dyasse_cart_claim')?.value
  if (!isPayPalId(orderId) || !claim || !/^[a-f0-9]{64}$/.test(claim))
    return NextResponse.json({ error: 'Invalid checkout session. Check your account orders before paying again.' }, { status: 403 })

  try {
    const me = await customerIdentity()
    if (!me) return NextResponse.json({ error: 'Sign in required' }, { status: 401 })
    const db = createServiceClient()
    const local = await readLocalOrder(db, 'cart', orderId)
    if (!local || local.row.customer_user_id !== me.id
        || local.row.checkout_claim_hash !== createHash('sha256').update(claim).digest('hex'))
      return NextResponse.json({ error: 'Checkout does not match your account' }, { status: 403 })
    const result = await recoverOrder(db, local, { allowCapture: true })
    if (result.status !== 'completed') return NextResponse.json({
      error: 'Payment is not confirmed or was refunded. Check your account before paying again.',
      accountUrl: '/account/orders',
    }, { status: 409, headers: { 'Cache-Control': 'private, no-store' } })
    const response = NextResponse.json({
      orderId, accountUrl: '/account/orders', itemCount: result.itemCount, alreadyProcessed: result.alreadyProcessed,
    }, { headers: { 'Cache-Control': 'private, no-store' } })
    response.cookies.set('dyasse_cart_claim', '', { path: '/api/cart', maxAge: 0, httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' })
    return response
  } catch {
    console.error('PayPal cart capture/delivery recovery needs review')
    return NextResponse.json({
      error: 'If PayPal charged you, do not pay again. Check payment in your account, or contact support with your PayPal receipt.',
      accountUrl: '/account/orders',
    }, { status: 503, headers: { 'Cache-Control': 'private, no-store' } })
  }
}
