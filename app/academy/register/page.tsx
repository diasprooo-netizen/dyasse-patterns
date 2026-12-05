import Link from 'next/link'
import { redirect } from 'next/navigation'
import { CheckCircle2, CreditCard, ShieldCheck, LockKeyhole } from 'lucide-react'
import { isCraft } from '@/lib/academy-course'
import { academyCardVerificationReady } from '@/lib/academy-stripe'
import { academyIdentity } from '@/lib/academy-access'
export const dynamic='force-dynamic'
export const metadata={title:'Register for Dyasse Academy',robots:{index:false,follow:false}}
export default async function AcademyRegister({searchParams}:{searchParams?:{track?:string;cancel?:string;unavailable?:string}}){
 const track=searchParams?.track||'crochet'
 if(!isCraft(track))redirect('/academy')
 const access=await academyIdentity(track)
 if(!access.user)redirect('/account/login?next='+encodeURIComponent('/academy/register?track='+track))
 if(access.verified)redirect('/academy/'+track)
 const enabled=academyCardVerificationReady()
 return <main className="min-h-[70vh] bg-[#FAF6F0] px-5 py-16 text-[#302F2A] sm:px-8">
  <div className="mx-auto max-w-3xl overflow-hidden rounded-[30px] border border-[#E7DCCF] bg-white shadow-[0_20px_70px_rgba(54,43,33,.055)]">
   <div className="border-b border-[#E9DED3] bg-[#F3E7DE] px-8 py-10 sm:px-12">
    <p className="text-xs font-bold tracking-[.2em] text-[#925C6B]">ACADEMY MEMBER REGISTRATION</p>
    <h1 className="mt-4 font-serif text-4xl tracking-[-.045em]">Your learning space starts here.</h1>
    <p className="mt-4 text-sm leading-7 text-[#70655F]">Enrol in the free {track} course with your existing Dyasse account. The syllabus is public; full lessons and progress tracking are member-only.</p>
   </div>
   <div className="p-8 sm:p-12">
    <div className="mb-7 grid gap-3 sm:grid-cols-2">
     <div className="flex gap-3 rounded-xl bg-[#F5F8F0] p-4"><CheckCircle2 className="shrink-0 text-[#5C7D69]" size={22}/><p className="text-sm leading-6"><strong>Free lessons.</strong> No course charge and no recurring subscription.</p></div>
     <div className="flex gap-3 rounded-xl bg-[#F5F8F0] p-4"><ShieldCheck className="shrink-0 text-[#5C7D69]" size={22}/><p className="text-sm leading-6"><strong>Secure card setup.</strong> We never see your card number or CVC.</p></div>
    </div>
    {!enabled?<div role="status" className="mb-7 rounded-xl border border-[#DCC7B9] bg-[#FFF8EF] p-5 text-sm leading-7 text-[#6F5548]"><strong>Card verification is not available yet.</strong> The secure payment provider is not connected. Registration cannot be completed, and Dyasse will not collect card details through a homemade form. <Link href="/contact" className="font-bold underline">Contact support</Link> for availability.</div>:null}
    {searchParams?.unavailable?<p role="alert" className="mb-6 rounded-xl bg-[#FFF3ED] p-4 text-sm text-[#9A493C]">We could not start secure card verification. No course payment was made. Please try again later.</p>:null}
    {searchParams?.cancel?<p className="mb-6 rounded-xl bg-[#F6F3EC] p-4 text-sm text-[#635D52]">You cancelled the verification. No course payment was made.</p>:null}
    <form action="/api/academy/register" method="post" className="grid gap-5">
     <input type="hidden" name="track" value={track}/>
     <label className="text-sm font-semibold">Full name<input name="full_name" type="text" required minLength={2} maxLength={100} autoComplete="name" defaultValue={access.user.name||''} placeholder="Your full name" className="mt-2 w-full rounded-xl border border-[#DCCFC3] bg-white px-4 py-3.5 text-sm outline-none focus:border-[#87536D]"/></label>
     <label className="text-sm font-semibold">Verified account email<input value={access.user.email} readOnly aria-readonly="true" type="email" className="mt-2 w-full rounded-xl border border-[#E2D8CE] bg-[#F8F5F1] px-4 py-3.5 text-sm text-[#5D6860]"/></label>
     <label className="flex items-start gap-3 rounded-xl border border-[#E7DFD6] bg-[#FBF9F6] p-4 text-xs leading-6 text-[#625A53]"><input name="card_ack" type="checkbox" required className="mt-1 h-4 w-4 accent-[#784C63]"/><span>I understand this course is free, but access requires a card setup through Stripe. Stripe processes and may store the payment method. No course fee or automatic subscription will be created. My bank might show a temporary authorisation. Dyasse will not charge this card for future purchases without a separate explicit authorisation. I can request help or deletion through support.</span></label>
     <button type="submit" disabled={!enabled} className="flex min-h-13 items-center justify-center gap-3 rounded-full bg-[#25372E] px-6 py-4 text-sm font-bold text-white disabled:cursor-not-allowed disabled:bg-[#9FA7A0]"><CreditCard size={19}/> {enabled?'Continue to secure card verification':'Card verification unavailable'}</button>
     <p className="text-center text-xs leading-6 text-[#82776F]"><LockKeyhole size={13} className="mr-1 inline"/> No payment-card fields appear on dyasse.com. <Link href="/privacy" className="font-bold underline">Privacy details</Link>.</p>
    </form>
    <Link href={'/academy/'+track} className="mt-7 inline-block text-sm font-semibold text-[#81526B] underline underline-offset-4">Return to course syllabus</Link>
   </div>
  </div>
 </main>
}
