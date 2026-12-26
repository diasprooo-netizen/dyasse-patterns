import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, CheckCircle2, Mail, ShieldCheck } from 'lucide-react'
import { isCraft,academy } from '@/lib/academy-course'
import { academyIdentity } from '@/lib/academy-access'

export const dynamic='force-dynamic'
export const metadata={title:'Activate Your Free Academy Membership',robots:{index:false,follow:false}}
export default async function AcademyRegister({ searchParams: queryParams }:{searchParams?:Promise<{track?:string;error?:string}>}){
  const searchParams = await queryParams

 const track=searchParams?.track||'crochet'
 if(!isCraft(track))redirect('/academy')
 const access=await academyIdentity(track)
 if(!access.user)redirect('/academy/join?track='+track)
 if(access.verified)redirect('/academy/welcome?track='+track)
 return <main className="min-h-[70vh] bg-[#FAF8F5] px-5 py-16 text-[#1A1715] sm:px-8 lg:py-24">
  <div className="mx-auto grid max-w-5xl overflow-hidden border border-[#E2DCD2] bg-white lg:grid-cols-[.85fr_1.15fr]">
   <div className="flex flex-col justify-between bg-[#1A1715] p-8 text-[#FAF8F5] sm:p-12">
    <div><p className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#D1B47E]">ONE LAST STEP — FREE MEMBERSHIP</p><h1 className="mt-6 font-serif text-[clamp(3.2rem,5vw,5.4rem)] font-medium leading-[.96]">Your next<br/>chapter<br/><em className="font-normal italic text-[#E6CFA8]">begins here.</em></h1><p className="mt-7 text-sm leading-8 text-[#D6CDBF]">Your secure Dyasse sign-in is ready. Activate your complete {academy[track].label.toLowerCase()} course. You can keep your membership strictly educational or opt into occasional shop news.</p></div>
    <div className="mt-16 grid gap-3 border-t border-[#544735] pt-7 text-xs text-[#E6D9C5]"><p className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#D7B77F]"/>12 guided {track} lessons</p><p className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#D7B77F]"/>Progress saved to your account</p><p className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#D7B77F]"/>No card. No course fee. No subscription.</p></div>
   </div>
   <div className="p-8 sm:p-12 lg:p-16">
    <span className="inline-flex h-12 w-12 items-center justify-center border border-[#D7C9AE] text-[#866534]"><Mail size={23} strokeWidth={1.3}/></span>
    <h2 className="mt-7 font-serif text-4xl font-medium">Activate your access.</h2>
    <p className="mt-4 text-sm leading-8 text-[#61594F]">Your email is confirmed by Supabase sign-in. Adding a first name is optional. We never ask for a payment card to open the Academy.</p>
    {searchParams?.error?<div role="alert" className="mt-6 border border-[#DEC5BA] bg-[#FFF7F2] p-4 text-sm leading-7 text-[#844A3B]">We couldn&apos;t save your membership. Please retry or <Link href="/contact" className="underline">contact support</Link>.</div>:null}
    <form action="/api/academy/register" method="post" className="mt-7 grid gap-6">
     <input type="hidden" name="track" value={track}/>
     <input type="hidden" name="source_url" value={'/academy/'+track}/>
     <label className="block text-[11px] font-semibold uppercase tracking-[.12em] text-[#4A4540]">Account email<input type="email" readOnly aria-readonly="true" value={access.user.email} className="mt-3 block min-h-14 w-full border border-[#E2DCD2] bg-[#F1EDE6] px-5 text-sm font-normal tracking-normal text-[#61594F]"/></label>
     <label className="block text-[11px] font-semibold uppercase tracking-[.12em] text-[#4A4540]">First name <span className="normal-case tracking-normal text-[#867D72]">(optional)</span><input name="first_name" type="text" minLength={2} maxLength={100} autoComplete="given-name" placeholder="What should we call you?" className="mt-3 block min-h-14 w-full border border-[#E2DCD2] bg-white px-5 text-sm font-normal tracking-normal outline-none focus:border-[#866534]"/></label>
     <label className="flex cursor-pointer items-start gap-4 border border-[#E2DCD2] bg-[#FAF8F5] p-5 text-xs leading-7 text-[#61594F]"><input name="consent_marketing" type="checkbox" value="on" className="mt-1 h-[18px] w-[18px] shrink-0 accent-[#866534]"/><span><strong className="text-[#1A1715]">Optional:</strong> Send me occasional Dyasse Shop new pattern releases and creative inspiration. This is not required for course or pattern access. I can withdraw through Dyasse support at any time.</span></label>
     <button type="submit" className="flex min-h-14 items-center justify-center gap-3 bg-[#1A1715] px-6 text-sm font-semibold text-white transition hover:bg-[#3F3328]">Unlock all free lessons <ArrowRight size={17}/></button>
     <p className="flex items-start gap-2 text-[11px] leading-6 text-[#736A61]"><ShieldCheck size={15} className="mt-1 shrink-0 text-[#866534]"/>We use your email for secure membership and service messages. Marketing consent is never preselected. <Link className="font-semibold underline" href="/privacy">Privacy policy</Link>.</p>
    </form>
    <Link href={'/academy/'+track} className="mt-7 inline-block text-xs font-semibold text-[#866534] underline underline-offset-4">Back to the course roadmap</Link>
   </div>
  </div>
 </main>
}
