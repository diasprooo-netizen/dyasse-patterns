import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowUpRight, BookOpen, Heart, Leaf, PenLine, Scissors } from 'lucide-react'
export const metadata: Metadata={title:{absolute:'About Dyasse Shop'},description:'Dyasse shop creates a thoughtful home for crochet and knitting PDF patterns.',alternates:{canonical:'/about'},openGraph:{type:'website',title:'About Dyasse Shop',description:'How our digital pattern catalog and educational guides are reviewed, made available and supported.',url:'/about'}}
export default function About(){
 return <div className="bg-[#FFFDFD] text-[#203759]">
  <section className="overflow-hidden bg-[linear-gradient(120deg,#FDE8DB,#F4D6E1_65%,#E7E1F9)] px-5 py-20 sm:px-8 lg:py-28">
    <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-[1.15fr_.85fr]">
      <div><p className="dyasse-eyebrow">A LITTLE ABOUT DYASSE</p>
        <h1 className="mt-6 font-serif text-[clamp(3.6rem,6vw,6.4rem)] leading-[.99] tracking-[-.06em]">Good things are<br/><em className="font-normal text-[#D94D65]">made by hand.</em></h1>
        <p className="mt-8 max-w-xl text-[17px] leading-9 text-[#6d5c50]">We love the details that turn a ball of yarn into something meaningful. Dyasse brings together crochet and knitting PDF patterns for makers who enjoy the process just as much as the result.</p>
        <Link href="/#collections" className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#1D3657] px-6 text-sm font-semibold text-white">Explore our collections <ArrowUpRight size={17}/></Link>
      </div>
      <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-md rounded-[50px] bg-[#dec8b4] p-9">
        <div className="absolute -right-12 top-10 h-56 w-56 rounded-full border border-white/60"/>
        <div className="flex h-full flex-col justify-between rounded-[32px] border border-[#d9c6b1] bg-[#fffaf2] p-10 shadow-[0_24px_65px_rgba(67,43,28,.12)]">
          <span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#aa7959]">A note from the studio</span>
          <div className="grid place-items-center"><Scissors size={94} strokeWidth={.75} className="text-[#9d755b]"/></div>
          <p className="font-serif text-[27px] italic leading-tight text-[#6e4e3d]">The making is part of the magic.</p>
        </div>
      </div>
    </div>
  </section>
  <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
    <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
      <div><p className="dyasse-eyebrow">OUR APPROACH</p><h2 className="mt-4 font-serif text-5xl leading-tight tracking-[-.05em]">Thoughtful <em className="font-normal text-[#ad7456]">by design.</em></h2>
      <p className="mt-5 text-[15px] leading-8 text-[#726255]">We want product pages that let you make an informed choice. Work through the instructions at your own pace, with clear expectations about what you will receive.</p></div>
      <div className="grid gap-5 sm:grid-cols-2">
      {[{I:PenLine,t:'Details that matter',d:'Materials, skill level and project information belong at the centre of a good pattern listing.'},
        {I:BookOpen,t:'PDFs, not products',d:'A digital pattern is a set of instructions. The handmade item itself is not included.'},
        {I:Leaf,t:'Care before launch',d:'Patterns remain unpublished while they are being checked and prepared for release.'},
        {I:Heart,t:'Here for makers',d:'If a pattern is unclear, buyer feedback and thoughtful support are part of making things better.'}
      ].map(({I,t,d})=><div key={t} className="rounded-[24px] border border-[#eadfd3] bg-white p-7">
       <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f2e8df] text-[#aa7454]"><I size={23} strokeWidth={1.5}/></span>
       <h3 className="mt-5 font-serif text-[23px]">{t}</h3><p className="mt-3 text-sm leading-7 text-[#736357]">{d}</p></div>)}
      </div>
    </div>
  </section>
  <section aria-labelledby="how-to-choose-dyasse" className="border-t border-[#E8DAD7] bg-[#F5FAFD] px-5 py-16 sm:px-8 lg:py-20">
    <div className="mx-auto max-w-7xl">
      <p className="dyasse-eyebrow">HOW WE PRESENT OUR WORK</p>
      <h2 id="how-to-choose-dyasse" className="mt-4 max-w-3xl font-serif text-[clamp(2rem,4vw,3.5rem)] leading-tight text-[#203759]">A pattern listing should help you make an informed choice.</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <article className="border border-[#D9E7EE] bg-white p-7">
          <h3 className="font-serif text-2xl text-[#203759]">Before a listing goes live</h3>
          <p className="mt-4 text-sm leading-7 text-[#526B7A]">The storefront checks that a product has approved listing details and is marked for release. Its images, PDF information and checkout options should be visible before you pay. Release approval is a catalog check, not confirmation of a complete physical test for the exact PDF edition.</p>
        </article>
        <article className="border border-[#D9E7EE] bg-white p-7">
          <h3 className="font-serif text-2xl text-[#203759]">Design previews and actual samples</h3>
          <p className="mt-4 text-sm leading-7 text-[#526B7A]">Our catalog may use AI-generated or edited design previews, and AI tools may assist with developing or revising pattern instructions. An illustration is not evidence of a physical result. We distinguish physical sample evidence only when it is documented. Finished sizes vary with yarn, tension and gauge. Our <Link href="/guides" className="font-semibold text-[#866534] underline underline-offset-4">free guides</Link> help you make those choices before starting.</p>
        </article>
        <article className="border border-[#D9E7EE] bg-white p-7">
          <h3 className="font-serif text-2xl text-[#203759]">Questions and corrections</h3>
          <p className="mt-4 text-sm leading-7 text-[#526B7A]">If a stitch count, diagram or assembly instruction is unclear, please <Link href="/contact" className="font-semibold text-[#866534] underline underline-offset-4">contact Dyasse</Link> with the pattern name and exact page, row or round. This makes the problem specific enough to review and, where needed, correct.</p>
        </article>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        <section className="border border-[#D9E7EE] bg-white p-6"><h3 className="font-serif text-2xl">Who runs this shop?</h3><p className="mt-3 text-sm leading-7 text-[#526B7A]">Dyasse Shop is the seller and support contact for these digital crochet and knitting patterns. We do not publish an unverified designer biography or pretend that every sample has been physically tested.</p></section>
        <section className="border border-[#D9E7EE] bg-white p-6"><h3 className="font-serif text-2xl">How a listing is reviewed</h3><p className="mt-3 text-sm leading-7 text-[#526B7A]">A product only reaches the public catalog after its listing and release status are approved. The page should clearly distinguish the actual digital instructions, design previews, supplied materials information and available checkout. Approval of a listing is not a substitute for complete stitch-by-stitch test results.</p></section>
        <section className="border border-[#D9E7EE] bg-white p-6"><h3 className="font-serif text-2xl">Why feedback matters</h3><p className="mt-3 text-sm leading-7 text-[#526B7A]">If a customer reports a miscount, mismatch or unclear assembly step, they can send the page and row number through our <Link href="/contact" className="underline text-[#866534]">support page</Link>. Specific reports can be checked against the PDF and corrected when needed.</p></section>
      </div>
      <section className="mt-10 rounded-2xl border border-[#D9E7EE] bg-white p-7"><h3 className="font-serif text-2xl">Editorial accountability</h3><p className="mt-3 text-sm leading-7 text-[#526B7A]">Our learning guides explain general stitches, yarn, gauge and safety; every product-specific dimension or technique must come from the actual PDF. Catalog release review checks listing status, copy, links and downloads, but physical maker test evidence must be specifically documented for the exact PDF edition before it is described as tested. If a guide is updated, we show its revision date. Questions and corrections can be submitted by email through the public <Link className="font-semibold underline" href="/contact">contact page</Link>.</p><p className="mt-3 text-xs leading-6 text-[#6B7681]">Founder or editorial lead biography: not publicly verified yet. We will publish a named biography only when confirmed by the shop owner.</p></section>
      <p className="mt-8 text-sm leading-7 text-[#536C7E]">Reviews on product pages are limited to eligible orders through our own purchase-verification process. Older marketplace reviews are not presented as a rating for Dyasse Shop.</p>
    </div>
  </section>
 </div>
}
