import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowLeft, ArrowRight, BookOpen, Mail, ShieldCheck } from 'lucide-react'
import { academy,isCraft } from '@/lib/academy-course'
import { customerIdentity } from '@/lib/customer'
export const dynamic='force-dynamic'
export const metadata={title:'Join Dyasse Academy for Free',robots:{index:false,follow:false}}
type Props={searchParams?:Promise<{track?:string;status?:string}>}
export default async function AcademyJoin({ searchParams: queryParams }:Props){
  const searchParams = await queryParams

 const requestedTrack=searchParams?.track||''
 const track=isCraft(requestedTrack)?requestedTrack:'crochet'
 const me=await customerIdentity()
 if(me)redirect('/academy/register?track='+track)
 return <main className="bg-[#FAF8F5] px-5 py-16 text-[#1A1715] sm:px-8 lg:py-24">
   <div className="mx-auto grid max-w-5xl overflow-hidden border border-[#E2DCD2] bg-white lg:grid-cols-[.9fr_1.1fr]">
     <div className="relative flex flex-col justify-between bg-[#1A1715] p-8 text-[#FAF8F5] sm:p-12">
      <div><Link href="/academy" className="inline-flex items-center gap-2 text-xs font-semibold text-[#E6CFA8]"><ArrowLeft size={16}/> Back to Academy</Link><p className="mt-12 text-[11px] font-semibold uppercase tracking-[.2em] text-[#D3B67D]">A PERSONAL INVITATION</p><h1 className="mt-5 font-serif text-[clamp(3.3rem,5vw,5.7rem)] font-medium leading-[.95]">Learn<br/>beautifully.<br/><em className="font-normal text-[#E6CFA8]">For free.</em></h1><p className="mt-6 max-w-sm text-sm leading-8 text-[#D9D1C6]">Just your email. Confirm the link sent to your inbox to unlock the complete {academy[track].label.toLowerCase()} course and save your lesson progress.</p></div>
      <div className="mt-16 flex items-start gap-3 border-t border-[#514536] pt-6 text-xs leading-7 text-[#D4C6B1]"><ShieldCheck size={18} className="mt-1 shrink-0 text-[#E6CFA8]"/>No credit card, subscription or paid checkout. Marketing emails are optional and require separate consent.</div>
     </div>
     <div className="flex flex-col justify-center p-8 sm:p-12 lg:p-16">
      <span className="inline-flex h-12 w-12 items-center justify-center border border-[#DBC9AB] text-[#866534]"><Mail size={23} strokeWidth={1.3}/></span>
      <h2 className="mt-6 font-serif text-4xl font-medium">Your seat in the atelier.</h2>
      <p className="mt-4 text-sm leading-8 text-[#61594F]">Enter your email and we’ll send a secure, single-use sign-in link. After signing in, activate your course to unlock both starter patterns. Adding your name and signing up for pattern news are optional. Open the link in the same browser you use to request it.</p>
      {searchParams?.status==='sent'?<div role="status" className="mt-8 border border-[#BCCEB5] bg-[#F2F6F0] p-5 text-sm leading-7 text-[#42613D]"><strong>Check your inbox.</strong> If the address can receive sign-in messages, the link has been sent. Open it to continue. Check your spam folder if necessary.</div>:null}
      {searchParams?.status==='unavailable'?<div role="alert" className="mt-7 border border-[#E8CCBB] bg-[#FFF8F2] p-5 text-sm leading-7 text-[#8A4D3F]">Email sign-in could not be started. Please use <Link href="/account/login" className="underline">your existing account</Link> or try again.</div>:null}
      <form action="/api/academy/request-link" method="post" className="mt-8 grid gap-5">
       <input type="hidden" name="track" value={track}/>
       <label className="text-xs font-semibold uppercase tracking-[.08em] text-[#4A4540]">Email address<input type="email" name="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className="mt-3 block min-h-14 w-full rounded-sm border border-[#E2DCD2] bg-[#FAF8F5] px-5 text-sm font-normal tracking-normal text-[#1A1715] outline-none focus:border-[#866534]"/></label>
       <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[10000px] h-px w-px opacity-0"/>
       <button type="submit" className="flex min-h-14 items-center justify-center gap-3 bg-[#1A1715] px-6 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#3C3128]">Email me a free access link <ArrowRight size={17}/></button>
       <p className="text-[11px] leading-6 text-[#766C62]">By continuing, you request an account access email and agree to our <Link className="underline underline-offset-4" href="/privacy">Privacy Policy</Link> and <Link className="underline underline-offset-4" href="/terms">Terms</Link>. This does not subscribe you to marketing.</p>
      </form>
      <p className="mt-7 text-xs text-[#766C62]">Already have a password-based account? <Link className="font-semibold text-[#866534] underline" href={'/account/login?next='+encodeURIComponent('/academy/register?track='+track)}>Sign in here</Link>.</p>
      <div className="mt-10 border-t border-[#E2DCD2] pt-5"><Link href={'/academy/'+track} className="inline-flex items-center gap-2 text-xs font-semibold text-[#866534]">See the {academy[track].label.toLowerCase()} syllabus <BookOpen size={16}/></Link></div>
     </div>
   </div>
 </main>
}
