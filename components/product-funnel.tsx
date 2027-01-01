import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, BookOpen, Check, Download, FileText, Headphones, Share2, ShieldCheck } from 'lucide-react'
import { BuyButtons } from '@/components/buy-buttons'
import { PriceDisplay } from '@/components/price-display'
import { productCoverAlt, productGalleryAlt } from '@/lib/image-seo'
import { productImages } from '@/lib/product-images'
import { ProductCard } from '@/components/product-card'
import { PatternTransparency } from '@/components/pattern-transparency'
import { ProductDescription } from '@/components/product-description'
import { SaleBadge } from '@/components/sale-badge'
import { PatternActions } from '@/components/pattern-actions'
import { CHRISTMAS_ORNAMENT_BUNDLE_SLUG, collectionSeo, productBreadcrumbCollection, productDisplayTitle, productSeoDescription, SITE_URL } from '@/lib/seo'
import { productStudioNote } from '@/lib/product-studio-notes'
import { purchasePause } from '@/lib/purchase-pause'
import type { Product } from '@/types/product'

function DetailList({ title, items }: {title:string;items:string[]}) {
  if(!items.length) return null
  return <section className="border border-[#E2DCD2] bg-white p-7 sm:p-8">
    <h3 className="font-serif text-[27px] tracking-[-.04em] text-[#283A4A]">{title}</h3>
    <ul className="mt-5 space-y-3 text-[14px] leading-7 text-[#627079]">
      {items.map((item,i)=><li key={i} className="flex items-start gap-3"><Check size={16} className="mt-1.5 shrink-0 text-[#769077]" strokeWidth={2}/><span>{item}</span></li>)}
    </ul>
  </section>
}

export function ProductFunnel({product,upsells,crossSells}:{product:Product;upsells:Product[];crossSells:Product[]}) {
  const paused=!!purchasePause(product)
  const gallery=productImages(product)
  const displayTitle = productDisplayTitle(product)
  const studioNote = productStudioNote(product.slug)
  // One-click organic Pinterest sharing: always send traffic to the canonical
  // Dyasse Shop product page, never to the original Etsy listing.
  const pinterestShareUrl='https://www.pinterest.com/pin/create/button/?'+new URLSearchParams({
    url: SITE_URL+'/product/'+encodeURIComponent(product.slug),
    media: product.image_url,
    description: displayTitle+' — digital PDF pattern by Dyasse Shop',
  }).toString()
  const collection=productBreadcrumbCollection(product)
  const isOrnamentBundle=product.slug===CHRISTMAS_ORNAMENT_BUNDLE_SLUG
  const relatedGuide = collection === 'keychains' ? { href:'/guides/crochet-keychain-patterns', label:'Crochet keychain ideas and materials' }
    : collection === 'crochet-bags' ? { href:'/guides/choosing-yarn-for-crochet-bags', label:'Choosing yarn for crochet bags' }
    : collection === 'baby-shoes' ? { href:'/guides/crochet-baby-shoes-sizing', label:'Baby shoe sizing and gauge guide' }
    : null
  const seasonalBundle=product.slug==='christmas-tree-keychain-crochet-pattern-pdf-mini-holiday-tree-ornament-festive-crochet-pattern'
    ? [...upsells,...crossSells].find(p=>p.slug===CHRISTMAS_ORNAMENT_BUNDLE_SLUG)
    : undefined
  const related=[...upsells,...crossSells].filter((p,i,a)=>p.id!==product.id&&p.id!==seasonalBundle?.id&&a.findIndex(q=>q.id===p.id)===i).slice(0,4)

  const details=[
    {icon:FileText,title:'Digital pattern',subtitle:'PDF instructions — not a finished handmade item'},
    {icon:Download,title:'Digital delivery',subtitle:paused?'Previous purchases remain accessible through your original provider or your Dyasse account.':'Get your PDF after confirmed payment; provider receipts may include a download link'},
    {icon:Headphones,title:'Questions about your pattern?',subtitle:'Use your purchase information when contacting support'},
  ]

  return <div className="bg-white text-[#1A1715]">
    <section className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 lg:pb-24 lg:pt-12">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#7E8585]">
        <Link href="/" className="inline-flex items-center gap-1 hover:text-[#866534]"><ArrowLeft size={14}/>Home</Link>
        <span>/</span>
        <Link href={'/collections/'+collection} className="hover:text-[#866534]">{collectionSeo[collection].label}</Link>
        <span>/</span><span className="max-w-[240px] truncate text-[#866534]">{displayTitle}</span>
      </nav>
      <div className="mt-10 grid gap-10 lg:grid-cols-[1.04fr_.96fr] lg:items-start lg:gap-16">
        <div className="min-w-0">
          <a href={product.image_url} target="_blank" rel="noopener noreferrer" className={'relative block overflow-hidden border border-[#E2DCD2] bg-[#EDF6FB] focus-visible:outline-2 focus-visible:outline-offset-2 '+(isOrnamentBundle?'aspect-[4/3]':'aspect-[4/4.5] sm:aspect-[5/4.5]')}>
            <Image src={product.image_url} alt={productCoverAlt(product)} fill priority sizes="(min-width:1024px) 50vw,100vw" className="object-contain"/>
            <span className="absolute left-5 top-5 inline-flex items-center gap-2 border border-[#E2DCD2] bg-[#FFFEFA]/95 px-4 py-2 text-[11px] font-bold uppercase tracking-[.11em] text-[#4E5E60]"><FileText size={15}/> PDF · Design preview</span>
          </a>
          {isOrnamentBundle ? <p className="mt-3 text-sm font-semibold text-[#405969]">One digital PDF · 15 ornament designs. The cover shows selected motifs; all designs are included in the instructions.</p> : null}
          {gallery.length>1?<div className="mt-3">
            <p className="mb-2 text-xs leading-6 text-[#66716F]">Select a preview to inspect the full image in a new tab.</p>
            <div className={'grid gap-3 '+(isOrnamentBundle?'grid-cols-2':'grid-cols-2 sm:grid-cols-4')}>
              {gallery.slice(1).map((image,i)=><a href={image} target="_blank" rel="noopener noreferrer" className={'relative block overflow-hidden border border-[#E2DCD2] bg-[#F1EDE6] focus-visible:outline-2 focus-visible:outline-offset-2 '+(isOrnamentBundle?'aspect-[4/3]':'aspect-square')} key={image}>
                <Image src={image} alt={productGalleryAlt(product, i + 1, image)} fill loading="lazy" decoding="async" sizes={isOrnamentBundle?'(min-width:1024px) 25vw,50vw':'(min-width:640px) 120px,50vw'} className="object-contain"/>
              </a>)}
            </div>
          </div>:null}
          <div className="mt-5 flex items-start gap-3 border-l-2 border-[#BC9B8A] bg-[#EBF6FC] p-5 text-[13px] leading-6 text-[#66716F]">
            <ShieldCheck size={20} className="mt-0.5 shrink-0 text-[#8A8373]" strokeWidth={1.4}/>
            <p>Design previews illustrate the intended look. The finished item, yarn and tools are not included in the PDF download.</p>
          </div>
        </div>
        <div className="lg:sticky lg:top-32">
          <p className="dyasse-eyebrow">{collectionSeo[collection].label} / Digital PDF</p>
          <h1 className="mt-5 font-serif text-[clamp(2.6rem,4.2vw,4.6rem)] leading-[1.08] tracking-[-.055em] text-[#1A1715]">{displayTitle}</h1>
          {product.is_featured&&!paused?<div className="mt-5"><SaleBadge isFeatured={product.is_featured}/></div>:null}
          <p className="mt-6 line-clamp-4 text-[15px] leading-8 text-[#67747D]">{paused?'Design preview only; the current PDF is under review.':productSeoDescription(product)}</p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-[#E2DCD2] py-6">
            <div><span className="block text-[10px] font-bold uppercase tracking-[.15em] text-[#8B8E88]">{paused?'Last listed price':'Pattern price'}</span><div className="mt-2"><PriceDisplay price={product.price} salePrice={product.sale_price} isOnSale={product.is_on_sale} currency={product.currency}/></div></div>
            <span className="text-right text-xs leading-6 text-[#8A8F8B]">Digital instructions<br/>No physical delivery</span>
          </div>
          <PatternTransparency slug={product.slug}/>
          <div className="mt-7"><BuyButtons id={product.id} slug={product.slug} gumroadLink={product.gumroad_link} gumroadCheckoutVerified={product.gumroad_checkout_verified} gumroadIsPublished={product.gumroad_is_published} lemonCheckoutUrl={product.lemon_checkout_url} paypalCheckoutEnabled={product.paypal_checkout_enabled} paypalPriceUsdCents={product.paypal_price_usd_cents} digitalFilePath={product.digital_file_path}/></div>
          <div className="mt-4"><PatternActions id={product.id} title={displayTitle} image={product.image_url} priceCents={product.paypal_price_usd_cents} paypalEnabled={product.paypal_checkout_enabled} paused={paused} variant="detail"/></div>
          <a href={pinterestShareUrl} target="_blank" rel="noopener noreferrer nofollow" aria-label={'Save '+displayTitle+' on Pinterest'}
            className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D6E4ED] bg-white px-4 py-3 text-xs font-bold text-[#5A2733] transition-colors hover:border-[#866534] hover:bg-[#FFF5F7]">
            <Share2 size={16} aria-hidden="true" /> Save this pattern idea on Pinterest <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <div className="mt-7 divide-y divide-[#E8E1D9] border-y border-[#E2DCD2]">
            {details.map(({icon:Icon,title,subtitle})=><div key={title} className="flex items-center gap-4 py-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ECF6FC] text-[#9A7466]"><Icon size={19} strokeWidth={1.4}/></span>
              <span><span className="block text-[13px] font-bold text-[#374A56]">{title}</span><span className="mt-1 block text-xs leading-5 text-[#7A8587]">{subtitle}</span></span>
            </div>)}
          </div>
          {!paused?<p className="mt-6 text-xs leading-6 text-[#78827E]">Digital purchase only. Checkout and digital delivery are handled by the verified payment provider shown at purchase.</p>:null}
        </div>
      </div>
    </section>

    {studioNote && !paused ? <section aria-labelledby="studio-notes-title" className="border-t border-[#E2DCD2] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <p className="dyasse-eyebrow">A CLOSER LOOK AT THIS DESIGN</p>
        <h2 id="studio-notes-title" className="mt-3 font-serif text-[clamp(2rem,3vw,2.8rem)] leading-tight text-[#1A1715]">Making notes for this pattern</h2>
        <p className="mt-5 max-w-4xl text-[15px] leading-8 text-[#536B79]">{studioNote.introduction}</p>
        <div className="mt-9 grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-[#DBE9F0] bg-[#F4FAFD] p-6 sm:p-8">
            <h3 className="font-serif text-2xl text-[#1A1715]">Check before buying</h3>
            <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-[#526B79]">
              {studioNote.checkBeforeBuying.map(item=><li key={item}>{item}</li>)}
            </ul>
          </div>
          <div className="rounded-xl border border-[#DBE9F0] bg-white p-6 sm:p-8">
            <h3 className="font-serif text-2xl text-[#1A1715]">Questions specific to this design</h3>
            <div className="mt-4 divide-y divide-[#E1EBF0]">
              {studioNote.questions.map(q=><details key={q.question} className="py-3">
                <summary className="cursor-pointer text-sm font-bold leading-7 text-[#283A4A]">{q.question}</summary>
                <p className="mt-2 text-sm leading-7 text-[#536B79]">{q.answer}</p>
              </details>)}
            </div>
          </div>
        </div>
        <p className="mt-6 text-xs leading-6 text-[#637784]">Project notes are buying guidance based on this design’s listed features. They are not a substitute for checking the actual PDF instructions, measurements and material requirements.</p>
      </div>
    </section> : null}

    <section className="border-y border-[#E6DED3] bg-[#F0F8FD]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[.35fr_.65fr] lg:gap-16">
          <div><p className="dyasse-eyebrow">THE PROJECT NOTES</p><h2 className="mt-4 max-w-md font-serif text-[clamp(2.5rem,4vw,3.8rem)] leading-[1.1] tracking-[-.05em]">Everything you need<br/><em className="font-normal text-[#866534]">to know.</em></h2></div>
          <div className="border border-[#E2DCD2] bg-white p-7 sm:p-10">
            <h3 className="font-serif text-[28px] text-[#1A1715]">About this pattern</h3>
            {paused?<p className="mt-4 leading-7 text-[#536B79]">Design preview only. The downloadable pattern is under review and is not currently offered for purchase through Dyasse Shop.</p>:<ProductDescription description={product.description}/>}
          </div>
        </div>
        {!paused&&(product.features.length>0||product.materials.length>0||product.what_you_will_learn.length>0)?<div className="mt-5 grid gap-5 md:grid-cols-3">
          <DetailList title="What’s included" items={product.features}/>
          <DetailList title="Materials & tools" items={product.materials}/>
          <DetailList title="What you’ll learn" items={product.what_you_will_learn}/>
        </div>:null}
        {!paused && product.id === "88c223c7-53c7-4e90-ab82-e42df1572c6a" ? <section aria-labelledby="tambourine-assembly-title" className="mt-6 grid gap-6 border border-[#E2DCD2] bg-white p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_240px]">
          <div>
            <h3 id="tambourine-assembly-title" className="font-serif text-[25px] text-[#1A1715]">How the round bag fits together</h3>
            <p className="mt-3 text-sm leading-7 text-[#536B79]">This silent animated construction diagram illustrates the two matching circular panels, ribbed gusset, curved flap and webbing-reinforced strap. It is not footage of a physical sample.</p>
            <p className="mt-3 text-sm leading-7 text-[#536B79]">Check the relaxed full circle diameter and the measured lower arc against the gusset before joining. Fit the clasp and the reinforced side tabs before final assembly.</p>
            <Link href="/guides/choosing-yarn-for-crochet-bags" className="mt-4 inline-flex text-sm font-semibold text-[#866534] underline underline-offset-4">Read the cord and gauge guide</Link>
          </div>
          <video aria-label="Silent round tambourine bag assembly diagram" controls playsInline preload="none" width={720} height={1280} className="mx-auto h-auto w-full max-w-[240px] rounded-md bg-[#F1EDE6]">
            <source src="/videos/round-tambourine-construction.mp4" type="video/mp4"/>
            <a href="/videos/round-tambourine-construction.mp4">Download the silent construction diagram</a>
          </video>
        </section> : null}
        <div className="mt-6 grid gap-6 border border-[#E2DCD2] bg-[#E8F5FC] p-7 sm:p-10 md:grid-cols-[1fr_auto] md:items-center">
          <div className="flex items-start gap-4"><BookOpen size={25} strokeWidth={1.4} className="mt-0.5 shrink-0 text-[#718772]"/>
            <div><h3 className="font-serif text-[25px] text-[#1A1715]">Before you get started</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#64756B]">{paused?'For help with an existing purchase, our FAQ explains the digital delivery process.':'Check the listed materials, sizing and skill expectations before buying. Need help understanding how downloads work? Our FAQ explains the delivery process.'}</p>
            </div>
          </div>
          <Link href="/faq" className="dyasse-button-secondary !border-[#A7B6AA] !bg-white">Digital download FAQ <ArrowUpRight size={17}/></Link>
          <Link href="/refund-policy" className="text-sm font-semibold text-[#58645B] underline underline-offset-4">Refunds &amp; PDF corrections</Link>
        </div>
        <nav aria-label="Related pattern resources" className="mt-7 flex flex-wrap gap-3">
          {product.slug==='socks-knitting-pattern-pdf-beginner-2-in-1-toe-up-and-cuff-down-everyday-socks-3-sizes' ? <Link href="/guides/knitting-patterns-for-beginners#sock-construction" className="border-b border-[#AE726B] pb-2 text-sm font-semibold text-[#5C6E6A]">Toe-up vs cuff-down sock construction <ArrowUpRight size={14} className="inline"/></Link> : null}
          {product.slug==='no-curl-knit-headband-pattern-flat-ear-warmer-pdf-for-beginners' ? <Link href="/guides/knitting-patterns-for-beginners#garter-headband-fit" className="border-b border-[#AE726B] pb-2 text-sm font-semibold text-[#5C6E6A]">Garter headband sizing and twist seam <ArrowUpRight size={14} className="inline"/></Link> : null}
          {(product.slug==='socks-knitting-pattern-pdf-beginner-2-in-1-toe-up-and-cuff-down-everyday-socks-3-sizes' || product.slug==='structured-crochet-tote-bag-pattern-pdf-chevron-bobble-bag-with-wooden-ring-handles' || product.slug==='no-curl-knit-headband-pattern-flat-ear-warmer-pdf-for-beginners' || product.slug==='crochet-pencil-case-pattern-pdf-pastel-cherry-zipper-pouch-tutorial-beginner-friendly') ? <Link href="/guides/how-to-gauge-swatch-crochet-knitting" className="border-b border-[#AE726B] pb-2 text-sm font-semibold text-[#5C6E6A]">Check your gauge before starting <ArrowUpRight size={14} className="inline"/></Link> : null}
          {relatedGuide ? <Link href={relatedGuide.href} className="border-b border-[#AE726B] pb-2 text-sm font-semibold text-[#5C6E6A]">{relatedGuide.label} <ArrowUpRight size={14} className="inline"/></Link> : null}
          <Link href={'/collections/'+collection} className="border-b border-[#AE726B] pb-2 text-sm font-semibold text-[#5C6E6A]">More {collectionSeo[collection].label.toLowerCase()} <ArrowUpRight size={14} className="inline"/></Link>
          {seasonalBundle ? <Link href={'/product/'+encodeURIComponent(seasonalBundle.slug)} className="border-b border-[#AE726B] pb-2 text-sm font-semibold text-[#5C6E6A]">Explore the 15-design Christmas crochet ornament PDF bundle <ArrowUpRight size={14} className="inline"/></Link> : null}
          {isOrnamentBundle ? <Link href="/collections/crochet-patterns" className="border-b border-[#AE726B] pb-2 text-sm font-semibold text-[#5C6E6A]">Explore all crochet patterns <ArrowUpRight size={14} className="inline"/></Link> : null}
          <Link href="/patterns" className="border-b border-[#AE726B] pb-2 text-sm font-semibold text-[#5C6E6A]">Browse all released patterns <ArrowUpRight size={14} className="inline"/></Link>
          <Link href={collection==='knitting-patterns'?'/guides/knitting-patterns-for-beginners':'/guides/crochet-patterns-for-beginners'} className="border-b border-[#AE726B] pb-2 text-sm font-semibold text-[#5C6E6A]">How to read a pattern <ArrowUpRight size={14} className="inline"/></Link>
        </nav>
      </div>
    </section>
    {related.length>0?<section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <p className="dyasse-eyebrow">YOU MAY ALSO LIKE</p>
      <h2 className="mt-4 font-serif text-[clamp(2.5rem,4vw,3.8rem)] leading-tight tracking-[-.045em]">More worth <em className="font-normal text-[#866534]">making.</em></h2>
      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map(p=><ProductCard key={p.id} product={p}/>)}</div>
    </section>:null}
  </div>
}
