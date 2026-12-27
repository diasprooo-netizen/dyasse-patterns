import Link from 'next/link'
import { AcademyPatternLinks } from '@/components/academy-pattern-links'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowRight, CheckCircle2, LockKeyhole, BookOpen } from 'lucide-react'
import { academy,isCraft,lessonHref } from '@/lib/academy-course'
import { isPublicAcademyLesson } from '@/lib/academy-public-lessons'
import { academyIdentity,academyProgress } from '@/lib/academy-access'
import { AcademyDiagram } from '@/components/academy-diagram'
export const dynamic='force-dynamic'
type Props={params:Promise<{craft:string}>}
export function generateStaticParams(){return [{craft:'crochet'},{craft:'knitting'}]}
export async function generateMetadata({ params: routeParams }:Props):Promise<Metadata>{
  const params = await routeParams

 if(!isCraft(params.craft))return {}
 const c=academy[params.craft]
 const title=c.label+' — Free Guided Lessons | Dyasse Shop'
 const description=params.craft==='crochet'
  ? 'Learn crochet with 3 free beginner lessons, stitch illustrations, gauge tips and a complete 12-lesson course syllabus.'
  : 'Learn knitting with 3 free beginner lessons, clear stitch diagrams, cast-on exercises and a 12-lesson course syllabus.'
 const image=params.craft==='crochet'?'https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/crochet-rose-bag-pattern-3d-floral-clutch-with-gold-o-ring-handles-pdf/73d521170fa9cf2f52af202f.jpg':'https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/product-catalog/ribbed-knit-hat-pattern-pdf-beginner-adult-folded-brim-beanie/7d500fb42ff48e66255f8549.jpg'
 return {
  title:{absolute:title},
  description,
  alternates:{canonical:'/academy/'+params.craft},
  openGraph:{type:'website',title,description,url:'/academy/'+params.craft,siteName:'Dyasse Shop',
    images:[{url:image,alt:'A published Dyasse Shop '+params.craft+' pattern cover, shown as a craft example'}]},
  twitter:{card:'summary_large_image',title,description,images:[image]},
 }
}
export default async function AcademyTrackPage({ params: routeParams }:Props){
  const params = await routeParams

 if(!isCraft(params.craft))notFound()
 const craft=params.craft,c=academy[craft]
 const access=await academyIdentity(craft)
 const finished=access.verified&&access.user?await academyProgress(access.user.id,craft):new Set<string>()
 const levels=['Foundation','Building confidence','Advanced techniques'] as const
 return <main className="bg-[#FAF8F5] text-[#2D332F]">
  <section className="border-b border-[#DFD8CF] bg-[#F0E8DE] px-5 py-16 sm:px-8 lg:py-24">
   <div className="mx-auto max-w-7xl"><Link href="/academy" className="inline-flex items-center gap-2 text-sm font-semibold text-[#825D5B]"><ArrowLeft size={16}/> All academy courses</Link>
    <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
     <div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#87566E]">DYASSE ACADEMY · FREE COURSE</p>
      <h1 className="mt-5 font-serif text-[clamp(3.1rem,6vw,5.9rem)] leading-[1.03] tracking-[-.055em]">{c.label}</h1>
      <p className="mt-5 max-w-xl font-serif text-2xl italic text-[#936A68]">{c.subtitle}</p>
      <p className="mt-6 max-w-2xl text-[16px] leading-9 text-[#655F58]">{c.description}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
       <Link href={access.verified?lessonHref(craft,c.lessons[0].slug):'/academy/join?track='+craft} className="dyasse-button-primary">{access.verified?'Continue learning':'Unlock the course by email'} <ArrowRight size={18}/></Link>
       <span className="text-xs font-semibold text-[#6F695E]">{c.lessons.length} lessons · Three learning stages</span>
      </div>
     </div><AcademyDiagram kind={craft==='crochet'?'chain':'knit'} colour={c.accent}/>
    </div>
   </div>
  </section>
  <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
   <div className="mb-10 flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-[#8C5B6B]">THE COURSE ROADMAP</p><h2 className="mt-3 font-serif text-4xl">Your learning syllabus.</h2></div>{access.verified?<span className="rounded-full border border-[#D3DFD1] bg-[#ECF5ED] px-4 py-2 text-xs font-bold text-[#4B745D]">{finished.size} / {c.lessons.length} lessons completed</span>:<span className="flex items-center gap-2 text-xs text-[#756B64]"><LockKeyhole size={16}/> First 3 lessons free to everyone; later lessons require registration</span>}</div>
   <div className="mb-12 grid gap-3 sm:grid-cols-3">{[{n:'01',label:'Stage 1 · Free to read',detail:'Lessons 1–3 · open without registration'},{n:'02',label:'Stage 2 · Member unlocked',detail:'Lessons 4–8 · email membership'},{n:'03',label:'Stage 3 · Creative mastery',detail:'Lessons 9–12 · same free membership'}].map(s=><div key={s.n} className="border border-[#E2DCD2] bg-white p-5"><span className="font-serif text-3xl italic text-[#B08D57]">{s.n}</span><h3 className="mt-2 text-sm font-semibold text-[#1A1715]">{s.label}</h3><p className="mt-2 text-xs leading-6 text-[#62594F]">{s.detail}</p></div>)}</div>
   <div className="grid gap-12">
    {levels.map((level,levelIdx)=><section key={level}><div className="mb-5 flex items-baseline gap-4 border-b border-[#E0D8CD] pb-4"><span className="font-serif text-3xl text-[#BFA694]">0{levelIdx+1}</span><h3 className="font-serif text-3xl">{level}</h3></div>
      <div className="grid gap-3 md:grid-cols-2">
       {c.lessons.filter(l=>l.level===level).map((l,i)=><article key={l.slug} className="rounded-2xl border border-[#E1D7CD] bg-white p-6 transition hover:border-[#B9A397]">
        <div className="flex items-start justify-between gap-4"><span className="text-[11px] font-bold uppercase tracking-[.12em] text-[#95656D]">Lesson {String(c.lessons.indexOf(l)+1).padStart(2,'0')}</span>{finished.has(l.slug)?<CheckCircle2 size={19} className="text-[#6E916C]"/>:<BookOpen size={19} className="text-[#9C938B]"/>}</div>
        <h4 className="mt-3 font-serif text-2xl">{l.title}</h4>
        <p className="mt-3 text-sm leading-7 text-[#756D64]">{l.summary}</p>
        {access.verified||isPublicAcademyLesson(craft,l.slug)?<Link className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#864E61]" href={lessonHref(craft,l.slug)}>{isPublicAcademyLesson(craft,l.slug)?'Read free lesson':finished.has(l.slug)?'Review lesson':'Open lesson'} <ArrowRight size={15}/></Link>:<Link className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#8B5C6E]" href={'/academy/join?track='+craft}><LockKeyhole size={14}/> Register to open</Link>}
       </article>)}
      </div>
    </section>)}
   </div>
  </section>
  <AcademyPatternLinks craft={craft}/>
 </main>
}
