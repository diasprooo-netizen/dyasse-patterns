import { timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { canonicalIndexNowUrls, indexNowSitemapUrls, notifyIndexNow } from '@/lib/indexnow'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

function authorized(req: NextRequest): boolean {
  const expected = process.env.INDEXNOW_SECRET
  if (!expected || expected.length < 32) return false
  const supplied = req.headers.get('authorization')?.match(/^Bearer ([A-Za-z0-9_-]+)$/)?.[1] ?? ''
  const a = Buffer.from(supplied)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

/** Protected owner-only endpoint. No public GET handler and no arbitrary hosts. */
export async function POST(req: NextRequest) {
  if (!process.env.INDEXNOW_SECRET || process.env.INDEXNOW_SECRET.length < 32) {
    return NextResponse.json({error:'IndexNow is not configured'}, {status:503})
  }
  if (!authorized(req)) return NextResponse.json({error:'Unauthorized'}, {status:401})
  try {
    if (Number(req.headers.get('content-length') ?? 0) > 64_000) {
      return NextResponse.json({error:'Request too large'}, {status:413})
    }
    const body = await req.json().catch(() => ({})) as { urls?: unknown }
    let urls: string[]
    if (body.urls !== undefined) {
      if (!Array.isArray(body.urls) || !body.urls.every(url => typeof url === 'string')) {
        return NextResponse.json({error:'Invalid URLs'}, {status:400})
      }
      urls = canonicalIndexNowUrls(body.urls)
    } else {
      const sitemap = await fetch('https://dyasse.com/sitemap.xml', {
        cache:'no-store',signal:AbortSignal.timeout(12000),
      })
      if (!sitemap.ok) throw new Error('Sitemap fetch failed, HTTP '+sitemap.status)
      urls = canonicalIndexNowUrls(indexNowSitemapUrls(await sitemap.text()))
    }
    if (!urls.length) return NextResponse.json({error:'No valid URLs to submit'}, {status:400})
    const result = await notifyIndexNow(urls)
    return NextResponse.json({ok:true,...result})
  } catch (error) {
    console.error('IndexNow request failed', error instanceof Error ? error.message : 'unknown error')
    return NextResponse.json({error:'IndexNow submission failed'}, {status:502})
  }
}
