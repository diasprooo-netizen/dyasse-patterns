import Link from 'next/link'
import { AcademyPatternLinks } from '@/components/academy-pattern-links'
import { notFound,redirect } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, LockKeyhole } from 'lucide-react'
import { academy,isCraft,findLesson,lessonHref } from '@/lib/academy-course'
import { academyIdentity,academyProgress } from '@/lib/academy-access'
import { PUBLIC_LESSONS,PUBLIC_STUDY,isPublicAcademyLesson,publicLessonKey } from '@/lib/academy-public-lessons'
import { AcademyDiagram } from '@/components/academy-diagram'
import { AdSenseReadyPlacement } from '@/components/adsense-ready-placement'
import { safeJsonLd,SITE_URL } from '@/lib/seo'

export const dynamic='force-dynamic'
type Props={params:Promise<{craft:string;lesson:string}>}
export function generateStaticParams(){return (['crochet','knitting'] as const).flatMap(craft=>PUBLIC_LESSONS[craft].map(lesson=>({craft,lesson})))}
export async function generateMetadata({ params: routeParams }:Props):Promise<Metadata>{
  const params = await routeParams

 if(!isCraft(params.craft))return {robots:{index:false,follow:false}}
 const lesson=findLesson(params.craft,params.lesson)
 if(!lesson)return {robots:{index:false,follow:false}}
 const published=isPublicAcademyLesson(params.craft,lesson.slug)
 if(!published)return {title:'Member lesson',robots:{index:false,follow:false}}
 const title=lesson.title+' — Free '+academy[params.craft].label+' Lesson'
 const shortTitles:Record<string,string>={
  'crochet/tools-and-yarn':'Crochet Hooks & Yarn Basics | Dyasse Shop',
  'crochet/slip-knot-and-chain':'Crochet Slip Knot & Foundation Chain | Dyasse',
  'crochet/single-crochet-rows':'Single Crochet Rows: Beginner Tutorial | Dyasse',
  'knitting/needles-yarn-and-tension':'Knitting Needles & Yarn Tension | Dyasse',
  'knitting/cast-on-basics':'How to Cast On Knitting Stitches | Dyasse',
  'knitting/knit-stitch-garter':'Knit Stitch & Garter Fabric Guide | Dyasse',
 }
 const searchTitle=shortTitles[params.craft+'/'+lesson.slug]||title
 const description=lesson.summary+' Follow the illustrated, step-by-step maker exercise and skill checks.'
 return {title:{absolute:searchTitle},description:description.slice(0,153),
   alternates:{canonical:lessonHref(params.craft,lesson.slug)},robots:{index:true,follow:true},
   openGraph:{type:'article',title,description:description.slice(0,153),url:lessonHref(params.craft,lesson.slug)}}
}
export default async function AcademyLessonPage({ params: routeParams }:Props){
  const params = await routeParams

 if(!isCraft(params.craft))notFound()
 const craft=params.craft,l=findLesson(craft,params.lesson)
 if(!l)notFound()
 const isPublic=isPublicAcademyLesson(craft,l.slug)
 const access=isPublic?{user:null,verified:false}:await academyIdentity(craft)
 if(!isPublic && !access.user)redirect('/academy/join?track='+craft)
 if(!isPublic && !access.verified)redirect('/academy/register?track='+craft)
 const done=(access.verified&&access.user)?await academyProgress(access.user.id,craft):new Set<string>()
 const lessons=academy[craft].lessons
 const idx=lessons.indexOf(l),next=lessons[idx+1],prev=lessons[idx-1]
 const percent=Math.round(100*done.size/lessons.length)
 const study=isPublic?PUBLIC_STUDY[publicLessonKey(craft,l.slug)]:null
 const url=SITE_URL+lessonHref(craft,l.slug)
 const schema=isPublic?{'@context':'https://schema.org','@graph':[
    {'@type':'LearningResource','@id':url+'#lesson',name:l.title,description:l.summary,
     url,educationalLevel:'beginner',learningResourceType:'Lesson',inLanguage:'en',isAccessibleForFree:true,
     teaches:l.objective,provider:{'@id':SITE_URL+'/#organization'},datePublished:'2026-12-05',dateModified:'2026-12-27'},
    {'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[
     {'@type':'ListItem',position:1,name:'Home',item:SITE_URL+'/'},
     {'@type':'ListItem',position:2,name:'Dyasse Academy',item:SITE_URL+'/academy'},
     {'@type':'ListItem',position:3,name:academy[craft].label,item:SITE_URL+'/academy/'+craft},
     {'@type':'ListItem',position:4,name:l.title,item:url}
    ]}
   ]}:null
 return <main className="min-h-screen bg-[#FAF8F5] text-[#2F3631]">
  {schema?<script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(schema)}}/>:null}
  <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8"><nav aria-label="Breadcrumbs" className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#8E786C]"><Link href="/academy">Academy</Link><span>/</span><Link href={'/academy/'+craft}>{academy[craft].label}</Link><span>/</span><span>Lesson {idx+1}</span></nav></div>
  <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-24 sm:px-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
   <aside className="h-fit rounded-[22px] border border-[#E3D9CD] bg-white p-6 lg:sticky lg:top-28">
    <div className="flex items-center justify-between text-xs font-bold text-[#765A5A]"><span>{isPublic?'FREE FOUNDATION COURSE':'YOUR PROGRESS'}</span><span>{isPublic?'Lesson '+(idx+1):done.size+'/'+lessons.length}</span></div>
    {!isPublic?<div className="mt-3 h-2 overflow-hidden rounded-full bg-[#EBE5DB]"><div className="h-full rounded-full bg-[#688578]" style={{width:percent+'%'}}/></div>:null}
    <nav aria-label="Course lessons" className="mt-7 grid gap-1.5">
     {lessons.map((x,i)=>{const free=isPublicAcademyLesson(craft,x.slug);const open=isPublic?free:true
       return open?<Link key={x.slug} href={lessonHref(craft,x.slug)} aria-current={x.slug===l.slug?'page':undefined} className={'flex items-start gap-2 rounded-xl px-3 py-3 text-xs leading-5 transition '+(x.slug===l.slug?'bg-[#F4E6E4] font-bold text-[#844F60]':'text-[#6C6962] hover:bg-[#F8F5F0]')}>
        {done.has(x.slug)?<CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#63826E]"/>:<span className="w-4 shrink-0 text-center font-bold">{i+1}</span>}<span>{x.title}{free?' · Free':''}</span>
       </Link>:<Link key={x.slug} href={'/academy/join?track='+craft} className="flex items-start gap-2 rounded-xl px-3 py-3 text-xs leading-5 text-[#81766B] hover:bg-[#F8F5F0]"><LockKeyhole size={14} className="mt-1 shrink-0"/><span>{x.title} · Member</span></Link>
     })}
    </nav>
   </aside>
   <article className="min-w-0">
    <p className="text-xs font-bold uppercase tracking-[.2em] text-[#895968]">{isPublic?'FREE OPEN LESSON · ':''}{l.level} · LESSON {String(idx+1).padStart(2,'0')} OF {lessons.length}</p>
    <h1 className="mt-5 font-serif text-[clamp(2.6rem,5vw,4.5rem)] leading-[1.08] tracking-[-.05em]">{l.title}</h1>
    <p className="mt-6 max-w-3xl text-base leading-9 text-[#6B665E]">{l.summary}</p>
    <div className="mt-8 rounded-2xl border border-[#E2D8CE] bg-white p-6 text-sm leading-7"><strong className="text-[#78566A]">By the end of this lesson</strong><p className="mt-2 text-[#645D55]">{l.objective}</p></div>
    <div className="mt-9"><AcademyDiagram kind={l.diagram} colour={academy[craft].accent}/></div>
    <section className="mt-14"><p className="text-xs font-bold tracking-[.18em] text-[#A17467]">FOLLOW IN ORDER</p><h2 className="mt-3 font-serif text-3xl">Step-by-step instructions</h2>
     <ol className="mt-7 grid gap-4">{l.steps.map((step,i)=><li key={i} className="flex gap-5 rounded-2xl border border-[#E8DED5] bg-white px-5 py-5 sm:px-7"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0E1DC] font-serif text-lg text-[#85576C]">{String(i+1).padStart(2,'0')}</span><p className="pt-1 text-[15px] leading-8 text-[#615F59]">{step}</p></li>)}</ol>
    </section>
    {study?<section className="mt-16 border-t border-[#E6DCD0] pt-12">
      <p className="text-xs font-bold tracking-[.2em] text-[#916475]">DEEPER STITCH STUDY</p><h2 className="mt-4 font-serif text-[clamp(2rem,4vw,3rem)]">{study.heading}</h2><p className="mt-5 text-[15px] leading-8 text-[#6A655F]">{study.intro}</p>
      {study.sections.map((section,i)=><section key={section.title} className="mt-10"><h3 className="font-serif text-2xl">{String(i+1).padStart(2,'0')}. {section.title}</h3>{section.paragraphs.map((para,j)=><p key={j} className="mt-5 text-[15px] leading-9 text-[#605F58]">{para}</p>)}</section>)}
      <div className="mt-12 overflow-x-auto rounded-[20px] border border-[#DED4C9] bg-white p-5 sm:p-7"><h3 className="mb-5 font-serif text-2xl">{study.table.heading}</h3><table className="min-w-[520px] w-full text-left text-sm"><thead className="bg-[#F3E9E1]"><tr>{study.table.columns.map(c=><th key={c} className="px-4 py-3 font-bold text-[#5E4F4B]">{c}</th>)}</tr></thead><tbody>{study.table.rows.map((r,i)=><tr key={i} className="border-t border-[#EAE1D9]">{r.map((v,k)=><td key={k} className="px-4 py-3 align-top leading-7 text-[#655F57]">{v}</td>)}</tr>)}</tbody></table></div>
      <div className="mt-10"><h3 className="font-serif text-2xl">Related maker resources</h3><div className="mt-4 flex flex-wrap gap-3">{study.related.map(r=><Link key={r.href} href={r.href} className="rounded-full border border-[#D9CAC1] bg-white px-5 py-3 text-sm font-semibold text-[#7D5262]">{r.label} <ArrowRight size={15} className="ml-2 inline"/></Link>)}</div></div>
     </section>:null}
    {isPublic?<AcademyPatternLinks craft={craft} lesson={l.slug}/>:null}
    {isPublic?<AdSenseReadyPlacement placement="academy-mid"/>:null}
    <section className="mt-12 grid gap-5 md:grid-cols-2"><div className="rounded-[22px] bg-[#EAF1E9] p-7"><h2 className="font-serif text-2xl text-[#2B4B3A]">Check your stitch</h2><p className="mt-4 text-sm leading-8 text-[#50685B]">{l.check}</p></div><div className="rounded-[22px] bg-[#F5EAE4] p-7"><h2 className="font-serif text-2xl text-[#754C4E]">If something goes wrong</h2><p className="mt-4 text-sm leading-8 text-[#805E54]">{l.troubleshoot}</p></div></section>
    <section className="mt-12 rounded-[22px] border border-[#E0D4C9] bg-white p-8"><p className="text-xs font-bold tracking-[.2em] text-[#976578]">YOUR PRACTICE</p><h2 className="mt-3 font-serif text-3xl">Try it for yourself</h2><p className="mt-5 text-sm leading-8 text-[#615D57]">{l.practice}</p>
     {!isPublic?<form action="/api/academy/progress" method="post" className="mt-7"><input type="hidden" name="track" value={craft}/><input type="hidden" name="lesson_slug" value={l.slug}/><button className="dyasse-button-primary" type="submit">{done.has(l.slug)?'Lesson completed — save again':'Mark this lesson complete'} <CheckCircle2 size={17}/></button></form>:<p className="mt-5 text-xs leading-6 text-[#756B62]">Free foundation lesson. No account or payment card is needed to read or practise this material.</p>}
    </section>
    {l.glossary.length>0?<section className="mt-12"><h2 className="font-serif text-3xl">Mini glossary</h2><dl className="mt-5 divide-y divide-[#E6DBD0] border-y border-[#E6DBD0]">{l.glossary.map(g=><div key={g.term} className="grid gap-2 py-4 sm:grid-cols-[170px_1fr]"><dt className="text-sm font-bold text-[#83576C]">{g.term}</dt><dd className="text-sm leading-7 text-[#6D665F]">{g.meaning}</dd></div>)}</dl></section>:null}
    {isPublic?<section className="mt-14 rounded-[24px] border border-[#D9D5C8] bg-[#EDF2EA] p-8"><p className="text-xs font-bold uppercase tracking-[.13em] text-[#527260]">FREE ACADEMY FOUNDATION</p><h2 className="mt-4 font-serif text-3xl">Continue your learning path.</h2><p className="mt-4 text-sm leading-8 text-[#607064]">The first three lessons in each course are always public and free. Further lessons are free with an email-confirmed member account. No payment card or recurring subscription is required.</p><Link className="dyasse-button-primary mt-6" href={'/academy/join?track='+craft}>Unlock the rest free by email <ArrowRight size={17}/></Link></section>:null}
    <nav aria-label="Lesson navigation" className="mt-14 flex flex-wrap justify-between gap-4 border-t border-[#E0D7CD] pt-8">
     {prev?<Link className="inline-flex items-center gap-2 text-sm font-bold text-[#8B546A]" href={lessonHref(craft,prev.slug)}><ArrowLeft size={17}/> Previous lesson</Link>:<Link href={'/academy/'+craft} className="text-sm font-bold text-[#8B546A]">Back to syllabus</Link>}
     {next&&(!isPublic||isPublicAcademyLesson(craft,next.slug))?<Link className="inline-flex items-center gap-2 text-sm font-bold text-[#8B546A]" href={lessonHref(craft,next.slug)}>Next lesson <ArrowRight size={17}/></Link>:<Link href={'/academy/'+craft} className="inline-flex items-center gap-2 text-sm font-bold text-[#8B546A]">Course syllabus <BookOpen size={17}/></Link>}
    </nav>
    <p className="mt-9 flex items-start gap-2 text-xs leading-6 text-[#8F857D]"><LockKeyhole size={14} className="mt-1 shrink-0"/> {isPublic?'Free educational lesson.':'Member lesson.'} Illustrations are original schematic learning aids, not a tested substitute for project-specific charts. Practice exercises are independent of paid Dyasse PDFs.</p>
   </article>
  </div>
 </main>
}
