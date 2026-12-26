import Link from 'next/link'
import { redirect } from 'next/navigation'
import { ArrowRight, BookOpen, CheckCircle2, Heart } from 'lucide-react'
import { academy,isCraft,lessonHref } from '@/lib/academy-course'
import { academyIdentity } from '@/lib/academy-access'
export const dynamic='force-dynamic'
export const metadata={title:'Welcome to the Dyasse Academy',robots:{index:false,follow:false}}
export default async function Welcome({ searchParams: queryParams }:{searchParams?:Promise<{track?:string}>}){
  const searchParams = await queryParams

 const requestedTrack=searchParams?.track||''
 if(!isCraft(requestedTrack))redirect('/academy')
 const track=requestedTrack
 const access=await academyIdentity(track)
 if(!access.user)redirect('/academy/join?track='+track)
 if(!access.verified)redirect('/academy/register?track='+track)
 const firstGated=academy[track].lessons[3]
 return <main className="min-h-[70vh] bg-[#FAF8F5] px-5 py-20 text-center sm:px-8"><div className="mx-auto max-w-3xl border border-[#E2DCD2] bg-white px-8 py-16 sm:px-14">
   <CheckCircle2 className="mx-auto text-[#866534]" size={43} strokeWidth={1.2}/>
   <p className="mt-8 text-[11px] font-semibold uppercase tracking-[.2em] text-[#866534]">WELCOME TO THE MAKER COMMUNITY</p>
   <h1 className="mt-5 font-serif text-[clamp(3.2rem,5vw,5.6rem)] font-medium leading-[1.02]">Your atelier<br/>is <em className="font-normal text-[#866534]">open.</em></h1>
   <p className="mx-auto mt-6 max-w-lg text-sm leading-8 text-[#62594F]">Your email-confirmed Dyasse membership now gives you free access to all 12 {academy[track].label.toLowerCase()} lessons and progress tracking. No payment card or subscription was required.</p>
   <div className="mt-10 flex flex-wrap justify-center gap-3"><Link className="dyasse-button-primary" href={lessonHref(track,firstGated.slug)}>Continue to Lesson 4 <ArrowRight size={17}/></Link><Link className="dyasse-button-secondary" href={'/academy/'+track}>Your course roadmap <BookOpen size={16}/></Link></div>
   <Link href="/academy/starter-kit/patterns" className="mt-7 inline-block text-sm font-semibold text-[#23413c] underline underline-offset-4">Open your two free patterns and charts</Link>
   <p className="mt-10 flex items-center justify-center gap-2 text-xs text-[#766C62]"><Heart size={16} className="text-[#866534]"/>Learn at your own pace.</p>
 </div></main>
}
