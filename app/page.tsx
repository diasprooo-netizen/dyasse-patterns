import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, FileText, Heart, LockKeyhole, Scissors, ShieldCheck, Sparkles } from 'lucide-react'
import { getPublishedProductCards } from '@/lib/products'
import { productCoverAlt } from '@/lib/image-seo'
import { ProductCard } from '@/components/product-card'
import { ShopConfidence } from '@/components/shop-confidence'
import { primaryCollection } from '@/lib/seo'
import { AcademyDiagram } from '@/components/academy-diagram'

export const revalidate=3600
export const metadata:Metadata={
 title:{absolute:'Dyasse Shop — Original Crochet & Knitting PDF Patterns'},
 description:'Shop original crochet and knitting PDF patterns for bags, baby booties, keychains and accessories. Explore the Dyasse learning academy and choose a digital project.',
 alternates:{canonical:'/'},
}

const categories=[
 {slug:'crochet-patterns',name:'All crochet patterns',hint:'Find your next crochet project'},
 {slug:'crochet-bags',name:'Bags & purses',hint:'Carry something handmade'},
 {slug:'baby-shoes',name:'Baby booties',hint:'Small soles and sweet details'},
 {slug:'keychains',name:'Mini keychains',hint:'Little projects, lovely gifts'},
 {slug:'amigurumi',name:'Amigurumi',hint:'Characters and plush designs'},
 {slug:'knitting-patterns',name:'Knitting patterns',hint:'Scarves, hats and headbands'},
 {slug:'crochet-accessories',name:'Wearable crochet',hint:'Accessories for everyday'},
 {slug:'beaded-bags',name:'Beaded bags',hint:'Detailed evening accessories'},
] as const
const featuredSlugs=[
 'crochet-rose-bag-pattern-3d-floral-clutch-with-gold-o-ring-handles-pdf',
 'crochet-bow-bag-pattern-pdf-chunky-yarn-shoulder-purse-coquette-ribbon-bag-diy',
 'crochet-cat-keychain-pattern-pdf-chubby-amigurumi-bag-charm-kawaii-plush-tutorial',
 'crochet-baby-booties-pattern-pdf-mary-jane-t-bar-shoe-tutorial-digital-download',
 'striped-crochet-hobo-bag-pattern-pdf-origami-fold-geometric-tote',
 'crochet-lion-keychain-pattern-pdf-8-petal-flower-amigurumi-bag-charm',
 'cable-knit-scarf-pattern-pdf-easy-textured-winter-scarf',
 'pearl-beaded-clutch-pattern-pdf-bridal-wedding-purse-kiss-lock-evening-bag-tutorial',
]

export default async function Home(){
 const published=await getPublishedProductCards()
 const curated=featuredSlugs.flatMap(slug=>{const p=published.find(p=>p.slug===slug);return p?[p]:[]})
 const featured=[...curated,...published.filter(p=>!featuredSlugs.includes(p.slug))].slice(0,8)
 const hero=featured[0]||published[0]
 const detail=featured.find(p=>p.id!==hero?.id)||published.find(p=>p.id!==hero?.id)
 const collectionCards=categories.map(cat=>{
  const representative=cat.slug==='crochet-patterns'?hero:published.find(p=>primaryCollection(p)===cat.slug)
  return {...cat,image:representative?.image_url||hero?.image_url||null}
 })
 return <div className="bg-[#FCFAF6] text-[#27312E]">
  <section className="relative overflow-hidden border-b border-[#E5DED5] bg-[#F2E9DF]">
   <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full border-[75px] border-[#E8DCD0] opacity-70" aria-hidden="true"/>
   <div className="relative mx-auto grid max-w-[1420px] lg:min-h-[595px] lg:grid-cols-[1.03fr_.97fr]">
    <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
     <div className="flex items-center gap-4"><span className="h-px w-12 bg-[#926675]"/><p className="text-[11px] font-bold uppercase tracking-[.24em] text-[#88576C]">THE DYASSE PATTERN ATELIER</p></div>
     <h1 className="mt-7 max-w-2xl font-serif text-[clamp(3.55rem,5.8vw,6.9rem)] leading-[.99] tracking-[-.065em]">Made with yarn.<br/><em className="font-normal text-[#92576B]">Made with love.</em></h1>
     <p className="mt-7 max-w-xl text-[16px] leading-9 text-[#655F57]">Discover thoughtful crochet and knitting PDF patterns for bags, tiny keychains, baby booties and more. Browse actual project details, choose a design and download the instructions after checkout.</p>
     <div className="mt-9 flex flex-wrap gap-3"><Link href="/patterns" className="dyasse-button-primary">Shop all PDF patterns <ArrowRight size={18}/></Link><Link href="/academy" className="dyasse-button-secondary !border-[#BDAFA1] !bg-white/80">Explore the free academy <BookOpen size={18}/></Link></div>
     <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#DDCFC2] pt-6 text-xs font-semibold text-[#696357]"><span><FileText size={16} className="mr-2 inline text-[#815367]"/>Digital PDF patterns</span><span><ShieldCheck size={16} className="mr-2 inline text-[#815367]"/>Secure checkout</span><span><Heart size={16} className="mr-2 inline text-[#815367]"/>Original maker projects</span></div>
    </div>
    <div className="relative grid min-h-[400px] grid-cols-[1.15fr_.85fr] grid-rows-2 gap-2 bg-[#E5DCD1] p-2 lg:min-h-full lg:gap-3 lg:p-3">
     <div className="relative row-span-2 overflow-hidden rounded-[20px] bg-[#D8C7B8]">
      {hero?.image_url?<Image src={hero.image_url} alt={productCoverAlt(hero)} fill priority sizes="(min-width:1024px) 29vw, 60vw" className="object-cover"/>:null}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A2920]/70 via-transparent to-transparent px-6 pb-6 pt-24"><p className="text-xs font-bold uppercase tracking-[.13em] text-white">PDF PATTERNS · DYASSE SHOP</p></div>
     </div>
     <div className="relative overflow-hidden rounded-[18px] bg-[#DCD0C3]">{detail?.image_url?<Image src={detail.image_url} alt={productCoverAlt(detail)} fill priority sizes="(min-width:1024px) 19vw, 40vw" className="object-cover"/>:null}</div>
     <div className="flex flex-col justify-between rounded-[18px] bg-[#5F796A] p-5 text-white sm:p-7"><Sparkles size={26} strokeWidth={1.3}/><div><p className="font-serif text-[clamp(1.4rem,2.5vw,2.3rem)] leading-tight">Learn the craft.<br/>Make it yours.</p><Link href="/academy" className="mt-5 inline-flex items-center gap-2 text-xs font-bold underline underline-offset-4">Visit the Academy <ArrowUpRight size={16}/></Link></div></div>
    </div>
   </div>
  </section>
  <section className="border-b border-[#E9E2D9] bg-white"><div className="mx-auto grid max-w-7xl gap-4 px-6 py-6 text-xs text-[#625E58] sm:grid-cols-3 sm:px-8">
   {[{Icon:FileText,title:'Download the PDF',desc:'Digital files, not finished objects'},{Icon:CheckCircle2,title:'Read the details',desc:'Materials and design notes before buying'},{Icon:BookOpen,title:'Learn the stitches',desc:'Crochet and knitting course paths'}].map(({Icon,title,desc})=><div key={title} className="flex items-center gap-3 sm:justify-center"><Icon size={23} strokeWidth={1.5} className="shrink-0 text-[#916378]"/><span><strong className="block text-[#2D3A33]">{title}</strong><span className="mt-0.5 block">{desc}</span></span></div>)}
  </div></section>
  <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24">
   <div className="mb-9 flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#996C75]">FIND YOUR NEXT MAKE</p><h2 className="mt-3 font-serif text-[clamp(2.6rem,4vw,4.2rem)] tracking-[-.04em]">Explore the collections.</h2></div><Link href="/patterns" className="text-sm font-bold text-[#85566A] underline underline-offset-4">All {published.length} released patterns <ArrowUpRight size={16} className="inline"/></Link></div>
   <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {collectionCards.map((cat,i)=><Link key={cat.slug} href={'/collections/'+cat.slug} className="group overflow-hidden rounded-[24px] border border-[#E5DCD1] bg-white transition hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(40,32,25,.07)]">
     <div className="relative aspect-[4/3] overflow-hidden bg-[#EDE5DC]">{cat.image?<Image src={cat.image} alt={cat.name+' — Dyasse pattern collection'} fill sizes="(min-width:1024px) 23vw,(min-width:640px) 44vw,90vw" className="object-cover transition duration-500 group-hover:scale-105" loading="lazy" decoding="async"/>:null}<span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold tracking-[.1em] text-[#6A4E53]">{String(i+1).padStart(2,'0')}</span></div>
     <div className="flex items-start justify-between gap-3 p-5"><div><h3 className="font-serif text-[22px] leading-tight">{cat.name}</h3><p className="mt-2 text-xs text-[#81766E]">{cat.hint}</p></div><ArrowUpRight size={18} className="mt-1 shrink-0 text-[#87566C]"/></div>
    </Link>)}
   </div>
  </section>
  <section className="border-y border-[#D9DAD1] bg-[#E6EEE6]">
   <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:py-20">
    <div><span className="inline-flex items-center gap-2 rounded-full bg-[#D3E3D5] px-4 py-2 text-[11px] font-bold uppercase tracking-[.13em] text-[#456A56]"><BookOpen size={16}/> FREE MAKER ACADEMY</span>
     <h2 className="mt-6 font-serif text-[clamp(2.8rem,4.6vw,4.9rem)] leading-[1.06] tracking-[-.05em]">Learn the stitch.<br/><em className="font-normal text-[#4D7864]">Love the process.</em></h2>
     <p className="mt-6 max-w-lg text-sm leading-8 text-[#576D5F]">From the first slip knot or cast-on to shaping, cables, swatches and small original designs. Explore 24 detailed lessons across two structured courses with diagrams, practice tasks and progress tracking.</p>
     <Link href="/academy" className="dyasse-button-primary mt-7">Discover the free courses <ArrowRight size={17}/></Link>
     <p className="mt-4 flex max-w-lg items-start gap-2 text-xs leading-6 text-[#587063]"><LockKeyhole size={16} className="mt-1 shrink-0"/> Full lessons require an account and secure card verification. No course fee or subscription. Verification is available only when the payment provider is configured.</p>
    </div>
    <div className="grid gap-4 sm:grid-cols-2">
     <Link href="/academy/crochet" className="group overflow-hidden rounded-[24px] border border-[#CAD9CA] bg-white"><AcademyDiagram kind="chain" colour="#906477"/><div className="flex items-center justify-between px-6 pb-6 pt-3"><span><strong className="block font-serif text-2xl">Crochet course</strong><span className="mt-1 block text-xs text-[#7A7166]">12 guided lessons</span></span><ArrowRight size={20} className="text-[#87586E]"/></div></Link>
     <Link href="/academy/knitting" className="group overflow-hidden rounded-[24px] border border-[#CAD9CA] bg-white"><AcademyDiagram kind="knit" colour="#4D7465"/><div className="flex items-center justify-between px-6 pb-6 pt-3"><span><strong className="block font-serif text-2xl">Knitting course</strong><span className="mt-1 block text-xs text-[#7A7166]">12 guided lessons</span></span><ArrowRight size={20} className="text-[#4D7465]"/></div></Link>
    </div>
   </div>
  </section>
  <section className="mx-auto max-w-7xl px-6 py-16 sm:px-8 lg:py-24"><div className="mb-9 flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#996C75]">FROM THE PATTERN LIBRARY</p><h2 className="mt-3 font-serif text-[clamp(2.6rem,4vw,4.1rem)] tracking-[-.04em]">Pieces worth making.</h2><p className="mt-4 max-w-2xl text-sm leading-7 text-[#746D63]">Every item below is a downloadable pattern. Check its materials, measurements and construction in the individual listing before purchase.</p></div><Link href="/patterns" className="text-sm font-bold text-[#85566A] underline underline-offset-4">Explore the full pattern library <ArrowUpRight size={16} className="inline"/></Link></div>
   {featured.length>0?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{featured.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<p className="text-sm">Products are temporarily unavailable. Please check again later.</p>}
  </section>
  <ShopConfidence/>
  <section className="border-t border-[#E8DDD2] bg-[#F1E8DD] px-6 py-16 text-center sm:px-8 lg:py-20">
   <Scissors size={28} className="mx-auto text-[#935D72]" strokeWidth={1.5}/>
   <h2 className="mx-auto mt-5 max-w-3xl font-serif text-[clamp(2.4rem,4vw,4rem)] leading-tight">A beautiful pattern starts with the right details.</h2>
   <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-[#70665C]">Need to decode a crochet abbreviation, choose yarn for a handmade bag or understand a PDF? Browse the free practical guides, or visit the Academy for a structured lesson path.</p>
   <div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/guides" className="dyasse-button-primary">Read the maker guides <ArrowRight size={16}/></Link><Link href="/academy" className="dyasse-button-secondary !bg-white">View the Academy <BookOpen size={17}/></Link></div>
  </section>
 </div>
}
