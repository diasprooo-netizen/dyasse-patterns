import { NextResponse } from 'next/server'
export const dynamic='force-dynamic'
export const runtime='nodejs'
export function GET(){
 const raw=(process.env.ADSENSE_PUBLISHER_ID||'').trim()
 // Publisher ID is a pub-... string; ca-pub-... is an HTML script client ID, not ads.txt format.
 if(!/^pub-[0-9]{16}$/.test(raw))return new NextResponse('Not configured\n',{status:404,headers:{'content-type':'text/plain; charset=utf-8','cache-control':'no-store','x-robots-tag':'noindex'}})
 return new NextResponse('google.com, '+raw+', DIRECT, f08c47fec0942fa0\n',{status:200,headers:{'content-type':'text/plain; charset=utf-8','cache-control':'public, max-age=300'}})
}
