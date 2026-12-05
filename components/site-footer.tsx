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
 return <footer className="border-t border-[#E7DCD0] bg-[#F5F0E8] text-[#27332D]">
  <div className="mx-auto max-w-7xl px-5 pt-14 sm:px-8">
   <div className="grid gap-10 border-b border-[#DCEAF2] pb-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr]">
    <div>
      <BrandMark/>
      <p className="mt-5 max-w-xs text-[13px] leading-7 text-[#586B7A]">Crochet PDF patterns for keychains, bags, baby booties and accessories, with detailed maker guides and two structured free Academy courses.</p>
      <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#526677]"><FileText size={16}/> Digital patterns, not physical items</p>
      <a href="https://www.pinterest.com/TopStor/" target="_blank" rel="noopener noreferrer"
        className="mt-5 flex w-fit items-center gap-2 text-xs font-bold text-[#781D35] underline-offset-4 hover:underline">
        Follow our crochet ideas on Pinterest <ArrowUpRight size={14} aria-hidden="true"/>
      </a>
    </div>
    <div><h2 className="text-xs font-bold uppercase tracking-[.15em] text-[#781D35]">Categories</h2><nav className="mt-5 grid gap-3">{collections.map(x=><Link href={x.href} key={x.href} className="w-fit text-[13px] text-[#314559] hover:text-[#781D35]">{x.label}</Link>)}</nav></div>
    <div><h2 className="text-xs font-bold uppercase tracking-[.15em] text-[#781D35]">Helpful guides</h2><nav className="mt-5 grid gap-3">{guides.map(x=><Link href={x.href} key={x.href} className="w-fit text-[13px] text-[#314559] hover:text-[#781D35]">{x.label}</Link>)}</nav></div>
    <div><h2 className="text-xs font-bold uppercase tracking-[.15em] text-[#781D35]">Dyasse</h2><nav className="mt-5 grid gap-3">{help.map(x=><Link href={x.href} key={x.href} className="w-fit text-[13px] text-[#314559] hover:text-[#781D35]">{x.label}</Link>)}</nav></div>
   </div>
   <div className="flex flex-wrap items-center justify-between gap-4 py-6 text-[11px] text-[#667B8B]">
     <p>© {new Date().getFullYear()} dyasse shop. Patterns for makers.</p>
     <Link href="/faq" className="inline-flex items-center gap-1.5 font-semibold text-[#781D35]">Digital download help <ArrowUpRight size={15}/></Link>
   </div>
  </div>
 </footer>
}
