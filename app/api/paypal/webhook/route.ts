import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase/service'
import { callPayPal, hasPayPalMerchantConfiguration, isPayPalId, object } from '@/lib/paypal-server'
import { findLocalOrder, recoverOrder, revokeCapture } from '@/lib/paypal-delivery'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function linkedCaptureId(links: unknown): string | null {
  if (!Array.isArray(links)) return null
  // Some refund notifications use an "up" link to the captured payment.
  // Extract only a validated ID; never fetch a URL provided by a webhook.
  for (const value of links) {
    const link = object(value)
    if (link?.rel !== 'up' || typeof link.href !== 'string') continue
    try {
      const url = new URL(link.href)
      const match = /^\/v2\/payments\/captures\/([A-Z0-9-]{8,40})$/.exec(url.pathname)
      if (url.protocol === 'https:'
          && ['api.paypal.com', 'api-m.paypal.com', 'api.sandbox.paypal.com', 'api-m.sandbox.paypal.com'].includes(url.hostname)
          && !url.port && !url.username && !url.password && !url.search && !url.hash && match) return match[1]
    } catch { /* invalid link */ }
  }
  return null
}

// A verified PayPal callback is the recovery mechanism when a captured payment
// reached the provider but the browser disconnected or the DB write failed.
export async function POST(request: NextRequest) {
  const webhookId = process.env.PAYPAL_WEBHOOK_ID
  if (!webhookId || !hasPayPalMerchantConfiguration())
    return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 })
  if (Number(request.headers.get('content-length') || 0) > 65536)
    return NextResponse.json({ error: 'Payload too large' }, { status: 413 })
  const required = [
    'paypal-transmission-id', 'paypal-transmission-time',
    'paypal-cert-url', 'paypal-auth-algo', 'paypal-transmission-sig',
  ] as const
  if (required.some(name => !request.headers.get(name)))
    return NextResponse.json({ error: 'Missing signature headers' }, { status: 400 })

  let event
  try {
    const raw = await request.text()
    if (Buffer.byteLength(raw) > 65536) return NextResponse.json({ error: 'Payload too large' }, { status: 413 })
    event = object(JSON.parse(raw))
    if (!event || typeof event.event_type !== 'string')
      return NextResponse.json({ error: 'Malformed event' }, { status: 400 })
  } catch { return NextResponse.json({ error: 'Malformed event' }, { status: 400 }) }

  try {
    const verification = await callPayPal('/v1/notifications/verify-webhook-signature', 'POST', {
      auth_algo: request.headers.get('paypal-auth-algo'),
      cert_url: request.headers.get('paypal-cert-url'),
      transmission_id: request.headers.get('paypal-transmission-id'),
      transmission_sig: request.headers.get('paypal-transmission-sig'),
      transmission_time: request.headers.get('paypal-transmission-time'),
      webhook_id: webhookId,
      webhook_event: event,
    })
    if (verification.verification_status !== 'SUCCESS')
      return NextResponse.json({ error: 'Invalid signature' }, { status: 403 })

    const completed = event.event_type === 'PAYMENT.CAPTURE.COMPLETED'
    const refunded = event.event_type === 'PAYMENT.CAPTURE.REFUNDED'
    const reversed = event.event_type === 'PAYMENT.CAPTURE.REVERSED'
    if (!(completed || refunded || reversed)) return NextResponse.json({ received: true })

    const resource = object(event.resource)
    const related = object(object(resource?.supplementary_data)?.related_ids)
    const captureId = refunded
      ? related?.capture_id || linkedCaptureId(resource?.links)
      : resource?.id
    if (!isPayPalId(captureId)) throw new Error('Payment webhook missing capture identifier')
    if (related?.order_id !== undefined && !isPayPalId(related.order_id))
      throw new Error('Invalid webhook order identifier')

    const db = createServiceClient()
    // Signed unrelated merchant events should not touch our DB.
    const declaredOrderId = related?.order_id
    let local = isPayPalId(declaredOrderId) ? await findLocalOrder(db, declaredOrderId) : null
    if (declaredOrderId && !local) return NextResponse.json({ received: true })
    const details = await callPayPal('/v2/payments/captures/' + captureId, 'GET')
    const providerOrderId = object(object(details.supplementary_data)?.related_ids)?.order_id
    if (details.id !== captureId || !isPayPalId(providerOrderId)
        || (declaredOrderId && providerOrderId !== declaredOrderId))
      throw new Error('Payment webhook identity mismatch')
    local = local || await findLocalOrder(db, providerOrderId)
    if (!local) return NextResponse.json({ received: true })

    if (completed) {
      // Duplicate events after a refund may never grant access again.
      const result = await recoverOrder(db, local, { eventCaptureId: captureId })
      if (result.status === 'pending') throw new Error('Completed payment could not be reconciled')
    } else {
      await revokeCapture(db, local, details, captureId)
    }
    return NextResponse.json({ received: true })
  } catch {
    // Non-2xx asks PayPal to retry. Do not acknowledge an unpersisted result.
    console.error('PayPal webhook recovery needs review')
    return NextResponse.json({ error: 'Webhook handling failed' }, { status: 503 })
  }
}
