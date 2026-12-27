import Link from 'next/link'
import { AcademyPatternLinks } from '@/components/academy-pattern-links'
import type { Metadata } from 'next'
import { ArrowRight, BookOpen, Mail, Printer } from 'lucide-react'
import { SITE_URL } from '@/lib/seo'

const path='/academy/starter-kit'
export const metadata:Metadata={
 title:'Free Crochet & Knitting Starter Kit',
 description:'Learn crochet or knitting with free guided lessons and two beginner coaster patterns. Includes written instructions and printable stitch charts.',
 alternates:{canonical:path},
 openGraph:{title:'Two free patterns. One place to start.',description:'Free crochet and knitting lessons, plus two beginner coaster patterns with printable stitch charts.',url:SITE_URL+path},
}
const crafts=[
 {id:'crochet',label:'Crochet',title:'Double-Ridge Coaster',detail:'A simple single crochet square with two raised ridges. Practise turning rows and working into the back loop.',tool:'4 mm hook · worsted cotton',symbol:'×'},
 {id:'knitting',label:'Knitting',title:'Twin-Stripe Coaster',detail:'A garter-stitch square with two contrasting stripes. Learn to knit flat and change yarn color at the edge.',tool:'4 mm needles · worsted cotton',symbol:'K'},
]
export default function StarterKit(){
 return <main className="bg-[#fcfaf6] text-[#25211f]">
 <section className="bg-[#23413c] px-5 pb-16 pt-10 text-[#faf5ec] sm:px-10 sm:pb-24">
 <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.08fr_.92fr]">
 <div><Link href="/academy" className="text-sm text-[#f0d9a9] underline underline-offset-4">Dyasse Academy</Link>
 <p className="mb-5 mt-12 text-xs font-semibold uppercase tracking-[.18em] text-[#f0d9a9]">Free beginner starter kit</p>
 <h1 className="max-w-2xl font-serif text-[clamp(3.25rem,8vw,6.7rem)] leading-[.94] tracking-[-.05em]">Make your first <em className="font-normal text-[#f0d9a9]">coaster.</em></h1>
 <p className="mt-6 max-w-md text-base leading-8 text-[#f0e9dc]">Learn to crochet or knit with guided lessons. Confirm your email to unlock both coaster patterns, with step-by-step instructions and printable stitch charts.</p>
 <a href="#choose" className="mt-8 inline-flex min-h-12 items-center gap-3 rounded-sm bg-[#f0d9a9] px-6 py-3 text-sm font-semibold text-[#213a35]">Choose your free course <ArrowRight size={18}/></a>
 <p className="mt-4 text-xs leading-6 text-[#f0e9dc]">No card, no payment. Pattern news is optional.</p></div>
 <div aria-hidden="true" className="hidden items-center justify-center gap-4 lg:flex">
 {crafts.map((c,i)=><div key={c.id} className={'rounded-sm border border-[#d4bf95] bg-[#faf5ec] p-5 text-[#28443e] shadow-xl '+(i===0?'-rotate-6':'rotate-6')}>
 <div className="grid grid-cols-6 border-l border-t border-[#b7ad9d]">{Array.from({length:36},(_,n)=><span key={n} className={'flex h-7 w-7 items-center justify-center border-b border-r border-[#b7ad9d] text-xs '+([1,4].includes(Math.floor(n/6))?'bg-[#e6d2b8]':'')}>{c.symbol}</span>)}</div><p className="mt-3 font-serif text-xl">{c.label}</p></div>)}
 </div></div></section>
 <section id="choose" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-14 sm:px-10 sm:py-20">
 <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#755437]">Pick a craft to start</p>
 <h2 className="mt-3 font-serif text-5xl">Two ways to make it.</h2>
 <div className="mt-8 grid gap-5 md:grid-cols-2">
 {crafts.map((c,i)=><article key={c.id} className="flex flex-col border border-[#e3d8ca] bg-white p-6 sm:p-8">
 <p className="text-xs font-semibold uppercase tracking-[.14em] text-[#755437]">0{i+1} · {c.label} · 12 lessons</p>
 <h3 className="mt-3 font-serif text-4xl leading-tight">{c.title}</h3><p className="mt-3 flex-1 text-sm leading-7 text-[#53483d]">{c.detail}</p>
 <p className="mt-4 text-xs font-semibold text-[#665749]">{c.tool}</p>
 <div className="mt-6 flex flex-wrap items-center gap-4"><Link href={'/academy/join?track='+c.id} className="dyasse-button-primary">Join free <ArrowRight size={16}/></Link><Link href={'/academy/'+c.id} className="text-sm font-semibold text-[#23413c] underline underline-offset-4">See lessons</Link></div>
 </article>)}</div>
 <div className="mt-10 grid gap-6 border-t border-[#e3d8ca] pt-8 sm:grid-cols-3">
 {[{Icon:BookOpen,title:'Try the lessons',text:'The first three lessons in each course are open without an account.'},{Icon:Mail,title:'Confirm your email',text:'Open the secure sign-in link and activate your free course. You can leave marketing unchecked.'},{Icon:Printer,title:'Print your patterns',text:'Your welcome page opens both written patterns and charts. Use Print to save a PDF at home.'}].map(({Icon,title,text})=><div key={title}><Icon className="text-[#23413c]" size={22}/><h3 className="mt-3 font-serif text-2xl">{title}</h3><p className="mt-2 text-sm leading-7 text-[#53483d]">{text}</p></div>)}
 </div>
 <div className="mt-8 text-sm leading-7 text-[#53483d]"><Link href="/academy/starter-kit/patterns" className="font-semibold text-[#23413c] underline underline-offset-4">Already enrolled? Open the pattern pack</Link><span className="mx-3" aria-hidden="true">·</span><Link href="/privacy" className="underline underline-offset-4">Privacy</Link></div>
 </section><AcademyPatternLinks/></main>
}
