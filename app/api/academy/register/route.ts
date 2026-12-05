import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import { originMatches } from '@/lib/customer'
import { isCraft } from '@/lib/academy-course'
export const dynamic='force-dynamic'
export const runtime='nodejs'
export async function POST(request:NextRequest){
 if(!originMatches(request))return NextResponse.json({error:'Invalid origin'},{status:403})
 if(Number(request.headers.get('content-length')||0)>2400)return NextResponse.json({error:'Request too large'},{status:413})
 const form=await request.formData().catch(()=>null)
 const track=String(form?.get('track')||'')
 const firstName=String(form?.get('first_name')||'').trim().replace(/\s+/g,' ')
 const marketing=form?.get('consent_marketing')==='on'
 if(!isCraft(track)||firstName.length>100||(firstName.length>0&&firstName.length<2))
   return NextResponse.json({error:'Invalid registration details'},{status:400})
 const auth=await createClient()
 const {data:{user},error:authError}=await auth.auth.getUser()
 // Authenticated EMAIL OWNERSHIP, not user_metadata, authorizes membership.
 if(authError||!user?.id||!user.email||!user.email_confirmed_at)
   return NextResponse.redirect(new URL('/academy/join?track='+track,request.url),{status:303})
 const db=createServiceClient()
 const safeName=firstName||'Not provided'
 const now=new Date().toISOString()
 // Preserve existing Stripe card setup identifiers for any prior user if a verified enrollment exists.
 const {data:prior,error:priorError}=await db.from('academy_enrollments').select('status').eq('user_id',user.id).eq('track',track).maybeSingle()
 if(priorError)return NextResponse.redirect(new URL('/academy/register?track='+track+'&error=1',request.url),{status:303})
 if(prior?.status!=='verified'){
  const {error}=await db.from('academy_enrollments').upsert({
   user_id:user.id,track,full_name:safeName,email:user.email.toLowerCase(),status:'verified',verified_at:now,
   source_url:'/academy/'+track,consent_marketing:marketing,marketing_consented_at:marketing?now:null,
  },{onConflict:'user_id,track'})
  if(error){console.error('Academy free membership write failed',error.code);return NextResponse.redirect(new URL('/academy/register?track='+track+'&error=1',request.url),{status:303})}
 }
 if(marketing){
   const {error}=await db.from('newsletter_subscribers').upsert({
     email:user.email.toLowerCase(),consent:true,consented_at:now,source:'academy:'+track,unsubscribed_at:null,
   },{onConflict:'email'})
   if(error)console.error('Academy optional marketing consent write failed',error.code)
 }
 return NextResponse.redirect(new URL('/academy/welcome?track='+track,request.url),{status:303})
}
