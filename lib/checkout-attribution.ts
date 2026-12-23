// Only public campaign labels cross the checkout boundary. Keep this module
// usable by both the client (public ISR page) and the server's /go route.
export const CHECKOUT_SOURCES = ['facebook', 'x', 'instagram', 'tiktok', 'pinterest', 'youtube', 'reddit', 'google', 'bing'] as const
type KnownSource = typeof CHECKOUT_SOURCES[number]
type Source = KnownSource | 'direct' | 'other'
const knownSources = new Set<string>(CHECKOUT_SOURCES)
const allowedMedia = new Set(['organic_social', 'organic', 'social', 'referral', 'cpc', 'paid_social'])
export type CheckoutAttribution = { source: Source; medium?: string; campaign?: string }

function fromReferrer(referrer: string): KnownSource | undefined {
  let host: string
  try {
    const url = new URL(referrer)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return
    host = url.hostname.toLowerCase()
  } catch { return }
  const is = (domain: string) => host === domain || host.endsWith('.' + domain)
  if (is('google.com') || /^(?:[a-z0-9-]+\.)?google\.(?:[a-z]{2}|co\.[a-z]{2}|com\.[a-z]{2})$/.test(host)) return 'google'
  if (is('bing.com')) return 'bing'
  if (is('facebook.com') || is('fb.com')) return 'facebook'
  if (is('x.com') || is('twitter.com') || is('t.co')) return 'x'
  if (is('instagram.com')) return 'instagram'
  if (is('tiktok.com')) return 'tiktok'
  if (is('pinterest.com') || is('pin.it') || /^(?:[a-z0-9-]+\.)?pinterest\.(?:[a-z]{2}|co\.[a-z]{2})$/.test(host)) return 'pinterest'
  if (is('youtube.com') || is('youtu.be')) return 'youtube'
  if (is('reddit.com') || is('redd.it')) return 'reddit'
}

export function checkoutAttribution(params: URLSearchParams, referrer = ''): CheckoutAttribution {
  const supplied = params.get('utm_source')?.toLowerCase()
  const inferred = !supplied ? fromReferrer(referrer) : undefined
  const source: Source = supplied
    ? supplied === 'direct' ? 'direct' : knownSources.has(supplied) ? supplied as KnownSource : 'other'
    : inferred ?? 'direct'
  if (source === 'direct' || source === 'other') return { source }
  const requestedMedium = params.get('utm_medium')?.toLowerCase() ?? ''
  const requestedCampaign = params.get('utm_campaign') ?? ''
  const search = source === 'google' || source === 'bing'
  // Explicit, previously used paid labels still pass. Unlabelled search traffic
  // is organic, not a paid click; referrer-derived social traffic is organic.
  const medium = allowedMedia.has(requestedMedium) ? requestedMedium
    : search ? (source === 'google' && requestedCampaign === 'rose_bag_search' && !inferred ? 'cpc' : 'organic')
      : inferred ? 'organic_social' : 'social'
  // Campaign values are short marketer-defined labels, never arbitrary URLs,
  // emails, click IDs or personal data. Reject obvious phone/UUID/long IDs.
  const validCampaign = /^[a-z0-9_-]{1,64}$/.test(requestedCampaign)
    && !/^\d{8,}$/.test(requestedCampaign)
    && !/^[0-9a-f]{24,}$/.test(requestedCampaign)
    && !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(requestedCampaign)
  const campaign = validCampaign ? requestedCampaign
    : (source === 'google' && medium === 'cpc' ? 'rose_bag_search' : 'dyasse_shop')
  return { source, medium, campaign }
}

export function gumroadHandoffPath(slug: string, attribution?: CheckoutAttribution): string {
  const path = '/go/' + encodeURIComponent(slug)
  if (!attribution || attribution.source === 'direct') return path
  const tags = new URLSearchParams({ utm_source: attribution.source })
  if (attribution.medium) tags.set('utm_medium', attribution.medium)
  if (attribution.campaign) tags.set('utm_campaign', attribution.campaign)
  return path + '?' + tags.toString()
}

export function checkoutRequestAttribution(requestUrl: URL, referrer: string, slug: string): CheckoutAttribution {
  // The link normally carries its labels. As a no-JS/early-click fallback, use
  // only the same-origin product referrer's tagged URL, never its full value.
  if (requestUrl.searchParams.has('utm_source')) return checkoutAttribution(requestUrl.searchParams)
  try {
    const from = new URL(referrer)
    if (from.origin === requestUrl.origin &&
        (from.pathname === '/product/' + encodeURIComponent(slug) || (slug === 'christmas-crochet-ornament-patterns-pdf-bundle' && from.pathname === '/christmas-ornaments'))) {
      return checkoutAttribution(from.searchParams)
    }
  } catch {}
  return checkoutAttribution(requestUrl.searchParams, referrer)
}

export function applyGumroadAttribution(target: URL, attribution: CheckoutAttribution): void {
  if (attribution.source === 'direct' || attribution.source === 'other') return
  target.searchParams.set('utm_source', attribution.source)
  if (attribution.medium) target.searchParams.set('utm_medium', attribution.medium)
  if (attribution.campaign) target.searchParams.set('utm_campaign', attribution.campaign)
}
