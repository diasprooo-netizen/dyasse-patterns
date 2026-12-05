import Link from 'next/link'
import { notFound,redirect } from 'next/navigation'
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, LockKeyhole } from 'lucide-react'
import { academy,isCraft,findLesson,lessonHref } from '@/lib/academy-course'
import { academyIdentity,academyProgress } from '@/lib/academy-access'
import { AcademyDiagram } from '@/components/academy-diagram'
export const dynamic='force-dynamic'
export const metadata={title:'Academy lesson | Dyasse',robots:{index:false,follow:false}}
type Props={params:{craft:string;lesson:string}}
export default async function AcademyLessonPage({params}:Props){
 if(!isCraft(params.craft))notFound()
 const craft=params.craft
 const l=findLesson(craft,params.lesson)
 if(!l)notFound()
 const access=await academyIdentity(craft)
 if(!access.user)redirect('/account/login?next='+encodeURIComponent(lessonHref(craft,l.slug)))
 if(!access.verified)redirect('/academy/register?track='+craft)
 const done=await academyProgress(access.user.id,craft)
 const lessons=academy[craft].lessons
 const idx=lessons.indexOf(l)
 const next=lessons[idx+1],prev=lessons[idx-1]
 const percent=Math.round(100*done.size/lessons.length)
 return <main className="min-h-screen bg-[#FBF8F3] text-[#2F3631]">
  <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8"><nav className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#8E786C]"><Link href="/academy">Academy</Link><span>/</span><Link href={'/academy/'+craft}>{academy[craft].label}</Link><span>/</span><span>Lesson {idx+1}</span></nav></div>
  <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-24 sm:px-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
   <aside className="h-fit rounded-[22px] border border-[#E3D9CD] bg-white p-6 lg:sticky lg:top-28">
    <div className="flex items-center justify-between text-xs font-bold text-[#765A5A]"><span>YOUR PROGRESS</span><span>{done.size}/{lessons.length}</span></div>
    <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EBE5DB]"><div className="h-full rounded-full bg-[#688578]" style={{width:percent+'%'}}/></div>
    <nav aria-label="Course lessons" className="mt-7 grid gap-1.5">
     {lessons.map((x,i)=><Link key={x.slug} href={lessonHref(craft,x.slug)} aria-current={x.slug===l.slug?'page':undefined} className={'flex items-start gap-2 rounded-xl px-3 py-3 text-xs leading-5 transition '+(x.slug===l.slug?'bg-[#F4E6E4] font-bold text-[#844F60]':'text-[#6C6962] hover:bg-[#F8F5F0]')}>
      {done.has(x.slug)?<CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#63826E]"/>:<span className="w-4 shrink-0 text-center font-bold">{i+1}</span>}
      <span>{x.title}</span>
     </Link>)}
    </nav>
   </aside>
   <article className="min-w-0">
    <p className="text-xs font-bold uppercase tracking-[.2em] text-[#895968]">{l.level} · LESSON {String(idx+1).padStart(2,'0')} OF {lessons.length}</p>
    <h1 className="mt-5 font-serif text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.08] tracking-[-.05em]">{l.title}</h1>
    <p className="mt-6 max-w-3xl text-base leading-9 text-[#6B665E]">{l.summary}</p>
    <div className="mt-8 rounded-2xl border border-[#E2D8CE] bg-white p-6 text-sm leading-7"><strong className="text-[#78566A]">By the end of this lesson</strong><p className="mt-2 text-[#645D55]">{l.objective}</p></div>
    <div className="mt-9"><AcademyDiagram kind={l.diagram} colour={academy[craft].accent}/></div>
    <section className="mt-14">
     <p className="text-xs font-bold tracking-[.18em] text-[#A17467]">FOLLOW IN ORDER</p><h2 className="mt-3 font-serif text-3xl">Step-by-step instructions</h2>
     <ol className="mt-7 grid gap-4">{l.steps.map((step,i)=><li key={i} className="flex gap-5 rounded-2xl border border-[#E8DED5] bg-white px-5 py-5 sm:px-7"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0E1DC] font-serif text-lg text-[#85576C]">{String(i+1).padStart(2,'0')}</span><p className="pt-1 text-[15px] leading-8 text-[#615F59]">{step}</p></li>)}</ol>
    </section>
    <section className="mt-12 grid gap-5 md:grid-cols-2">
     <div className="rounded-[22px] bg-[#EAF1E9] p-7"><h2 className="font-serif text-2xl text-[#2B4B3A]">Check your stitch</h2><p className="mt-4 text-sm leading-8 text-[#50685B]">{l.check}</p></div>
     <div className="rounded-[22px] bg-[#F5EAE4] p-7"><h2 className="font-serif text-2xl text-[#754C4E]">If something goes wrong</h2><p className="mt-4 text-sm leading-8 text-[#805E54]">{l.troubleshoot}</p></div>
    </section>
    <section className="mt-12 rounded-[22px] border border-[#E0D4C9] bg-white p-8"><p className="text-xs font-bold tracking-[.2em] text-[#976578]">YOUR PRACTICE</p><h2 className="mt-3 font-serif text-3xl">Try it for yourself</h2><p className="mt-5 text-sm leading-8 text-[#615D57]">{l.practice}</p>
     <form action="/api/academy/progress" method="post" className="mt-7"><input type="hidden" name="track" value={craft}/><input type="hidden" name="lesson_slug" value={l.slug}/><button className="dyasse-button-primary" type="submit">{done.has(l.slug)?'Lesson completed — save again':'Mark this lesson complete'} <CheckCircle2 size={17}/></button></form>
    </section>
    {l.glossary.length>0?<section className="mt-12"><h2 className="font-serif text-3xl">Mini glossary</h2><dl className="mt-5 divide-y divide-[#E6DBD0] border-y border-[#E6DBD0]">{l.glossary.map(g=><div key={g.term} className="grid gap-2 py-4 sm:grid-cols-[170px_1fr]"><dt className="text-sm font-bold text-[#83576C]">{g.term}</dt><dd className="text-sm leading-7 text-[#6D665F]">{g.meaning}</dd></div>)}</dl></section>:null}
    <nav aria-label="Lesson navigation" className="mt-14 flex flex-wrap justify-between gap-4 border-t border-[#E0D7CD] pt-8">
     {prev?<Link className="inline-flex items-center gap-2 text-sm font-bold text-[#8B546A]" href={lessonHref(craft,prev.slug)}><ArrowLeft size={17}/> Previous lesson</Link>:<Link href={'/academy/'+craft} className="text-sm font-bold text-[#8B546A]">Back to syllabus</Link>}
     {next?<Link className="inline-flex items-center gap-2 text-sm font-bold text-[#8B546A]" href={lessonHref(craft,next.slug)}>Next lesson <ArrowRight size={17}/></Link>:<Link href={'/academy/'+craft} className="inline-flex items-center gap-2 text-sm font-bold text-[#8B546A]">Finish syllabus <BookOpen size={17}/></Link>}
    </nav>
    <p className="mt-9 flex items-start gap-2 text-xs leading-6 text-[#8F857D]"><LockKeyhole size={14} className="mt-1 shrink-0"/> Member lesson. Illustrations are original schematic learning aids, not a tested substitute for every project’s pattern chart. The practice exercises are independent of any paid Dyasse PDF.</p>
   </article>
  </div>
 </main>
}
