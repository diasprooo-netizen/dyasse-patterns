/**
 * IndexNow notification service. Submitting a URL asks participating engines
 * to recrawl it; it never guarantees indexing, and Google is not an IndexNow engine.
 * Never accept arbitrary remote hosts from a caller.
 */
export const INDEXNOW_KEY = '47493421c2204e44b658f3c76470a80f'
export const INDEXNOW_HOST = 'dyasse.com'
export const INDEXNOW_KEY_LOCATION = 'https://dyasse.com/' + INDEXNOW_KEY + '.txt'
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'

function decodeXml(value: string): string {
  return value.replace(/&amp;/g, '&').replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
}

export function indexNowSitemapUrls(xml: string): string[] {
  // Match only sitemap <loc>; this does not match <image:loc>.
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(match => decodeXml(match[1].trim()))
}

export function canonicalIndexNowUrls(urls: string[]): string[] {
  if (!Array.isArray(urls) || urls.length > 10000) throw new Error('Invalid IndexNow URL batch')
  const output = new Set<string>()
  for (const raw of urls) {
    if (typeof raw !== 'string' || raw.length > 2048) throw new Error('Invalid IndexNow URL')
    let parsed: URL
    try { parsed = new URL(raw) } catch { throw new Error('Invalid IndexNow URL') }
    if (parsed.origin !== 'https://dyasse.com' || parsed.username || parsed.password ||
        parsed.hash || parsed.search) throw new Error('Only canonical dyasse.com URLs are allowed')
    // Technical pages are intentionally not submitted.
    if (!(/^\/$/.test(parsed.pathname) || /^\/(?:product|collections|guides)\/[a-z0-9-]+\/?$/.test(parsed.pathname) ||
        /^\/(?:academy\/(?:crochet|knitting)\/lessons\/[a-z0-9-]+)$/.test(parsed.pathname) &&
          /\/(?:crochet|knitting)\/lessons\/(?:tools-and-yarn|slip-knot-and-chain|single-crochet-rows|needles-yarn-and-tension|cast-on-basics|knit-stitch-garter)$/.test(parsed.pathname) ||
        /^\/(?:about|contact|faq|privacy|terms|refund-policy|patterns|guides|academy|academy\/crochet|academy\/knitting)$/.test(parsed.pathname))) {
      throw new Error('Noncanonical or utility path in IndexNow list')
    }
    output.add(parsed.href)
  }
  return [...output]
}

export async function notifyIndexNow(urls: string[]): Promise<{submitted:number; responses:number[]}> {
  const list = canonicalIndexNowUrls(urls)
  if (!list.length) return {submitted:0,responses:[]}
  const responses: number[] = []
  for (let start = 0; start < list.length; start += 1000) {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method:'POST',
      headers:{'content-type':'application/json; charset=utf-8'},
      body:JSON.stringify({
        host:INDEXNOW_HOST,
        key:INDEXNOW_KEY,
        keyLocation:INDEXNOW_KEY_LOCATION,
        urlList:list.slice(start,start+1000),
      }),
      cache:'no-store',
      signal:AbortSignal.timeout(15000),
    })
    responses.push(response.status)
    // 200 = accepted, 202 = received with verification pending.
    if (response.status !== 200 && response.status !== 202) {
      throw new Error('IndexNow endpoint refused a batch, HTTP '+response.status)
    }
  }
  return {submitted:list.length,responses}
}
