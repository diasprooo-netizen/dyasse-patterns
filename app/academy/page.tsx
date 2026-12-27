import Link from 'next/link'
import { AcademyPatternLinks } from '@/components/academy-pattern-links'
import type { Metadata } from 'next'
import { ArrowRight, BookOpen, CheckCircle2, Mail, LockKeyhole, Scissors, Sparkles } from 'lucide-react'
import { academy } from '@/lib/academy-course'
import { AcademyDiagram } from '@/components/academy-diagram'
export const metadata:Metadata={
 title:{absolute:'Free Crochet & Knitting Courses | Dyasse Academy'},
 description:'Learn crochet and knitting with 6 free public lessons and 18 member lessons, step-by-step exercises, stitch diagrams and maker tips.',
 alternates:{canonical:'/academy'},
 openGraph:{type:'website',title:'Learn to Crochet & Knit | Dyasse Academy',description:'Two structured maker courses with illustrated lessons and practice checkpoints.',url:'/academy'}
}
const programmes=[
 {craft:'crochet' as const,number:'01',icon:Scissors,kicker:'THE CROCHET STUDIO',summary:'Chains, US stitches, rounds, amigurumi, joining, pattern design.',color:'#885066'},
 {craft:'knitting' as const,number:'02',icon:BookOpen,kicker:'THE KNITTING STUDIO',summary:'Casting on, knit and purl, ribbing, shaping, cable work, lace and finishing.',color:'#4E7265'},
]
export default function AcademyHome(){
 return <div className="min-h-screen bg-[#FAF8F5] text-[#293431]">
  <div className="bg-[#23413c] px-5 py-3 text-center text-sm text-[#faf5ec]"><Link className="font-semibold underline underline-offset-4" href="/academy/starter-kit">New: Free crochet and knitting starter kit</Link></div>
  <section className="relative overflow-hidden border-b border-[#E9E1D7] bg-[#EFE7DD] px-5 py-20 sm:px-8 lg:py-28">
   <div className="pointer-events-none absolute -right-32 -top-44 h-[520px] w-[520px] rounded-full border-[90px] border-[#E8DAD0] opacity-80" aria-hidden="true"/>
   <div className="relative mx-auto max-w-7xl">
    <p className="text-[11px] font-bold uppercase tracking-[.28em] text-[#956E60]">A FREE LEARNING STUDIO FOR MAKERS</p>
    <h1 className="mt-7 max-w-5xl font-serif text-[clamp(3.5rem,7vw,6.9rem)] leading-[1.01] tracking-[-.065em]">A whole world<br/>of <em className="font-normal text-[#865068]">stitches</em> to learn.</h1>
    <p className="mt-7 max-w-2xl text-[16px] leading-9 text-[#625E56]">Begin with a simple loop. Work through structured crochet or knitting lessons, build muscle memory, practise stitch counting and finish with your own small pattern design. Learn at your own pace with clear written steps and scalable illustrations.</p>
    <div className="mt-9 flex flex-wrap gap-3"><Link href="/academy/crochet" className="dyasse-button-primary">Explore Crochet <ArrowRight size={17}/></Link><Link href="/academy/knitting" className="dyasse-button-secondary !bg-white">Explore Knitting <ArrowRight size={17}/></Link></div>
    <div className="mt-10 flex flex-wrap gap-7 border-t border-[#D7C8BB] pt-7 text-xs font-semibold text-[#5F5D56]">
     <span><CheckCircle2 className="mr-2 inline text-[#71836D]" size={16}/>24 structured lessons</span>
     <span><CheckCircle2 className="mr-2 inline text-[#71836D]" size={16}/>Practice tasks and stitch checks</span>
     <span><CheckCircle2 className="mr-2 inline text-[#71836D]" size={16}/>No course fee or subscription</span>
    </div>
   </div>
  </section>
  <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
   <div className="mb-11 flex flex-wrap items-end justify-between gap-6"><div><p className="text-xs font-bold tracking-[.2em] text-[#925969]">CHOOSE YOUR PATH</p><h2 className="mt-3 font-serif text-[clamp(2.5rem,4vw,4rem)] tracking-[-.04em]">Two crafts. Endless ideas.</h2></div><p className="max-w-sm text-sm leading-7 text-[#776E64]">The foundation lessons are written for beginners. Later chapters introduce more ambitious techniques.</p></div>
   <div className="grid gap-6 lg:grid-cols-2">
    {programmes.map(p=>{const c=academy[p.craft];return <article key={p.craft} className="group overflow-hidden rounded-[32px] border border-[#E5DBD0] bg-white shadow-[0_18px_50px_rgba(47,37,35,.04)]">
      <div className="flex items-center justify-between border-b border-[#EAE1D6] px-8 py-5"><span className="text-[11px] font-bold tracking-[.2em]" style={{color:p.color}}>{p.kicker}</span><p.icon size={22} strokeWidth={1.4} color={p.color}/></div>
      <AcademyDiagram kind={p.craft==='crochet'?'chain':'knit'} colour={p.color}/>
      <div className="px-8 pb-9 pt-7 sm:px-10">
       <p className="text-xs text-[#96867B]">{p.number} / 02 · {c.lessons.length} lessons</p>
       <h3 className="mt-2 font-serif text-4xl tracking-[-.04em]">{c.label}</h3>
       <p className="mt-4 min-h-16 text-sm leading-8 text-[#73675F]">{p.summary}</p>
       <div className="mt-6 flex items-center justify-between"><span className="text-xs font-bold text-[#5A6F5F]">FREE COURSE ACCESS</span><Link href={'/academy/'+p.craft} className="inline-flex items-center gap-2 rounded-full bg-[#273730] px-6 py-3 text-sm font-bold text-white transition group-hover:bg-[#784C5D]">View syllabus <ArrowRight size={17}/></Link></div>
      </div>
    </article>})}
   </div>
  </section>
  <AcademyPatternLinks/>
  <section className="bg-white px-5 py-16 sm:px-8 lg:py-20"><div className="mx-auto max-w-7xl">
   <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20"><div><p className="text-xs font-bold tracking-[.2em] text-[#946D65]">HOW YOUR LEARNING WORKS</p><h2 className="mt-5 font-serif text-4xl leading-[1.13]">A small lesson.<br/>A real new skill.</h2><p className="mt-5 text-sm leading-8 text-[#776E64]">Designed for steady practice rather than rushed promises. Your final skills depend on practice and the projects you make.</p></div><div className="grid gap-5 sm:grid-cols-3">
     {[{n:'01',title:'Learn',text:'Follow detailed written movements and original schematic diagrams.'},{n:'02',title:'Practise',text:'Make a small swatch and check your stitch count or finished result.'},{n:'03',title:'Improve',text:'Use the troubleshooting notes and mark lessons you have completed.'}].map(x=><article key={x.n} className="border-t-2 border-[#D3A696] pt-5"><p className="font-serif text-4xl text-[#C19D8B]">{x.n}</p><h3 className="mt-4 font-serif text-2xl">{x.title}</h3><p className="mt-3 text-sm leading-7 text-[#756A61]">{x.text}</p></article>)}
   </div></div>
  </div></section>
  <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8"><div className="grid gap-7 rounded-[30px] border border-[#DDD3C7] bg-[#F2EAE1] p-8 sm:p-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
    <div><span className="inline-flex gap-2 text-xs font-bold tracking-[.15em] text-[#8D5766]"><LockKeyhole size={16}/> MEMBER LEARNING SPACE</span><h2 className="mt-4 font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-tight">A place to learn privately.</h2><p className="mt-5 text-sm leading-8 text-[#6E635B]">The first three lessons in each course are public and free without signing in. The other 18 lessons unlock for free after email sign-in and a short registration. A payment card is never required.</p></div>
    <div className="grid gap-4"><div className="flex gap-4 rounded-2xl bg-white p-5"><Mail size={24} className="shrink-0 text-[#866534]"/><div><strong className="text-sm">Email sign-in, not a payment</strong><p className="mt-2 text-xs leading-6 text-[#726A62]">Your email-confirmed account unlocks the full course and saved progress. No Stripe account, payment-card setup or subscription is needed. Marketing emails are an entirely separate, optional choice.</p></div></div><div className="flex flex-wrap items-center gap-4"><Link href="/academy/join?track=crochet" className="dyasse-button-primary">Join free by email <ArrowRight size={17}/></Link><Link href="/privacy" className="text-xs font-semibold text-[#866534] underline underline-offset-4">Read our privacy policy</Link></div></div>
   </div></section>
 </div>
}
