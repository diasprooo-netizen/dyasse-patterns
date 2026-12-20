import Link from 'next/link'
import { ArrowUpRight, FileText } from 'lucide-react'
import { BrandMark } from '@/components/brand-mark'

const collections=[
 {label:'All released PDF patterns',href:'/patterns'},
 {label:'Crochet',href:'/collections/crochet-patterns'},
 {label:'Crochet accessories',href:'/collections/crochet-accessories'},
 {label:'Baby booties',href:'/collections/baby-shoes'},
 {label:'Bags & purses',href:'/collections/crochet-bags'},
 {label:'Small gifts',href:'/collections/keychains'},
 {label:'Amigurumi PDF patterns',href:'/collections/amigurumi'},
 {label:'Knitting PDF patterns',href:'/collections/knitting-patterns'},
]
const help=[
 {label:'Our story',href:'/about'},
 {label:'FAQ',href:'/faq'},
 {label:'Contact & support',href:'/contact'},
 {label:'Customer support messages',href:'/support'},
 {label:'My orders & downloads',href:'/account/orders'},
 {label:'My profile',href:'/account/profile'},
 {label:'Privacy policy',href:'/privacy'},
 {label:'Terms of Service',href:'/terms'},
 {label:'Refunds & pattern support',href:'/refund-policy'},
]
const guides=[
 {label:'Free Crochet & Knitting Academy',href:'/academy'},
 {label:'Crochet Academy course',href:'/academy/crochet'},
 {label:'Knitting Academy course',href:'/academy/knitting'},
 {label:'All pattern guides',href:'/guides'},
 {label:'Read knitting pattern PDFs',href:'/guides/knitting-patterns-for-beginners'},
 {label:'Read crochet patterns',href:'/guides/crochet-patterns-for-beginners'},
 {label:'Crochet keychain pattern ideas',href:'/guides/crochet-keychain-patterns'},
 {label:'Choose yarn for crochet bags',href:'/guides/choosing-yarn-for-crochet-bags'},
 {label:'Crochet baby shoe sizing',href:'/guides/crochet-baby-shoes-sizing'},
 {label:'Crochet hook size chart',href:'/guides/crochet-hook-size-chart'},
 {label:'US vs UK stitch terms',href:'/guides/us-vs-uk-crochet-terms'},
 {label:'Yarn weights & yardage',href:'/guides/yarn-weight-and-yardage-guide'},
 {label:'Amigurumi foundations',href:'/guides/amigurumi-for-beginners'},
 {label:'Crochet & knitting gauge',href:'/guides/how-to-gauge-swatch-crochet-knitting'},
 {label:'Beaded bag technique guide',href:'/guides/beaded-crochet-bag-basics'},
 {label:'Washing & blocking crochet',href:'/guides/crochet-care-washing-blocking-guide'},
]
export function SiteFooter(){
 return <footer className="border-t border-[#E2DCD2] bg-[#F1EDE6] text-[#1A1715]">
  <div className="mx-auto max-w-[1340px] px-6 pt-16 sm:px-8 lg:pt-20">
    <div className="mb-14 grid gap-8 border-b border-[#D0C7B9] pb-14 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
      <div><p className="text-[10px] font-semibold uppercase tracking-[.24em] text-[#866534]">THE DYASSE PATTERN ATELIER</p><h2 className="mt-4 max-w-xl font-serif text-[clamp(2.7rem,4.5vw,5rem)] font-medium leading-[.98] tracking-[-.04em]">Create something<br/><em className="font-normal text-[#866534]">worth keeping.</em></h2></div>
      <div><p className="max-w-md text-sm leading-8 text-[#62594F]">Digital patterns for patient hands and curious minds. Explore the boutique, learn your next skill, or ask our team for pattern support.</p><Link href="/academy" className="mt-6 inline-flex min-h-[48px] items-center gap-3 border-b border-[#866534] pb-1 text-xs font-semibold text-[#1A1715]">The free Dyasse Academy <ArrowUpRight size={16}/></Link></div>
    </div>
    <div className="grid gap-10 border-b border-[#D0C7B9] pb-16 sm:grid-cols-2 lg:grid-cols-[1.2fr_.9fr_1.1fr_.9fr]">
     <div><BrandMark/><p className="mt-6 max-w-xs text-[12px] leading-8 text-[#61594F]">An independent digital pattern shop with digital pattern instructions, practical maker guides and free crochet and knitting education.</p><p className="mt-5 inline-flex items-start gap-2 text-[11px] leading-6 text-[#62594F]"><FileText size={15} className="mt-1 shrink-0 text-[#866534]"/> Digital PDF patterns. No physical products shipped.</p>
       <div className="mt-6 text-xs leading-7 text-[#4A4540]"><p className="font-semibold">Email support:</p><p><span>dyasse</span><span>@gmail.com</span></p></div>
       <a href="https://www.pinterest.com/TopStor/" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 border-b border-[#866534] pb-1 text-xs font-semibold text-[#866534]">Explore our Pinterest inspiration <ArrowUpRight size={14}/></a>
     </div>
     <div><h3 className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#866534]">Shop the boutique</h3><nav aria-label="Shop categories" className="mt-6 grid gap-3">{collections.map(x=><Link href={x.href} key={x.href} className="w-fit text-[12px] leading-6 text-[#4A4540] transition hover:text-[#866534]">{x.label}</Link>)}</nav></div>
     <div><h3 className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#866534]">The learning library</h3><nav aria-label="Guides and Academy" className="mt-6 grid gap-3">{guides.map(x=><Link href={x.href} key={x.href} className="w-fit text-[12px] leading-6 text-[#4A4540] transition hover:text-[#866534]">{x.label}</Link>)}</nav></div>
     <div><h3 className="text-[10px] font-semibold uppercase tracking-[.2em] text-[#866534]">Customer care</h3><nav aria-label="Trust and legal" className="mt-6 grid gap-3">{help.map(x=><Link href={x.href} key={x.href} className="w-fit text-[12px] leading-6 text-[#4A4540] transition hover:text-[#866534]">{x.label}</Link>)}</nav><Link href="/academy/join?track=crochet" className="mt-8 inline-flex min-h-[46px] items-center gap-2 border border-[#B08D57] px-4 text-xs font-semibold text-[#866534]">Join the Academy <ArrowUpRight size={15}/></Link></div>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-4 py-7 text-[11px] text-[#766C61]"><p>© {new Date().getFullYear()} Dyasse Shop. The craft atelier.</p><p>Made with intention · Digital patterns & free lessons</p><div className="flex gap-5"><Link href="/privacy" className="underline-offset-4 hover:underline">Privacy</Link><Link href="/terms" className="underline-offset-4 hover:underline">Terms</Link><Link href="/refund-policy" className="underline-offset-4 hover:underline">Refunds</Link></div></div>
  </div>
 </footer>
}
