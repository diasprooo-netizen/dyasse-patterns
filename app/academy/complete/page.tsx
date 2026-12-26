import Link from 'next/link'
import { redirect } from 'next/navigation'
import { academyCardVerificationReady,verifyAcademyCardSetup } from '@/lib/academy-stripe'
import { customerIdentity } from '@/lib/customer'
import { createServiceClient } from '@/lib/supabase/service'
import { isCraft } from '@/lib/academy-course'
export const dynamic='force-dynamic'
export const metadata={robots:{index:false,follow:false},title:'Academy card verification | Dyasse Shop'}

export default async function AcademyComplete({ searchParams: queryParams }:{searchParams?:Promise<{session_id?:string}>}){
  const searchParams = await queryParams

 const me=await customerIdentity()
 if(!me)redirect('/account/login?next=/academy')
 const id=searchParams?.session_id||''
 if(!academyCardVerificationReady()||!id)return <Result title="Verification unavailable" body="Your academy membership has not been activated. Please return to the registration page."/>
 try{
  const session=await verifyAcademyCardSetup(id)
  const track=session.metadata?.track||''
  const paidProviderEmail=(session.customer_details?.email||session.customer_email||'').toLowerCase()
  if(!isCraft(track)||session.metadata?.user_id!==me.id ||
    paidProviderEmail!==me.email.toLowerCase())
    return <Result title="Account mismatch" body="Sign in with the account used for verification. No access has been granted to another account."/>
  const name=(session.metadata?.full_name||me.name||'').trim().slice(0,100)
  if(name.length<2)return <Result title="Name missing" body="Please complete registration with a full name."/>
  const db=createServiceClient()
  const {error}=await db.from('academy_enrollments').upsert({
    user_id:me.id,track,full_name:name,email:me.email,status:'verified',
    stripe_checkout_session_id:session.id,
    stripe_setup_intent_id:session.setup_intent,
    verified_at:new Date().toISOString(),
  },{onConflict:'user_id,track'})
  if(error)throw error
  return <main className="mx-auto max-w-2xl px-5 py-24 text-center">
    <p className="text-xs font-bold uppercase tracking-[.2em] text-[#81604B]">DYASSE ACADEMY</p>
    <h1 className="mt-5 font-serif text-5xl text-[#272F2C]">You&apos;re enrolled.</h1>
    <p className="mt-5 text-base leading-8 text-[#665F55]">Your {track} course is free. Card verification was completed securely by Stripe; no course payment or subscription was created.</p>
    <Link href={'/academy/'+track+'/lessons/'+(track==='crochet'?'tools-and-yarn':'needles-yarn-and-tension')} className="dyasse-button-primary mt-9">Start the first lesson</Link>
  </main>
 }catch{return <Result title="Verification not completed" body="We could not verify your card setup. You have not been charged for the course. Contact support if you completed the provider's form."/>}
}
function Result({title,body}:{title:string;body:string}){return <main className="mx-auto max-w-2xl px-5 py-24 text-center"><h1 className="font-serif text-4xl">{title}</h1><p className="mt-5 text-sm leading-8">{body}</p><Link href="/academy" className="dyasse-button-secondary mt-8">Back to the Academy</Link></main>}
