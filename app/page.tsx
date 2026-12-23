import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import { ArrowRight, ArrowUpRight, BookOpen, Check, FileText, MoveUpRight, Scissors } from 'lucide-react'
import { getPublishedProductCards } from '@/lib/products'
import { productCoverAlt } from '@/lib/image-seo'
import { ProductCard } from '@/components/product-card'
import { CHRISTMAS_ORNAMENT_BUNDLE_SLUG, primaryCollection } from '@/lib/seo'
import { AcademyDiagram } from '@/components/academy-diagram'

export const revalidate=3600
export const metadata:Metadata={
  title:{absolute:'Dyasse Shop | Crochet, Knitting & The Craft Atelier'},
  description:'Explore original crochet and knitting PDF patterns and learn new stitches in six free Academy lessons. Discover carefully curated designs and maker guides.',
  alternates:{canonical:'/'},
}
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
const curatedCollections=[
 {slug:'crochet-bags',name:'The Bag Atelier',note:'Sculptural shapes & daily essentials',number:'01'},
 {slug:'baby-shoes',name:'Little Heirlooms',note:'Baby booties & handmade details',number:'02'},
 {slug:'amigurumi',name:'Miniature Stories',note:'Soft figures & cheerful keepsakes',number:'03'},
 {slug:'knitting-patterns',name:'The Knit Edit',note:'Scarves, hats & considered layers',number:'04'},
]
const journal=[
 {href:'/guides/crochet-hook-size-chart',kicker:'THE MAKER REFERENCE',title:'A considered guide to crochet hooks',desc:'Metric sizes, material choices and how to think about gauge.',minutes:'8 min'},
 {href:'/guides/yarn-weight-and-yardage-guide',kicker:'YARN & MATERIAL',title:'Choosing yarn with intention',desc:'A practical look at weight, fibre, drape and yardage.',minutes:'8 min'},
 {href:'/guides/amigurumi-for-beginners',kicker:'THE STITCH JOURNAL',title:'The little world of amigurumi',desc:'Foundations of shaping, stuffing and secure assembly.',minutes:'8 min'},
]
export default async function Home(){
 const published=await getPublishedProductCards()
 const seasonalBundle=published.find(p=>p.slug===CHRISTMAS_ORNAMENT_BUNDLE_SLUG)
 const curated=featuredSlugs.flatMap(slug=>{const p=published.find(p=>p.slug===slug);return p?[p]:[]})
 const featured=[...curated,...published.filter(p=>!featuredSlugs.includes(p.slug))].slice(0,8)
 const hero=featured[0]||published[0]
 const detail=featured.find(p=>p.id!==hero?.id)||published.find(p=>p.id!==hero?.id)
 const collectionCards=curatedCollections.map(cat=>{
  const product=published.find(p=>primaryCollection(p)===cat.slug)
  return {...cat,image:product?.image_url||hero?.image_url||null}
 })
 return <div className="overflow-x-clip bg-[#FAF8F5] text-[#1A1715]">
  <section aria-labelledby="atelier-hero-title" className="border-b border-[#E2DCD2] bg-[#FAF8F5]">
   <div className="mx-auto grid max-w-[1536px] lg:min-h-[675px] lg:grid-cols-[.98fr_1.02fr]">
    <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-14 xl:px-20 xl:py-24">
      <p className="atelier-overline atelier-eyebrow-line">DYASSE · THE PATTERN ATELIER</p>
      <h1 id="atelier-hero-title" className="mt-9 max-w-2xl font-serif text-[clamp(4.1rem,6.3vw,7.7rem)] font-medium leading-[.88] tracking-[-.052em]">
        The art<br/>of <em className="font-normal italic text-[#866534]">making.</em><br/>Beautifully<br/>considered.
      </h1>
      <p className="mt-10 max-w-md text-[14px] leading-[2] text-[#4A4540] sm:text-[15px]">
        A curated world of digital crochet and knitting patterns, thoughtful maker resources and timeless skills. Discover your next project and the joy of learning by hand.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
       <Link href="/patterns" className="dyasse-button-primary">Explore PDF Patterns <ArrowUpRight size={17} strokeWidth={1.5}/></Link>
       <Link href="/academy" className="dyasse-button-secondary">Start Free Academy <ArrowRight size={17} strokeWidth={1.5}/></Link>
      </div>
      <div className="mt-14 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#E2DCD2] pt-6 text-[11px] font-medium tracking-[.03em] text-[#655D54]"><span>Original craft designs</span><span aria-hidden="true" className="text-[#B08D57]">✧</span><span>Instant digital PDFs</span><span aria-hidden="true" className="text-[#B08D57]">✧</span><span>Free first lessons</span></div>
    </div>
    <div className="relative min-h-[460px] overflow-hidden bg-[#E5D9C9] lg:min-h-[675px]">
      <div className="absolute inset-0 grid grid-cols-[1.15fr_.85fr] grid-rows-2 gap-[6px] p-[6px] sm:gap-2 sm:p-2">
       <div className="group relative row-span-2 overflow-hidden bg-[#D8C5B4]">
        {hero?.image_url?<Image src={hero.image_url} alt={productCoverAlt(hero)} fill priority sizes="(min-width:1024px) 34vw, 58vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"/>:null}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A1715]/75 via-[#1A1715]/10 to-transparent px-5 pb-7 pt-32 text-white sm:px-8">
         <p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#EDD8B1]">ATELIER SIGNATURE · DIGITAL PATTERN</p>
         <p className="mt-1 max-w-xs font-serif text-[30px] leading-tight">Made to be made.</p>
        </div>
       </div>
       <div className="relative overflow-hidden bg-[#CCB7A5]">{detail?.image_url?<Image src={detail.image_url} alt={productCoverAlt(detail)} fill sizes="(min-width:1024px) 16vw, 38vw" className="object-cover"/>:null}</div>
       <Link href="/academy" className="group flex flex-col justify-between overflow-hidden bg-[#1A1715] px-5 py-6 text-[#E6CFA8] transition-colors hover:bg-[#393028] sm:px-7 sm:py-8">
        <BookOpen size={24} strokeWidth={1.1}/>
        <div><p className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#D7B67E]">THE FREE ACADEMY</p><p className="mt-2 font-serif text-[clamp(1.7rem,2.7vw,3rem)] leading-[1.01] text-[#FFF5E6]">A new<br/>skill awaits.</p><span className="mt-4 inline-flex items-center gap-2 border-b border-[#B08D57] pb-1 text-[11px] font-semibold">Explore the lessons <ArrowUpRight size={13}/></span></div>
       </Link>
      </div>
    </div>
   </div>
  </section>
  {seasonalBundle ? <section aria-labelledby="seasonal-ornament-title" className="border-b border-[#E2DCD2] bg-[#F1EDE6]">
   <div className="mx-auto grid max-w-[1340px] gap-8 px-6 py-12 sm:px-8 md:grid-cols-2 md:items-center">
    <div className="relative aspect-[4/3] overflow-hidden border border-[#E2DCD2] bg-white">
      <Image src={seasonalBundle.image_url} alt={productCoverAlt(seasonalBundle)} fill sizes="(min-width:768px) 50vw,100vw" className="object-contain"/>
    </div>
    <div><p className="atelier-overline">SEASONAL PDF COLLECTION</p><h2 id="seasonal-ornament-title" className="mt-3 font-serif text-[clamp(2.2rem,4vw,3.5rem)] leading-tight">15 Christmas crochet ornament patterns</h2>
     <p className="mt-4 text-sm leading-8 text-[#61594F]">One 17-page PDF with 15 festive designs in English US crochet terms. Design preview only; no finished ornaments are shipped.</p>
     <div className="mt-6 flex flex-wrap gap-3"><Link href={'/product/'+encodeURIComponent(seasonalBundle.slug)} className="dyasse-button-primary">View the ornament PDF bundle <ArrowUpRight size={16}/></Link><Link href="/collections/christmas-crochet" className="dyasse-button-secondary">Christmas crochet patterns <ArrowRight size={16}/></Link></div>
    </div>
   </div>
  </section> : null}
  <section className="bg-white">
   <div className="mx-auto grid max-w-[1340px] gap-6 px-6 py-7 sm:grid-cols-3 sm:px-8 lg:py-9">
    {[{n:'01',heading:'Original digital patterns',detail:'Designs and project instructions you can review before purchasing.'},{n:'02',heading:'Instant PDF delivery',detail:'Digital downloads after a confirmed checkout.'},{n:'03',heading:'A place to learn',detail:'Six beginner lessons open to every maker, no sign-in needed.'}].map(x=><div key={x.n} className="flex gap-4 sm:border-r sm:border-[#E2DCD2] sm:last:border-r-0"><span className="font-serif text-[23px] italic text-[#B08D57]">{x.n}</span><div><strong className="block text-[12px] font-semibold text-[#1A1715]">{x.heading}</strong><p className="mt-1 text-[11px] leading-6 text-[#6B6259]">{x.detail}</p></div></div>)}
   </div>
  </section>
  <section className="mx-auto max-w-[1340px] px-6 py-20 sm:px-8 lg:py-28" aria-labelledby="collections-title">
   <div className="mb-11 flex flex-wrap items-end justify-between gap-5"><div><p className="atelier-overline">THE BOUTIQUE WING</p><h2 id="collections-title" className="mt-3 font-serif text-[clamp(3rem,4.5vw,5.2rem)] font-medium leading-[1.03] tracking-[-.05em]">Atelier <em className="font-normal text-[#866534]">collections.</em></h2></div><Link href="/patterns" className="inline-flex items-center gap-2 border-b border-[#B08D57] pb-1 text-xs font-semibold">All {published.length} published designs <ArrowUpRight size={16}/></Link></div>
   <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{collectionCards.map(cat=><Link href={'/collections/'+cat.slug} key={cat.slug} className="group block border border-[#E2DCD2] bg-white transition-shadow hover:shadow-[0_18px_34px_rgba(26,23,21,.08)]">
     <div className="relative aspect-[4/5] overflow-hidden bg-[#E7DED4]">{cat.image?<Image src={cat.image} alt={cat.name+' — real published pattern example'} fill sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.045]" loading="lazy"/>:null}<span className="absolute left-4 top-4 bg-[#FAF8F5]/95 px-3 py-1.5 text-[10px] font-semibold tracking-[.12em] text-[#866534]">{cat.number}</span></div>
     <div className="flex items-start justify-between gap-3 px-5 py-5"><div><h3 className="font-serif text-[29px] font-medium leading-[1]">{cat.name}</h3><p className="mt-2 text-[11px] leading-5 text-[#655C53]">{cat.note}</p></div><ArrowUpRight size={16} className="mt-1 shrink-0 text-[#866534]"/></div>
   </Link>)}</div>
  </section>
  <section className="border-y border-[#E2DCD2] bg-[#F1EDE6]">
    <div className="mx-auto grid max-w-[1340px] gap-10 px-6 py-20 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-14 lg:py-24">
      <div><p className="atelier-overline">THE SIGNATURE EDIT</p><h2 className="mt-4 font-serif text-[clamp(3rem,4.4vw,4.9rem)] font-medium leading-[1.03] tracking-[-.05em]">Pieces with<br/><em className="font-normal text-[#866534]">personality.</em></h2><p className="mt-6 max-w-sm text-[13px] leading-8 text-[#655C53]">A rotating selection of published crochet, knitting and decorative beaded pattern PDFs, chosen from the Dyasse Shop catalog. Explore the real project details before you buy.</p><Link href="/patterns" className="mt-8 inline-flex items-center gap-2 border-b border-[#866534] pb-2 text-xs font-semibold text-[#1A1715]">Browse every design <ArrowUpRight size={16}/></Link></div>
      <div>{featured.length>0?<div className="grid gap-4 sm:grid-cols-2">{featured.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div>:<p className="text-sm text-[#6B6259]">Catalog temporarily unavailable. Please check again later.</p>}</div>
    </div>
  </section>
  <section aria-labelledby="academy-home-title" className="bg-[#1A1715] text-[#FAF8F5]">
   <div className="mx-auto grid max-w-[1340px] gap-12 px-6 py-20 sm:px-8 lg:grid-cols-[1fr_1fr] lg:items-center lg:py-28">
    <div><p className="text-[11px] font-semibold uppercase tracking-[.24em] text-[#D1AF77]">THE DYASSE ACADEMY · SECOND WING</p>
     <h2 id="academy-home-title" className="mt-6 font-serif text-[clamp(3.5rem,5vw,6.2rem)] font-medium leading-[.99] tracking-[-.05em]">A craft<br/>you can <em className="font-normal italic text-[#E6CFA8]">grow into.</em></h2>
     <p className="mt-7 max-w-lg text-sm leading-9 text-[#D9D0C4]">Two guided programmes. 24 thoughtfully structured lessons in crochet and knitting, from your first chain or cast-on to more advanced techniques. The first six lessons are free to everyone. Later lessons are free with an email-confirmed membership.</p>
     <div className="mt-8 flex flex-wrap gap-3"><Link href="/academy" className="inline-flex min-h-[52px] items-center justify-center gap-2 bg-[#E6CFA8] px-6 text-[13px] font-semibold text-[#1A1715] transition hover:bg-[#F4E4C7]">Start Free Academy <ArrowUpRight size={16}/></Link><Link href="/academy/join?track=crochet" className="inline-flex min-h-[52px] items-center gap-2 border border-[#B08D57] px-6 text-xs font-semibold text-[#E6CFA8]">Join the learning community</Link></div>
     <div className="mt-12 grid max-w-md grid-cols-3 gap-5 border-t border-[#584D3D] pt-7"><div><strong className="block font-serif text-4xl">02</strong><span className="text-[10px] uppercase tracking-[.13em] text-[#CDBFA8]">Craft tracks</span></div><div><strong className="block font-serif text-4xl">24</strong><span className="text-[10px] uppercase tracking-[.13em] text-[#CDBFA8]">Lessons</span></div><div><strong className="block font-serif text-4xl">06</strong><span className="text-[10px] uppercase tracking-[.13em] text-[#CDBFA8]">Open lessons</span></div></div>
    </div>
    <div className="grid gap-4 sm:grid-cols-2">
      <Link href="/academy/crochet" className="group overflow-hidden border border-[#6F5C43] bg-[#FAF8F5] text-[#1A1715]"><AcademyDiagram kind="chain" colour="#866534"/><div className="flex items-center justify-between border-t border-[#E2DCD2] p-6"><div><span className="atelier-overline">COURSE I</span><h3 className="mt-2 font-serif text-3xl">Crochet studio</h3><p className="mt-2 text-xs text-[#655C53]">12 guided lessons</p></div><MoveUpRight size={20} className="text-[#866534]"/></div></Link>
      <Link href="/academy/knitting" className="group overflow-hidden border border-[#6F5C43] bg-[#FAF8F5] text-[#1A1715]"><AcademyDiagram kind="knit" colour="#866534"/><div className="flex items-center justify-between border-t border-[#E2DCD2] p-6"><div><span className="atelier-overline">COURSE II</span><h3 className="mt-2 font-serif text-3xl">Knitting studio</h3><p className="mt-2 text-xs text-[#655C53]">12 guided lessons</p></div><MoveUpRight size={20} className="text-[#866534]"/></div></Link>
    </div>
   </div>
  </section>
  <section aria-labelledby="journal-home-title" className="mx-auto max-w-[1340px] px-6 py-20 sm:px-8 lg:py-28">
   <div className="mb-10 flex items-end justify-between gap-5"><div><p className="atelier-overline">THE EDITORIAL JOURNAL</p><h2 id="journal-home-title" className="mt-3 font-serif text-[clamp(3rem,4.6vw,5.2rem)] font-medium tracking-[-.045em]">Notes from<br/><em className="font-normal text-[#866534]">the atelier.</em></h2></div><Link href="/guides" className="hidden items-center gap-2 border-b border-[#866534] pb-2 text-xs font-semibold sm:inline-flex">All pattern guides <ArrowUpRight size={16}/></Link></div>
   <div className="grid gap-4 md:grid-cols-3">{journal.map((post,i)=><Link key={post.href} href={post.href} className="group flex min-h-[270px] flex-col border border-[#E2DCD2] bg-white p-7 transition-colors hover:bg-[#F1EDE6]">
     <div className="flex items-start justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.15em] text-[#866534]">{post.kicker}</span><span className="font-serif text-3xl italic text-[#B08D57]">0{i+1}</span></div>
     <h3 className="mt-9 font-serif text-[clamp(2rem,2.4vw,2.65rem)] font-medium leading-tight">{post.title}</h3><p className="mt-4 text-xs leading-7 text-[#61594F]">{post.desc}</p>
     <div className="mt-auto flex items-center justify-between border-t border-[#E2DCD2] pt-5 text-[11px] font-medium text-[#866534]"><span>Approx. {post.minutes} read</span><ArrowUpRight size={17}/></div>
   </Link>)}</div>
   <Link href="/guides" className="mt-6 inline-flex items-center gap-2 border-b border-[#866534] pb-2 text-xs font-semibold sm:hidden">All pattern guides <ArrowUpRight size={16}/></Link>
  </section>
  <section className="border-t border-[#E2DCD2] bg-white"><div className="mx-auto grid max-w-[1340px] gap-7 px-6 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
   {[{heading:'Digital PDF patterns',text:'Downloadable instructions, not a shipped object.'},{heading:'Clear project details',text:'Read product-specific materials and techniques.'},{heading:'Free maker education',text:'Six foundation lessons open without a card.'},{heading:'Dedicated support',text:'A real contact route for download and pattern questions.'}].map(x=><div key={x.heading} className="border-l border-[#B08D57] pl-5"><Check size={16} strokeWidth={1.5} className="mb-4 text-[#866534]"/><h3 className="text-[12px] font-semibold">{x.heading}</h3><p className="mt-2 text-[11px] leading-6 text-[#655C53]">{x.text}</p></div>)}
  </div></section>
  <section className="bg-[#F1EDE6] px-6 py-16 text-center sm:px-8"><Scissors size={24} className="mx-auto text-[#866534]" strokeWidth={1.3}/><h2 className="mx-auto mt-4 max-w-3xl font-serif text-[clamp(2.7rem,4vw,4.6rem)] font-medium leading-tight">A lifetime of making<br/>starts with one stitch.</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-8 text-[#61594F]">Learn the foundations for free or find your next creative project from our pattern boutique.</p><div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/academy" className="dyasse-button-primary">Explore the Academy <BookOpen size={16}/></Link><Link href="/patterns" className="dyasse-button-secondary">Shop PDF Patterns <ArrowRight size={16}/></Link></div></section>
 </div>
}
