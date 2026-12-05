import { NextRequest,NextResponse } from 'next/server'
import { customerIdentity,originMatches } from '@/lib/customer'
import { academyCardVerificationReady,createAcademyCardSetup } from '@/lib/academy-stripe'
import { academyIdentity } from '@/lib/academy-access'
import { isCraft } from '@/lib/academy-course'

export const dynamic='force-dynamic'
export const runtime='nodejs'
export async function POST(req:NextRequest){
 if(!originMatches(req))return NextResponse.json({error:'Invalid request origin'}, {status:403})
 if(Number(req.headers.get('content-length')||0)>4000)return NextResponse.json({error:'Request too large'}, {status:413})
 const form=await req.formData().catch(()=>null)
 const track=String(form?.get('track')||'')
 const name=String(form?.get('full_name')||'').trim().replace(/\s+/g,' ')
 const consent=form?.get('card_ack')==='on'
 if(!isCraft(track)||name.length<2||name.length>100||!consent)
   return NextResponse.json({error:'Complete the name and card disclosure acknowledgement'}, {status:400})
 const me=await customerIdentity()
 if(!me)return NextResponse.redirect(new URL('/account/login?next='+encodeURIComponent('/academy/register?track='+track),req.url),{status:303})
 const access=await academyIdentity(track)
 if(access.verified)return NextResponse.redirect(new URL('/academy/'+track,req.url),{status:303})
 if(!academyCardVerificationReady())return NextResponse.redirect(new URL('/academy/register?track='+track+'&unavailable=1',req.url),{status:303})
 try{
   const url=await createAcademyCardSetup({userId:me.id,email:me.email,name,track,origin:'https://dyasse.com'})
   return NextResponse.redirect(url,{status:303})
 }catch(err){
   console.error('Academy setup temporarily unavailable',err instanceof Error?err.name:'unknown')
   return NextResponse.redirect(new URL('/academy/register?track='+track+'&unavailable=1',req.url),{status:303})
 }
}
