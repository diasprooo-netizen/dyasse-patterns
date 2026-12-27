/** All user-supplied return destinations are parsed against a fixed origin.
 * Return only a known page path, never an absolute URL, API route or auth callback.
 */
export const AUTH_ORIGIN = 'https://dyasse.com'
const DEFAULT_NEXT = '/account/orders'
const ADMIN_PATHS = new Set([
  '/admin', '/admin/analytics', '/admin/customers', '/admin/favorites',
  '/admin/funnel', '/admin/gumroad-file-transfer', '/admin/gumroad-sales',
  '/admin/gumroad', '/admin/import-top20', '/admin/import', '/admin/orders',
  '/admin/pdf-bulk-upload', '/admin/products', '/admin/qa', '/admin/reviews',
  '/admin/seo', '/admin/settings', '/admin/subscribers', '/admin/support', '/admin/top20',
])
const SIMPLE_PATHS = new Set([
  '/', '/cart', '/favorites', '/support', '/patterns',
  '/account/orders', '/account/profile',
  '/academy', '/academy/join', '/academy/register', '/academy/welcome',
  '/academy/complete', '/academy/starter-kit', '/academy/starter-kit/patterns',
  '/academy/crochet', '/academy/knitting',
])
const SLUG = '[a-z0-9]+(?:-[a-z0-9]+)*'
const PRODUCT = new RegExp('^/product/' + SLUG + '$')
const COLLECTION = new RegExp('^/collections/' + SLUG + '$')
const GUIDE = new RegExp('^/guides/' + SLUG + '$')
const ACADEMY_LESSON = new RegExp('^/academy/(?:crochet|knitting)/lessons/' + SLUG + '$')
const ADMIN_PREVIEW = new RegExp('^/admin/preview/' + SLUG + '$')
const TRACKING = /^utm_(?:source|medium|campaign|content|term)$/
const hasControls = (value: string) => [...value].some(c => {
  const code = c.charCodeAt(0)
  return code <= 32 || (code >= 127 && code <= 159)
})

function parseReturnPath(input: unknown, nested = false): string | null {
  if (typeof input !== 'string' || input.length < 1 || input.length > 1800 ||
      !input.startsWith('/') || input.startsWith('//') || hasControls(input) ||
      input.includes('\\') || input.includes('#') || /%(?![0-9a-f]{2})/i.test(input)) return null

  const rawPath = input.split('?')[0]
  // Reject all path escapes, dot-segments, doubled slashes and alternate
  // spellings. Encoded separators may be interpreted differently by proxies.
  if (!/^\/(?:[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*)?$/.test(rawPath)) return null
  let destination: URL
  try { destination = new URL(input, AUTH_ORIGIN) } catch { return null }
  if (destination.origin !== AUTH_ORIGIN || destination.pathname !== rawPath ||
      destination.username || destination.password || destination.hash) return null
  const pathname = destination.pathname
  if (!SIMPLE_PATHS.has(pathname) && !ADMIN_PATHS.has(pathname) &&
      !PRODUCT.test(pathname) && !COLLECTION.test(pathname) && !GUIDE.test(pathname) &&
      !ACADEMY_LESSON.test(pathname) && !ADMIN_PREVIEW.test(pathname)) return null

  const safeQuery = new URLSearchParams()
  for (const [key, value] of destination.searchParams) {
    if (safeQuery.has(key)) return null
    if (key === 'next' && pathname === '/account/profile' && !nested) {
      // Completing the profile after login can return to a product or cart.
      const inner = parseReturnPath(value, true)
      if (!inner || inner.startsWith('/account/profile')) return null
      safeQuery.set(key, inner)
      continue
    }
    if (key === 'track' && ['/academy/join', '/academy/register', '/academy/welcome', '/academy/complete'].includes(pathname) &&
        /^(crochet|knitting)$/.test(value)) {
      safeQuery.set(key, value)
      continue
    }
    if (key === 'page' && COLLECTION.test(pathname) && /^[1-9]\d{0,3}$/.test(value)) {
      safeQuery.set(key, value)
      continue
    }
    if (key === 'order' && pathname === '/support' && /^[A-Za-z0-9-]{1,100}$/.test(value)) {
      safeQuery.set(key, value)
      continue
    }
    if (TRACKING.test(key) && (PRODUCT.test(pathname) || pathname === '/cart') &&
        /^[A-Za-z0-9._~+ -]{1,100}$/.test(value)) {
      safeQuery.set(key, value)
      continue
    }
    return null
  }
  const query = safeQuery.toString()
  return pathname + (query ? '?' + query : '')
}
export function allowedNext(next: unknown, fallback = DEFAULT_NEXT) {
  return parseReturnPath(next) ?? parseReturnPath(fallback) ?? DEFAULT_NEXT
}

/** Cross-origin form POSTs must not mutate login state or account details.
 * Do not accept null/missing Origin, malformed origin, or cross-site metadata.
 * The request origin is used for preview/local QA sessions; email links use
 * AUTH_ORIGIN instead so credentials/verifier cookies stay on the real site.
 */
export function originMatches(request: Request) {
  const origin = request.headers.get('origin')
  const site = request.headers.get('sec-fetch-site')
  if (!origin || (site && site !== 'same-origin')) return false
  try {
    const parsed = new URL(origin)
    return (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
      origin === parsed.origin && parsed.origin === new URL(request.url).origin
  } catch { return false }
}

/** Read only the content type produced by our native HTML forms, with a
 * bounded streaming read even when a Content-Length header is missing. */
export async function readAuthForm(request: Request, maxBytes = 8192): Promise<URLSearchParams | null> {
  if (request.headers.get('content-type')?.split(';')[0].toLowerCase().trim() !== 'application/x-www-form-urlencoded') return null
  const length = request.headers.get('content-length')
  if (length !== null && (!/^\d+$/.test(length) || Number(length) > maxBytes)) return null
  if (!request.body) return null
  const reader = request.body.getReader()
  let total = 0
  let body = ''
  const decoder = new TextDecoder('utf-8', { fatal: true })
  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > maxBytes) { await reader.cancel(); return null }
      body += decoder.decode(value, { stream: true })
    }
    body += decoder.decode()
    const form = new URLSearchParams(body)
    const seen = new Set<string>()
    for (const key of form.keys()) { if (seen.has(key)) return null; seen.add(key) }
    return form
  } catch { return null }
  finally { reader.releaseLock() }
}

export function authResponse<T extends Response>(response: T): T {
  response.headers.set('Cache-Control', 'private, no-store')
  response.headers.set('Referrer-Policy', 'no-referrer')
  response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return response
}
