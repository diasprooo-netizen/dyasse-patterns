import 'server-only'

export type PayPalResponse = Record<string, unknown>

function paypalApiBase(): string {
  return process.env.PAYPAL_ENVIRONMENT === 'live'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com'
}

export function hasPayPalCredentials() {
  return !!(process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET)
}

// Required at release: verified seller's 13-character PayPal merchant account ID.
// Do not derive a trusted merchant from a buyer's order or webhook payload.
export function paypalMerchantId(): string | null {
  const id = process.env.PAYPAL_MERCHANT_ID
  return typeof id === 'string' && /^[A-Z0-9]{13}$/.test(id) ? id : null
}

export function hasPayPalMerchantConfiguration() {
  return hasPayPalCredentials() && !!paypalMerchantId()
}

async function accessToken(): Promise<string> {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
  const clientSecret = process.env.PAYPAL_CLIENT_SECRET
  if (!clientId || !clientSecret) throw new Error('PayPal merchant API not configured')
  const response = await fetch(paypalApiBase() + '/v1/oauth2/token', {
    method: 'POST',
    headers: {
      Authorization: 'Basic ' + Buffer.from(clientId + ':' + clientSecret).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) throw new Error('PayPal merchant authentication failed')
  const data = await response.json() as { access_token?: string }
  if (!data.access_token) throw new Error('Missing PayPal access token')
  return data.access_token
}

export async function callPayPal(
  path: string,
  method: 'GET' | 'POST',
  payload?: unknown,
  requestId?: string,
): Promise<PayPalResponse> {
  const token = await accessToken()
  const response = await fetch(paypalApiBase() + path, {
    method,
    headers: {
      Authorization: 'Bearer ' + token,
      'Content-Type': 'application/json',
      ...(requestId ? { 'PayPal-Request-Id': requestId } : {}),
    },
    ...(payload === undefined ? {} : { body: JSON.stringify(payload) }),
    cache: 'no-store',
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) throw new Error('PayPal order service returned HTTP ' + response.status)
  return await response.json() as PayPalResponse
}

export type CaptureExpectation = {
  orderId: string
  referenceId: string
  amountCents: number
  merchantId: string
}

export function isPayPalId(value: unknown): value is string {
  return typeof value === 'string' && /^[A-Z0-9-]{8,40}$/.test(value)
}

export function object(value: unknown): PayPalResponse | null {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? value as PayPalResponse : null
}

function matchesAmount(value: unknown, cents: number): boolean {
  const amount = object(value)
  return Number.isSafeInteger(cents) && cents > 0 && !!amount
    && amount.currency_code === 'USD' && typeof amount.value === 'string'
    && /^\d+\.\d{2}$/.test(amount.value)
    && Number(amount.value.replace('.', '')) === cents
}

// Always use the full, merchant-authenticated Show order details representation.
export function matchingUnit(order: PayPalResponse, expected: CaptureExpectation): PayPalResponse | null {
  if (!isPayPalId(expected.orderId) || !/^[A-Z0-9]{13}$/.test(expected.merchantId)
      || order.id !== expected.orderId || order.intent !== 'CAPTURE'
      || !Array.isArray(order.purchase_units) || order.purchase_units.length !== 1) return null
  const unit = object(order.purchase_units[0])
  if (!unit || unit.reference_id !== expected.referenceId
      || unit.custom_id !== expected.referenceId
      || object(unit.payee)?.merchant_id !== expected.merchantId
      || !matchesAmount(unit.amount, expected.amountCents)) return null
  return unit
}

export type VerifiedCapture = { id: string; payerEmail: string | null }

export function completedCapture(order: PayPalResponse, expected: CaptureExpectation): VerifiedCapture | null {
  if (order.status !== 'COMPLETED') return null
  const unit = matchingUnit(order, expected)
  const captures = object(unit?.payments)?.captures
  if (!unit || !Array.isArray(captures) || captures.length !== 1) return null
  const capture = object(captures[0])
  if (!capture || capture.status !== 'COMPLETED' || capture.final_capture !== true
      || !isPayPalId(capture.id)
      || (capture.custom_id !== undefined && capture.custom_id !== expected.referenceId)
      || !matchesAmount(capture.amount, expected.amountCents)) return null
  const payee = object(capture.payee)
  if (payee && payee.merchant_id !== expected.merchantId) return null
  const payer = object(order.payer)
  const email = typeof payer?.email_address === 'string' && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(payer.email_address)
    ? payer.email_address : null
  return { id: capture.id, payerEmail: email }
}

// Re-read the captured payment too: order status alone is not payment status,
// and a previously completed capture may since have been refunded/reversed.
export function matchingCaptureDetails(
  details: PayPalResponse, expected: CaptureExpectation, captureId: string,
): boolean {
  const related = object(object(details.supplementary_data)?.related_ids)
  return isPayPalId(captureId) && details.id === captureId
    && related?.order_id === expected.orderId
    && object(details.payee)?.merchant_id === expected.merchantId
    && matchesAmount(details.amount, expected.amountCents)
    && (details.custom_id === undefined || details.custom_id === expected.referenceId)
}

export function paypalErrorResponse() {
  return { error: 'PayPal checkout is currently unavailable. Please try again or contact support.' }
}
