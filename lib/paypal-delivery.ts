import 'server-only'
import { createHash, randomBytes } from 'node:crypto'
import { createServiceClient } from '@/lib/supabase/service'
import {
  callPayPal, completedCapture, isPayPalId, matchingUnit, matchingCaptureDetails,
  paypalMerchantId, object, type CaptureExpectation, type VerifiedCapture, type PayPalResponse,
} from '@/lib/paypal-server'

type DB = ReturnType<typeof createServiceClient>
export type OrderKind = 'single' | 'cart'
export type StoredOrder = {
  id: string
  product_id?: string
  paypal_order_id: string
  paypal_capture_id: string | null
  customer_user_id: string
  customer_email: string | null
  checkout_claim_hash: string
  amount_cents: number
  currency: string
  status: string
}
export type LocalOrder = { kind: OrderKind; row: StoredOrder }
export type Delivery = {
  status: 'completed' | 'refunded' | 'pending'
  downloadUrl?: string
  itemCount?: number
  alreadyProcessed?: boolean
}

const commonFields = 'id,paypal_order_id,paypal_capture_id,customer_user_id,customer_email,checkout_claim_hash,amount_cents,currency,status'
const accountDownload = (id: string) => '/api/account/orders/' + id + '/download'
const tableName = (kind: OrderKind) => kind === 'single' ? 'paypal_orders' : 'paypal_cart_orders'

export async function readLocalOrder(db: DB, kind: OrderKind, orderId: string): Promise<LocalOrder | null> {
  const { data, error } = await db.from(tableName(kind))
    .select(commonFields + (kind === 'single' ? ',product_id' : ''))
    .eq('paypal_order_id', orderId).maybeSingle()
  if (error) throw new Error('Could not read local payment order')
  return data ? { kind, row: data as unknown as StoredOrder } : null
}

export async function findLocalOrder(db: DB, orderId: string): Promise<LocalOrder | null> {
  const [single, cart] = await Promise.all([
    readLocalOrder(db, 'single', orderId),
    readLocalOrder(db, 'cart', orderId),
  ])
  if (single && cart) throw new Error('Ambiguous local PayPal order')
  return single || cart
}

function expectation(local: LocalOrder): CaptureExpectation {
  const merchantId = paypalMerchantId()
  const referenceId = local.kind === 'single' ? local.row.product_id : local.row.id
  if (!merchantId || !referenceId || !isPayPalId(local.row.paypal_order_id)
      || local.row.currency !== 'USD' || !Number.isSafeInteger(local.row.amount_cents)
      || local.row.amount_cents <= 0 || !local.row.customer_user_id) {
    throw new Error('Local order or merchant could not be verified')
  }
  return { merchantId, referenceId, orderId: local.row.paypal_order_id, amountCents: local.row.amount_cents }
}

async function cartItemCount(db: DB, local: LocalOrder): Promise<number | undefined> {
  if (local.kind === 'single') return undefined
  const { data: items, error } = await db.from('paypal_cart_order_items')
    .select('product_id,price_cents,digital_file_path').eq('cart_order_id', local.row.id)
  if (error || !items?.length || items.length > 8
      || items.some(x => typeof x.product_id !== 'string'
        || !Number.isSafeInteger(x.price_cents) || Number(x.price_cents) <= 0
        || typeof x.digital_file_path !== 'string' || !/^DYS-\d{4}\/Pattern\.pdf$/.test(x.digital_file_path))
      || new Set(items.map(x => x.product_id)).size !== items.length
      || items.reduce((sum, x) => sum + Number(x.price_cents), 0) !== local.row.amount_cents) {
    throw new Error('Order items cannot be verified')
  }
  return items.length
}

function completedDelivery(local: LocalOrder, itemCount?: number, alreadyProcessed = true): Delivery {
  return {
    status: 'completed',
    ...(local.kind === 'single' ? { downloadUrl: accountDownload(local.row.id) } : { itemCount }),
    alreadyProcessed,
  }
}

// Optional receipt, issued only by the winning created->completed transition.
// A mail failure must not undo a confirmed purchase or make retry charge again.
async function optionalReceipt(local: LocalOrder, itemCount?: number) {
  if (!local.row.customer_email || !process.env.RESEND_API_KEY || !process.env.DYASSE_RECEIPT_FROM_EMAIL) return
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + process.env.RESEND_API_KEY,
        'Content-Type': 'application/json',
        'Idempotency-Key': 'paypal-receipt-' + local.row.paypal_order_id,
      },
      body: JSON.stringify({
        from: process.env.DYASSE_RECEIPT_FROM_EMAIL,
        to: [local.row.customer_email],
        subject: local.kind === 'single' ? 'Dyasse Shop: your PDF purchase' : 'Dyasse Shop: your pattern bundle',
        text: 'Your ' + (itemCount || 1) + ' purchased digital PDF pattern(s) can be accessed securely in your Dyasse account:\n'
          + 'https://dyasse.com/account/orders\n\nPayPal order: ' + local.row.paypal_order_id
          + '\n\nDigital patterns only. No physical item is shipped.',
      }),
      signal: AbortSignal.timeout(8_000),
    })
    if (!response.ok) throw new Error('Receipt provider returned HTTP ' + response.status)
  } catch { console.error('Optional PayPal receipt delivery failed') }
}

async function persistCompletion(
  db: DB, local: LocalOrder, capture: VerifiedCapture, itemCount?: number, immediateToken = false,
): Promise<Delivery> {
  const token = local.kind === 'single' && immediateToken ? randomBytes(32).toString('hex') : null
  const fields = {
    status: 'completed',
    paypal_capture_id: capture.id,
    payer_email: capture.payerEmail,
    completed_at: new Date().toISOString(),
    ...(token ? {
      download_token_hash: createHash('sha256').update(token).digest('hex'),
      download_token_expires_at: new Date(Date.now() + 90 * 86400000).toISOString(),
    } : {}),
  }

  // CAS makes a duplicate browser callback and a concurrent webhook harmless.
  // Refunded is terminal: only a created order may ever grant new access.
  const { data: changed, error } = await db.from(tableName(local.kind))
    .update(fields).eq('id', local.row.id).eq('paypal_order_id', local.row.paypal_order_id)
    .eq('status', 'created').select('id').maybeSingle()

  // A DB response can be lost after a successful commit. Re-read, never assert
  // success merely because PayPal captured. Recovery uses the account download.
  const latest = await readLocalOrder(db, local.kind, local.row.paypal_order_id)
  if (!latest || latest.row.id !== local.row.id) throw new Error('Payment record unavailable')
  if (latest.row.status === 'refunded') return { status: 'refunded' }
  if (latest.row.status !== 'completed' || latest.row.paypal_capture_id !== capture.id) {
    throw new Error('Payment completed but delivery could not be persisted')
  }
  if (!error && changed) {
    await optionalReceipt(latest, itemCount)
    return {
      ...completedDelivery(latest, itemCount, false),
      ...(token ? { downloadUrl: '/api/download/' + token } : {}),
    }
  }
  return completedDelivery(latest, itemCount)
}

export async function recoverOrder(
  db: DB, local: LocalOrder, options: { allowCapture?: boolean; immediateToken?: boolean; eventCaptureId?: string } = {},
): Promise<Delivery> {
  const expected = expectation(local)
  if (local.row.status === 'refunded') return { status: 'refunded' }
  if (!['created', 'completed'].includes(local.row.status)) return { status: 'pending' }
  const itemCount = await cartItemCount(db, local)

  if (local.row.status === 'completed' && !options.eventCaptureId) {
    // No provider charge or bearer key rotation on a legitimate repeat.
    return completedDelivery(local, itemCount)
  }

  let order = await callPayPal('/v2/checkout/orders/' + expected.orderId, 'GET')
  if (!matchingUnit(order, expected)) return { status: 'pending' }
  if (options.allowCapture && order.status === 'APPROVED') {
    // Only the original authorized browser capture may charge; the webhook
    // and account recovery never POST to /capture. Retain the previous
    // deterministic PayPal-Request-Id so retries/concurrent calls do not
    // capture twice. Always fetch current authoritative state afterwards.
    try {
      await callPayPal('/v2/checkout/orders/' + expected.orderId + '/capture', 'POST', {}, expected.orderId.slice(0, 36))
    } catch { /* outcome may be unknown; verify by GET */ }
    order = await callPayPal('/v2/checkout/orders/' + expected.orderId, 'GET')
  }
  const capture = completedCapture(order, expected)
  if (!capture) return { status: 'pending' }
  if (options.eventCaptureId && capture.id !== options.eventCaptureId) {
    throw new Error('PayPal webhook capture does not match stored order')
  }
  const details = await callPayPal('/v2/payments/captures/' + capture.id, 'GET')
  if (!matchingCaptureDetails(details, expected, capture.id)) throw new Error('PayPal captured payment mismatch')
  if (details.status !== 'COMPLETED' || details.final_capture !== true) return { status: 'pending' }
  if (local.row.status === 'completed') {
    if (local.row.paypal_capture_id !== capture.id) throw new Error('Completed capture ID conflict')
    return completedDelivery(local, itemCount)
  }
  return await persistCompletion(db, local, capture, itemCount, !!options.immediateToken)
}

// A signed refund/reversal can arrive before the completed event or before the
// browser's persistence. Resolve original order from captured payment, validate
// seller/amount/identity, and write a terminal state even if no capture ID was
// previously recorded. A partially refunded digital purchase is also revoked,
// as the pre-existing policy did for refund events.
export async function revokeCapture(
  db: DB, local: LocalOrder, details: PayPalResponse, captureId: string,
): Promise<void> {
  const expected = expectation(local)
  if (!matchingCaptureDetails(details, expected, captureId)
      || (local.row.paypal_capture_id && local.row.paypal_capture_id !== captureId)) {
    throw new Error('Refund/reversal capture mismatch')
  }
  const order = await callPayPal('/v2/checkout/orders/' + expected.orderId, 'GET')
  const unit = matchingUnit(order, expected)
  const captures = object(unit?.payments)?.captures
  if (!unit || !Array.isArray(captures) || captures.length !== 1
      || object(captures[0])?.id !== captureId) throw new Error('Refund order identity mismatch')

  if (local.row.status === 'refunded') return
  const { error } = await db.from(tableName(local.kind)).update({
    status: 'refunded',
    paypal_capture_id: captureId,
    ...(local.kind === 'single' ? { download_token_hash: null, download_token_expires_at: null } : {}),
  }).eq('id', local.row.id).eq('paypal_order_id', local.row.paypal_order_id)
    .in('status', ['created', 'completed'])
  if (error) throw new Error('Could not revoke refunded order')
  const latest = await readLocalOrder(db, local.kind, expected.orderId)
  if (latest?.row.status !== 'refunded' || latest.row.paypal_capture_id !== captureId)
    throw new Error('Refund status could not be confirmed')
}
