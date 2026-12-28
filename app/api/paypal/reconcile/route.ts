import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { customerIdentity, originMatches } from '@/lib/customer'
import { hasPayPalMerchantConfiguration, isPayPalId } from '@/lib/paypal-server'
import { findLocalOrder, recoverOrder } from '@/lib/paypal-delivery'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
const headers = { 'Cache-Control': 'private, no-store' }

// Recovery after a browser disconnect, expired checkout cookie or lost webhook.
// Authenticated ownership + strict same-origin POST; provider LOOKUP only.
// Never approves or charges an order from a customer's account page.
export async function POST(request: NextRequest) {
  if (!originMatches(request)) return NextResponse.json({ error: 'Origin not allowed' }, { status: 403, headers })
  if (Number(request.headers.get('content-length') || 0) > 1024)
    return NextResponse.json({ error: 'Request too large' }, { status: 413, headers })
  if (!hasPayPalMerchantConfiguration())
    return NextResponse.json({ error: 'PayPal not configured' }, { status: 503, headers })

  const input = await request.json().catch(() => null)
  if (!isPayPalId(input?.orderId))
    return NextResponse.json({ error: 'Invalid order reference' }, { status: 400, headers })

  try {
    const me = await customerIdentity()
    if (!me) return NextResponse.json({ error: 'Sign in first' }, { status: 401, headers })
    const db = createServiceClient()
    const local = await findLocalOrder(db, input.orderId)
    if (!local || local.row.customer_user_id !== me.id)
      return NextResponse.json({ error: 'Order not found' }, { status: 404, headers })

    const result = await recoverOrder(db, local)
    const message = result.status === 'completed'
      ? 'Payment confirmed. Your PDFs are ready in your account.'
      : result.status === 'refunded'
        ? 'This payment was refunded or reversed. Contact support if needed.'
        : 'Payment is not yet confirmed. If PayPal charged you, do not pay again; check shortly or contact support.'
    return NextResponse.json({ status: result.status, message }, { headers })
  } catch {
    console.error('Account PayPal reconciliation needs review')
    return NextResponse.json({ error: 'Payment check unavailable. If charged, do not pay again. Try later or contact support.' }, { status: 503, headers })
  }
}
