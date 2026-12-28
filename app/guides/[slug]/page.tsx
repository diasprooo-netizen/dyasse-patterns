import { EditorialDisclosure } from '@/components/editorial-disclosure'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowRight, BookOpen, CheckCircle2, Scissors } from 'lucide-react'
import { getPublishedProductCards } from '@/lib/products'
import { purchasePause } from '@/lib/purchase-pause'
import { AdSenseReadyPlacement } from '@/components/adsense-ready-placement'
import { extraGuides,extraGuideSlugs,proGuideModifiedDate } from '@/lib/pro-craft-guides'
import { productCoverAlt } from '@/lib/image-seo'
import { safeJsonLd,SITE_URL } from '@/lib/seo'

// Promoted preview cards are editorial selections, not publication controls.
// These three designs have a source/image discrepancy or an unresolved count review.
const heldGuidePreviews: Record<string, ReadonlySet<string>> = Object.fromEntries(
 ['yarn-weight-and-yardage-guide','how-to-gauge-swatch-crochet-knitting','crochet-care-washing-blocking-guide'].map(slug=>[slug,new Set([
  'crochet-baby-booties-pattern-pdf-mary-jane-t-bar-shoe-tutorial-digital-download',
  'cable-knit-scarf-pattern-pdf-easy-textured-winter-scarf',
 ])])
)
heldGuidePreviews['beaded-crochet-bag-basics']=new Set(['beaded-flap-bag-pattern-pdf-structured-black-purse-tutorial'])
const guideMetaTitles:Record<string,string>={
 'crochet-hook-size-chart':'Crochet Hook Sizes: Metric, US & UK | Dyasse',
 'us-vs-uk-crochet-terms':'US vs UK Crochet Terms Chart | Dyasse',
 'yarn-weight-and-yardage-guide':'Yarn Weight 0–8 & Yardage Guide | Dyasse',
 'amigurumi-for-beginners':'Amigurumi for Beginners: Shaping | Dyasse',
 'how-to-gauge-swatch-crochet-knitting':'Crochet & Knitting Gauge Swatches | Dyasse',
 'beaded-crochet-bag-basics':'Beaded Bag Crochet vs RAW: Basics | Dyasse',
 'crochet-care-washing-blocking-guide':'Crochet Care: Washing & Blocking | Dyasse',
}
export const revalidate=3600
type Props={params:Promise<{slug:string}>}
export function generateStaticParams(){return extraGuideSlugs.map(slug=>({slug}))}
export async function generateMetadata({ params: routeParams }:Props):Promise<Metadata>{
  const params = await routeParams

 const g=extraGuides[params.slug]
 if(!g)return {robots:{index:false,follow:false}}
 return {title:{absolute:guideMetaTitles[g.slug] || g.title},description:g.description,alternates:{canonical:'/guides/'+g.slug},
  openGraph:{type:'article',title:g.title,description:g.description,url:'/guides/'+g.slug},
  robots:{index:true,follow:true}}
}
export default async function ProCraftGuide({ params: routeParams }:Props){
  const params = await routeParams

 const g=extraGuides[params.slug]
 if(!g)notFound()
 const cards=await getPublishedProductCards()
 const related=g.productSlugs.filter(slug=>!heldGuidePreviews[g.slug]?.has(slug)).flatMap(slug=>{const p=cards.find(p=>p.slug===slug);return p&&!purchasePause(p)?[p]:[]})
 const url=SITE_URL+'/guides/'+g.slug
 const modifiedDate=proGuideModifiedDate(g.slug)
 const graph={'@context':'https://schema.org','@graph':[
  {'@type':'Article','@id':url+'#article',headline:g.title,description:g.description,url,inLanguage:'en',mainEntityOfPage:url,
   datePublished:'2026-12-05',dateModified:modifiedDate,
   image:related.map(p=>p.image_url).filter(Boolean),
   author:{'@type':'Organization','@id':SITE_URL+'/#organization',name:'Dyasse Shop'},
   publisher:{'@id':SITE_URL+'/#organization'}},
  {'@type':'BreadcrumbList','@id':url+'#breadcrumb',itemListElement:[
    {'@type':'ListItem',position:1,name:'Home',item:SITE_URL+'/'},
    {'@type':'ListItem',position:2,name:'Craft guides',item:SITE_URL+'/guides'},
    {'@type':'ListItem',position:3,name:g.title,item:url},
   ]},
 ]}
 return <article className="min-h-screen bg-[#FAF8F5] text-[#2E3832]">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(graph)}}/>
  <header className="border-b border-[#E8DDD1] bg-[#F1E9DF] px-5 py-8 sm:px-8 lg:py-10"><div className="mx-auto max-w-5xl">
   <nav aria-label="Breadcrumb" className="flex flex-wrap gap-3 text-xs font-semibold text-[#876879]"><Link href="/">Home</Link><span>/</span><Link href="/guides">Craft guides</Link><span>/</span><span>{g.eyebrow}</span></nav>
   <p className="mt-5 text-xs font-bold uppercase tracking-[.2em] text-[#825367]">{g.eyebrow} · MAKER FIELD GUIDE</p>
   <h1 className="mt-3 font-serif text-[clamp(2.1rem,4.2vw,3.8rem)] leading-[1.12] tracking-[-.05em]">{g.title}</h1>
   <p className="mt-4 max-w-3xl text-[16px] leading-7 text-[#645F57]">{g.lead}</p>
   <p className="mt-5 text-xs text-[#8A7B71]">Published: 5 December 2026 · Revised: <time dateTime={modifiedDate}>{new Intl.DateTimeFormat('en-GB',{dateStyle:'long',timeZone:'UTC'}).format(new Date(modifiedDate))}</time> · Editorial: <Link href="/about" className="underline underline-offset-2">Dyasse Shop</Link></p>
   <nav aria-label="Guide quick links" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-[#725265]"><a href="#guide-section-1" className="underline underline-offset-4">Start reading</a><a href="#guide-reference-table" className="underline underline-offset-4">Practical reference table</a></nav>
  </div></header>
  <div className="mx-auto grid max-w-7xl gap-10 px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
   <div className="min-w-0">
    <div className="mb-7 flex items-start gap-3 rounded-[20px] border border-[#E3D8CA] bg-white p-4 sm:p-5"><BookOpen className="mt-1 shrink-0 text-[#866175]" size={22}/><p className="text-sm leading-7 text-[#6A5D58]">This independent educational guide explains general techniques. Always check a purchased pattern’s actual instructions, yarn, sizes and construction details. Catalog design previews may be AI-generated or edited and do not document a physical test or guaranteed result.</p></div>
    {g.sections.map((section,i)=><section key={section.heading} id={'guide-section-'+(i+1)} className="mb-10 scroll-mt-28">
      <p className="text-xs font-bold tracking-[.15em] text-[#9B7881]">SECTION {String(i+1).padStart(2,'0')}</p>
      <h2 className="mt-3 font-serif text-[clamp(1.8rem,3vw,2.5rem)] leading-tight">{section.heading}</h2>
      {section.paragraphs.map((p,j)=><p key={j} className="mt-5 text-[15px] leading-9 text-[#635F5B]">{p}</p>)}
     </section>)}
    <section id="guide-reference-table" className="my-12 scroll-mt-28 rounded-[24px] border border-[#DCD3C8] bg-white p-4 sm:p-8">
     <h2 className="font-serif text-3xl">{g.table.title}</h2>
     <p className="mt-3 text-sm leading-8 text-[#6A655E]">{g.table.intro}</p>
     <div className="mt-6 overflow-x-auto"><table className="w-full table-fixed text-left text-xs sm:text-sm"><thead className="bg-[#F0E5DF]"><tr>{g.table.columns.map(h=><th scope="col" key={h} className="break-words px-2 py-3 text-[#6B5060] sm:px-4 sm:py-4">{h}</th>)}</tr></thead><tbody>{g.table.rows.map((row,i)=><tr key={i} className="border-b border-[#E9DFD7]">{row.map((item,j)=><td key={j} className="break-words px-2 py-3 align-top leading-6 text-[#665F5A] sm:px-4 sm:py-4">{item}</td>)}</tr>)}</tbody></table></div>
    </section>
    <AdSenseReadyPlacement placement="guide-mid"/>
    <section className="my-14"><h2 className="font-serif text-3xl">What to do next</h2><ol className="mt-6 grid gap-3">{g.nextSteps.map((s,i)=><li key={i} className="flex gap-4 rounded-xl border border-[#E5DBD0] bg-white p-5 text-sm leading-8"><span className="font-serif text-lg text-[#9B7783]">{String(i+1).padStart(2,'0')}</span>{s}</li>)}</ol></section>
    {g.sources.length?<section className="my-10 rounded-xl border border-[#E6DED4] bg-[#F4F0EA] p-6"><h2 className="text-sm font-bold text-[#6E5261]">Reference standards &amp; further reading</h2><ul className="mt-3 space-y-2">{g.sources.map(s=><li key={s.href} className="text-sm leading-7 text-[#6A655E]"><a href={s.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">{s.label}</a></li>)}</ul><p className="mt-4 text-xs leading-6 text-[#8A8179]">External informational sources are credited for background; no paid relationship or endorsement is implied.</p></section>:null}
    <EditorialDisclosure/>
    <div className="mt-14 flex flex-wrap gap-3"><Link className="dyasse-button-primary" href="/guides">More free guides <ArrowRight size={17}/></Link><Link className="dyasse-button-secondary !bg-white" href="/academy">Learn in the free Academy <BookOpen size={17}/></Link></div>
   </div>
   <aside className="self-start lg:sticky lg:top-28"><div className="rounded-[24px] border border-[#E1D7CC] bg-white p-6">
    <p className="text-xs font-bold uppercase tracking-[.16em] text-[#8C5F71]">FROM THE DYASSE CATALOG</p>
    <h2 className="mt-3 font-serif text-2xl">Browse related design previews</h2>
    <p className="mt-3 text-xs leading-7 text-[#766D66]">These are design previews from our own published digital pattern listings, not photographs documenting a physical test. Always review the individual supplies and instructions before buying.</p>
    <div className="mt-5 grid gap-6">
     {related.map(p=><Link href={'/product/'+p.slug} key={p.id} className="group block overflow-hidden rounded-xl border border-[#E7DED2]">
       {p.image_url?<div className="relative aspect-[4/3] overflow-hidden bg-[#E7E0D6]"><Image src={p.image_url} width={520} height={390} alt={productCoverAlt(p)} loading="lazy" decoding="async" className="h-full w-full object-contain"/></div>:null}
       <span className="flex items-center justify-between gap-2 px-4 py-4 text-xs font-semibold leading-6 text-[#725265]">{p.title}<ArrowRight size={16} className="shrink-0"/></span>
      </Link>)}
    </div>
    <Link href={g.slug==='beaded-crochet-bag-basics'?'/collections/beaded-bags':g.slug==='amigurumi-for-beginners'?'/collections/amigurumi':g.slug==='how-to-gauge-swatch-crochet-knitting'||g.slug==='yarn-weight-and-yardage-guide'?'/patterns':'/collections/crochet-patterns'} className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#82596A]"><Scissors size={17}/> {g.slug==='beaded-crochet-bag-basics'?'Browse beaded bag patterns':g.slug==='amigurumi-for-beginners'?'Browse amigurumi patterns':g.slug==='how-to-gauge-swatch-crochet-knitting'||g.slug==='yarn-weight-and-yardage-guide'?'Browse all PDF patterns':'Browse crochet patterns'}</Link>
   </div></aside>
  </div>
 </article>
}
