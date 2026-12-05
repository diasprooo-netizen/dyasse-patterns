#!/usr/bin/env node
/**
 * Complete, read-only production sitemap and internal link audit.
 * No credentials, no cookie/JS execution, no site or DB mutations.
 * Node >=20: node scripts/audit-internal-links.mjs
 * Options: --base=https://dyasse.com --concurrency=5
 * Writes reports/dyasse-internal-links-audit.json.
 */
import { mkdir,writeFile } from 'node:fs/promises'
const args=process.argv.slice(2)
const opt=(name,fallback)=>args.find(x=>x.startsWith('--'+name+'='))?.split('=').slice(1).join('=')||fallback
const base=new URL(opt('base','https://dyasse.com'))
if(base.protocol!=='https:'||base.pathname!=='/'||base.search)throw Error('BASE must be HTTPS site origin')
const concurrency=Math.max(1,Math.min(8,Number(opt('concurrency','5'))||5))
const out=opt('out','reports/dyasse-internal-links-audit.json')
const ignored=/^\/(?:_next|admin|account|api|auth|cart|checkout|login|logout|favorites|search|support|studio-preview|academy\/register|academy\/join|academy\/welcome|academy\/complete)(?:\/|\?|$)/
const sleep=(ms)=>new Promise(resolve=>setTimeout(resolve,ms))
function normalize(raw,parent){
 if(!raw||raw.startsWith('#')||/^(mailto:|tel:|javascript:|data:)/i.test(raw))return null
 try{
  const url=new URL(raw.replaceAll('&amp;','&'),parent)
  if(url.origin!==base.origin||!/^https?:$/.test(url.protocol))return null
  url.hash=''
  url.searchParams.sort()
  return url.href
 }catch{return null}
}
function key(raw){const url=new URL(raw);url.hash='';return url.pathname+url.search}
async function load(url){
 for(let attempt=0;attempt<2;attempt++)try{
  const response=await fetch(url,{method:'GET',headers:{'user-agent':'DyasseInternalSEOAudit/1.0 (+https://dyasse.com/)'},redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(15000)})
  const text=await response.text()
  return {url,status:response.status,redirect:response.headers.get('location'),body:text,contentType:response.headers.get('content-type')||''}
 }catch(e){if(attempt===1)return {url,status:-1,redirect:null,body:'',contentType:'',error:e instanceof Error?e.message:'unknown'};await sleep(600)}
}
async function pooled(items,fn){
 const results=new Array(items.length);let offset=0
 await Promise.all(Array.from({length:Math.min(concurrency,items.length)},async()=>{
  while(offset<items.length){const i=offset++;results[i]=await fn(items[i],i)}
 }))
 return results
}
function linksFrom(html,url){
 const hrefs=[...html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi)]
 return [...new Set(hrefs.map(m=>normalize(m[1],url)).filter(Boolean))]
}
function sitemapFrom(xml){
 const urls=[...xml.matchAll(/<loc>\s*(https?:\/\/[^<]+)<\/loc>/gi)].map(m=>normalize(m[1].trim(),base))
 return [...new Set(urls.filter(Boolean))]
}
async function main(){
 const sm=await load(new URL('/sitemap.xml',base))
 if(sm.status!==200||!sm.body.includes('<url'))throw Error('Cannot verify real sitemap: status '+sm.status)
 const pages=sitemapFrom(sm.body)
 if(pages.length<20)throw Error('Sitemap unexpectedly short: '+pages.length)
 console.log('Sitemap URLs: '+pages.length+'. Auditing SSR links at concurrency '+concurrency)
 const pageData=await pooled(pages,async url=>{
  const r=await load(url)
  return {url,status:r.status,redirect:r.redirect,error:r.error||null,links:r.status===200&&r.contentType.includes('text/html')?linksFrom(r.body,url):[]}
 })
 const visitedLinkPairs=new Map()
 for(const p of pageData)for(const href of p.links){
   const links=visitedLinkPairs.get(href)||new Set()
   links.add(p.url)
   visitedLinkPairs.set(href,links)
 }
 const internalTargets=[...visitedLinkPairs.keys()]
 const checked=await pooled(internalTargets,async url=>{
  const path=key(url)
  if(ignored.test(path))return {url,status:'auth-or-utility-skipped',location:null}
  const fetched=await load(url)
  return {url,status:fetched.status,location:fetched.redirect,error:fetched.error||null}
 })
 const broken=checked.filter(x=>typeof x.status==='number'&&(x.status===-1||x.status===404||x.status>=500))
 const unnecessaryRedirects=checked.filter(x=>typeof x.status==='number'&&[301,302,303,307,308].includes(x.status))
 const legacyLinks=internalTargets.filter(x=>/\/(?:our-story|rose-bag)(?:[/?#]|$)/.test(x))
 const noIncoming=pages.filter(url=>!visitedLinkPairs.has(url)&&new URL(url).pathname!=='/')
 const badPages=pageData.filter(x=>x.status!==200)
 const report={auditedAt:new Date().toISOString(),base:base.origin,
  sitemapPages:pages.length,publicPagesRead:pageData.length,
  uniqueInternalTargets:internalTargets.length,liveTargetsChecked:checked.length,
  broken:broken.map(x=>({...x,linkedFrom:[...(visitedLinkPairs.get(x.url)||[])].slice(0,12)})),
  redirects:unnecessaryRedirects.map(x=>({...x,linkedFrom:[...(visitedLinkPairs.get(x.url)||[])].slice(0,12)})),
  legacyLinks,orphanPages:noIncoming,badPages,
  utilityTargetsSkipped:checked.filter(x=>x.status==='auth-or-utility-skipped').length,
  note:'Potential orphan means no <a href> was observed from a fetched sitemap page; collection pagination, JavaScript link rendering and privacy routes can affect this. This is read-only SSR evidence; not a Google indexing verdict.'}
 await mkdir(out.includes('/')?out.slice(0,out.lastIndexOf('/')):'.',{recursive:true})
 await writeFile(out,JSON.stringify(report,null,2))
 console.log(JSON.stringify({sitemapPages:report.sitemapPages,targets:report.uniqueInternalTargets,broken:report.broken.length,redirects:report.redirects.length,legacyLinks:report.legacyLinks.length,orphans:report.orphanPages.length,badPages:report.badPages.length}))
 if(report.broken.length||report.redirects.length||report.legacyLinks.length||report.orphanPages.length||report.badPages.length)process.exitCode=1
}
main().catch(e=>{console.error(e.message);process.exitCode=1})
