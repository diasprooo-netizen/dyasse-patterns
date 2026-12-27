// Only the intentionally public storefront and free reference pages are
// eligible. Query strings, fragments, private paths and unknown routes never
// cross the analytics boundary. Do not pass checkout or user data here.
const PUBLIC_PATHS = new Set([
  '/', '/patterns', '/about', '/guides', '/faq', '/terms', '/privacy',
  '/refund-policy', '/search', '/academy', '/academy/crochet',
  '/academy/knitting', '/academy/starter-kit', '/christmas-ornaments',
])

const PUBLIC_LESSON = /^\/academy\/(?:crochet\/lessons\/(?:tools-and-yarn|slip-knot-and-chain|single-crochet-rows)|knitting\/lessons\/(?:needles-yarn-and-tension|cast-on-basics|knit-stitch-garter))$/
const PUBLIC_CATALOG = /^\/(?:product|collections|guides)\/[a-z0-9-]{1,180}$/

export function publicAnalyticsPath(pathname: string): string | null {
  // Never decode arbitrary path data, including identifiers or escaped slash.
  const path = pathname === '/' ? '/' : pathname.replace(/\/$/, '')
  if (PUBLIC_PATHS.has(path) || PUBLIC_LESSON.test(path) || PUBLIC_CATALOG.test(path)) return path
  return null
}

export function isOfficialAnalyticsHost(hostname: string) {
  return hostname === 'dyasse.com' || hostname === 'www.dyasse.com'
}

export function publicAnalyticsUrl(raw: string): string | null {
  try {
    const url = new URL(raw)
    if (url.protocol !== 'https:' || !isOfficialAnalyticsHost(url.hostname) ||
        url.port || url.username || url.password) return null
    const path = publicAnalyticsPath(url.pathname)
    return path ? 'https://dyasse.com' + path : null
  } catch { return null }
}

// Keep referral origin only; never collect a previous path, query or fragment.
export function analyticsReferrerOrigin(raw: string): string {
  try {
    const url = new URL(raw)
    if ((url.protocol !== 'https:' && url.protocol !== 'http:') ||
        url.username || url.password) return ''
    // Internal pages can include account or order references; do not identify them.
    if (isOfficialAnalyticsHost(url.hostname)) return ''
    // Only known public acquisition hosts: a hostname can also contain personal data.
    const host = url.hostname.toLowerCase()
    const domains = ['google.com', 'bing.com', 'facebook.com', 'fb.com', 'x.com',
      'twitter.com', 't.co', 'pinterest.com', 'pin.it', 'instagram.com',
      'tiktok.com', 'youtube.com', 'youtu.be', 'reddit.com']
    const domain = domains.find(d => host === d || host.endsWith('.' + d))
    return domain ? 'https://' + domain + '/' : ''
  } catch { return '' }
}

export type AnalyticsPage = {
  page_location: string
  page_path: string
  page_title: string
  page_referrer: string
  campaign_source?: string
  campaign_medium?: string
}

const SAFE_SOURCES = new Set(['facebook', 'x', 'instagram', 'tiktok', 'pinterest', 'youtube', 'reddit', 'google', 'bing'])
const SAFE_MEDIA = new Set(['organic_social', 'organic', 'social', 'referral', 'cpc', 'paid_social'])

export function publicGaPage(raw: string, referrer = ''): AnalyticsPage | null {
  const url = publicAnalyticsUrl(raw)
  if (!url) return null
  const path = new URL(url).pathname
  // Use path-based labels, not document titles or user-provided text.
  const title = path === '/' ? 'Dyasse Shop' : path.split('/').filter(Boolean).join(' / ').replaceAll('-', ' ')
  const params = new URL(raw).searchParams
  const source = params.get('utm_source')?.toLowerCase() || ''
  const medium = params.get('utm_medium')?.toLowerCase() || ''
  return {
    page_location: url,
    page_path: path,
    page_title: title,
    page_referrer: analyticsReferrerOrigin(referrer),
    ...(SAFE_SOURCES.has(source) ? { campaign_source: source } : {}),
    ...(SAFE_SOURCES.has(source) && SAFE_MEDIA.has(medium) ? { campaign_medium: medium } : {}),
  }
}

// Via Vercel's documented beforeSend API. No arbitrary custom event
// properties are accepted in this version; only sanitized public page views.
export function filterPublicAnalyticsEvent<T extends { type: string; url: string }>(event: T): T | null {
  if (event.type !== 'pageview') return null
  const url = publicAnalyticsUrl(event.url)
  return url ? { ...event, url } : null
}
