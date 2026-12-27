import { createHash } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { hasPayPalMerchantConfiguration, isPayPalId } from '@/lib/paypal-server'
import { readLocalOrder, recoverOrder } from '@/lib/paypal-delivery'
import { customerIdentity } from '@/lib/customer'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  if (request.headers.get('origin') !== request.nextUrl.origin)
    return NextResponse.json({ error: 'Origin not allowed' }, { status: 403 })
  if (Number(request.headers.get('content-length') || 0) > 2048)
    return NextResponse.json({ error: 'Invalid request' }, { status: 413 })
  if (!hasPayPalMerchantConfiguration())
    return NextResponse.json({ error: 'PayPal not configured' }, { status: 503 })

  let orderId: unknown
  try { orderId = (await request.json() as { orderId?: unknown }).orderId } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
  if (!isPayPalId(orderId))
    return NextResponse.json({ error: 'Invalid order ID' }, { status: 400 })
  const claim = request.cookies.get('dyasse_paypal_claim')?.value
  if (!claim || !/^[a-f0-9]{64}$/.test(claim))
    return NextResponse.json({ error: 'Checkout session expired. Check your account orders before paying again.' }, { status: 403 })

  try {
    const me = await customerIdentity()
    if (!me) return NextResponse.json({ error: 'Sign in to finish your order.' }, { status: 401 })
    const db = createServiceClient()
    const local = await readLocalOrder(db, 'single', orderId)
    if (!local || local.row.customer_user_id !== me.id
        || local.row.checkout_claim_hash !== createHash('sha256').update(claim).digest('hex'))
      return NextResponse.json({ error: 'Checkout order not found for this session' }, { status: 403 })

    const result = await recoverOrder(db, local, { allowCapture: true, immediateToken: true })
    if (result.status !== 'completed') return NextResponse.json({
      error: 'Payment is not confirmed or was refunded. Check your account before paying again.',
      accountUrl: '/account/orders',
    }, { status: 409, headers: { 'Cache-Control': 'private, no-store' } })

    const response = NextResponse.json({
      downloadUrl: result.downloadUrl, orderId, accountUrl: '/account/orders',
      alreadyProcessed: result.alreadyProcessed,
    }, { headers: { 'Cache-Control': 'private, no-store' } })
    response.cookies.set('dyasse_paypal_claim', '', { path: '/api/paypal', maxAge: 0, httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' })
    return response
  } catch {
    console.error('PayPal capture/delivery recovery needs review')
    return NextResponse.json({
      error: 'If PayPal took your payment, do not pay twice. Check payment in your account, or contact support with your order reference.',
      accountUrl: '/account/orders',
    }, { status: 503, headers: { 'Cache-Control': 'private, no-store' } })
  }
}
