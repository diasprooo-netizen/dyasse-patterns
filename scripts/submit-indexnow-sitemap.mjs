#!/usr/bin/env node
/**
 * Safely notify IndexNow after a production deploy.
 * Default: --dry-run, lastmod within the past 3 days.
 * --apply sends; --all is reserved for one-time first-time activation.
 * Google does not receive these IndexNow notifications.
 */
const HOST = 'https://dyasse.com'
const KEY = '47493421c2204e44b658f3c76470a80f'
const KEY_URL = HOST + '/' + KEY + '.txt'
const ENDPOINT = 'https://api.indexnow.org/indexnow'
const args = process.argv.slice(2)
const apply = args.includes('--apply')
const all = args.includes('--all')
const daysArg = args.find(arg => arg.startsWith('--recent-days='))
const recentDays = daysArg ? Number(daysArg.split('=')[1]) : 3
if (!Number.isInteger(recentDays) || recentDays < 1 || recentDays > 30) throw new Error('Invalid recent days')
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
const xmlDecode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&apos;/g, "'")

function canonical(raw) {
  const url = new URL(raw)
  if (url.origin !== HOST || url.hash || url.search ||
      !(/^\/$/.test(url.pathname) || /^\/(?:product|collections|guides)\/[a-z0-9-]+\/?$/.test(url.pathname) ||
        /^\/academy\/(?:crochet\/lessons\/(?:tools-and-yarn|slip-knot-and-chain|single-crochet-rows)|knitting\/lessons\/(?:needles-yarn-and-tension|cast-on-basics|knit-stitch-garter))$/.test(url.pathname) ||
        /^\/(?:about|contact|faq|privacy|terms|refund-policy|patterns|guides|academy|academy\/crochet|academy\/knitting|academy\/starter-kit)$/.test(url.pathname))) {
    throw new Error('Noncanonical site URL from sitemap: ' + raw)
  }
  return url.toString()
}

function parseSitemap(xml) {
  const blocks = [...xml.matchAll(/<url>\s*([\s\S]*?)\s*<\/url>/g)]
  return blocks.map(([,block]) => ({
    url: canonical(xmlDecode(block.match(/<loc>\s*([^<]+?)\s*<\/loc>/)?.[1] || '')),
    lastmod: block.match(/<lastmod>\s*([^<]+?)\s*<\/lastmod>/)?.[1] || null,
  }))
}

async function verifyKey() {
  const response = await fetch(KEY_URL, {cache:'no-store',signal:AbortSignal.timeout(10000)})
  if (!response.ok || (await response.text()).trim() !== KEY) {
    throw new Error('IndexNow key is not live/verified on dyasse.com')
  }
}

async function main() {
  if (apply) {
    // The GitHub push event can fire before Vercel has finished deploying.
    let verified = false
    for (let attempt = 0; attempt < 24; attempt++) {
      try { await verifyKey(); verified = true; break } catch (err) {
        if (attempt === 23) throw err
        await sleep(10000)
      }
    }
    if (!verified) throw new Error('IndexNow key verification failed')
  }
  const sitemap = await fetch(HOST + '/sitemap.xml', {cache:'no-store',signal:AbortSignal.timeout(15000)})
  if (!sitemap.ok) throw new Error('Sitemap fetch: HTTP '+sitemap.status)
  const parsed = parseSitemap(await sitemap.text())
  const cutoff = Date.now() - recentDays * 86400000
  const urls = [...new Set(parsed.filter(row =>
    all || (row.lastmod && Number.isFinite(Date.parse(row.lastmod)) && Date.parse(row.lastmod) >= cutoff)
  ).map(row => row.url))]
  console.log(JSON.stringify({mode:apply?'apply':'dry-run',all,urlsFound:parsed.length,selected:urls.length,sample:urls.slice(0,6)},null,2))
  if (!apply || !urls.length) return
  for(let i=0;i<urls.length;i+=1000){
    const response = await fetch(ENDPOINT, {
      method:'POST',headers:{'content-type':'application/json; charset=utf-8'},
      body:JSON.stringify({host:'dyasse.com',key:KEY,keyLocation:KEY_URL,urlList:urls.slice(i,i+1000)}),
      signal:AbortSignal.timeout(15000),
    })
    console.log('IndexNow batch '+(Math.floor(i/1000)+1)+': HTTP '+response.status)
    if (![200,202].includes(response.status)) throw new Error('IndexNow rejected request, HTTP '+response.status)
  }
}

main().catch(error=>{console.error(error.message);process.exitCode=1})
