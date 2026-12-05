import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { isCraft } from '@/lib/academy-course'
import { originMatches } from '@/lib/customer'
import { SITE_URL } from '@/lib/seo'
export const dynamic='force-dynamic'
export const runtime='nodejs'
const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/
export async function POST(request:NextRequest){
 if(!originMatches(request))return NextResponse.json({error:'Invalid request origin'},{status:403})
 if(Number(request.headers.get('content-length')||0)>2000)return NextResponse.json({error:'Request too large'},{status:413})
 const form=await request.formData().catch(()=>null)
 const track=String(form?.get('track')||'')
 const email=String(form?.get('email')||'').trim().toLowerCase()
 const honeypot=String(form?.get('website')||'')
 if(!isCraft(track)||honeypot||email.length>254||!emailPattern.test(email))return NextResponse.json({error:'Invalid registration details'},{status:400})
 try{
  const supabase=await createClient()
  const callback=SITE_URL+'/auth/callback?next='+encodeURIComponent('/academy/register?track='+track)
  const {error}=await supabase.auth.signInWithOtp({
    email,
    options:{emailRedirectTo:callback,shouldCreateUser:true},
  })
  if(error){console.error('Academy email sign-in temporarily unavailable',error.name);return NextResponse.redirect(new URL('/academy/join?track='+track+'&status=unavailable',request.url),{status:303})}
  return NextResponse.redirect(new URL('/academy/join?track='+track+'&status=sent',request.url),{status:303})
 }catch(err){
  console.error('Academy magic link request failed',err instanceof Error?err.name:'unknown')
  return NextResponse.redirect(new URL('/academy/join?track='+track+'&status=unavailable',request.url),{status:303})
 }
}
