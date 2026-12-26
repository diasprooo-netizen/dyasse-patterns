import Image from 'next/image'
import Link from 'next/link'
import { headers } from 'next/headers'
import type { Metadata } from 'next'
import { ArrowRight, Check, Download, FileText, Scissors, ShieldCheck } from 'lucide-react'
import { getProductBySlug } from '@/lib/products'
import { catalogPrice } from '@/lib/catalog-pricing'
import { CHRISTMAS_ORNAMENT_BUNDLE_SLUG as SLUG, SITE_NAME } from '@/lib/seo'
import { productCoverAlt, productGalleryAlt } from '@/lib/image-seo'
import { checkoutAttribution, gumroadHandoffPath } from '@/lib/checkout-attribution'

export const dynamic = 'force-dynamic'
const PRODUCT_URL = '/product/' + SLUG
const descriptions = [
  ['Ivory Star', 'Five points and simple red embroidery'],
  ['Gingerbread Friend', 'Brown figure, buttons and a bow'],
  ['Scarf Snowman', 'Ivory circles and a sage scarf'],
  ['Burgundy Stocking', 'Shaped toe, cuff and heel accent'],
  ['Sage Christmas Tree', 'Tapered triangle with trunk'],
  ['Little Mitten', 'Side thumb and ivory cuff'],
  ['Christmas Bow', 'Open loops, tails and center wrap'],
  ['Golden Bell', 'Flared hollow bell with clapper'],
  ['Mini Wreath', 'Sage ring and burgundy bow'],
  ['Snowflake Bauble', 'Round ornament and embroidered snowflake'],
  ['Green Gift Box', 'Square gift with contrasting ribbon'],
  ['Holly & Berries', 'Serrated leaves and red berries'],
  ['Santa Claus', 'Pointed hat and scalloped beard'],
  ['Red-Nose Reindeer', 'Round face, ears and antlers'],
  ['Candy Cane', 'Red and ivory curved stripes'],
]
const galleryLabels = ['Ivory star & gingerbread friend', 'Snowman & stocking', 'Christmas tree & mitten', 'Bow & golden bell', 'Wreath & snowflake bauble', 'Gift box & holly berries', 'Santa & reindeer', 'Candy cane']
const faq = [
  ['What will I receive?', 'One 17-page English-language PDF with 15 individual crochet designs, written row-by-row or round-by-round instructions, stitch counts, assembly, embroidery, finishing and hanging-loop instructions. There is no physical shipment.'],
  ['Is it suitable for beginners?', 'You should know the basic crochet stitches and be comfortable counting rows and rounds. Work the simpler flat ornaments first. Shaping, sewing and the candy cane’s short rows require extra attention.'],
  ['Which yarn and hook do I need?', 'Bulky weight 5 yarn and a 5 mm hook, or the hook size that makes a firm fabric. Have scissors, a tapestry needle, markers and yarn or cord for hanging loops. Supplies are not included.'],
  ['How do I download the PDF?', 'Select Get the PDF. Gumroad provides secure checkout and the download after confirmed payment. No Dyasse account is required.'],
  ['Are the images photos of a finished sample?', 'No. They are AI-assisted design illustrations of the intended ornaments, not independently verified photos of finished samples. Results vary with yarn, gauge and finishing. The seller reports a manual test pass; this is not independent physical-sample verification.'],
]

export async function generateMetadata(): Promise<Metadata> {
  const product = await getProductBySlug(SLUG, true)
  const title = '15 Christmas Crochet Ornament Patterns | Digital PDF Bundle'
  const description = 'Make a coordinated Christmas tree with 15 crochet ornament designs in one 17-page English PDF. See all designs and buy the digital download.'
  return {
    title: { absolute: title + ' | Dyasse Shop' },
    description,
    alternates: { canonical: PRODUCT_URL },
    robots: { index: false, follow: true },
    openGraph: { type: 'website', url: '/christmas-ornaments', siteName: SITE_NAME, title, description, images: [{ url: product.image_url, alt: productCoverAlt(product) }] },
    twitter: { card: 'summary_large_image', title, description, images: [product.image_url] },
  }
}

export default async function ChristmasOrnamentsLanding({ searchParams: queryParams }: { searchParams?: Promise<Record<string, string | string[] | undefined>> }) {
  const searchParams = await queryParams

  const product = await getProductBySlug(SLUG, true)
  const tags = new URLSearchParams()
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign']) {
    const val = searchParams?.[key]
    if (typeof val === 'string') tags.set(key, val)
  }
  const attribution = checkoutAttribution(tags, (await headers()).get('referer') || '')
  const checkoutUrl = gumroadHandoffPath(SLUG, attribution)
  const handoffQuery = checkoutUrl.split('?')[1]
  const productUrl = PRODUCT_URL + (handoffQuery ? '?' + handoffQuery : '')
  const ready = Boolean(product.gumroad_link && product.gumroad_is_published && product.gumroad_checkout_verified && product.currency === 'USD' && product.price > 0)
  const price = catalogPrice(product.price, product.sale_price, product.is_on_sale).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
  const photos = [product.image_url, ...product.gallery_images].filter(Boolean)
  const cta = (compact = false) => ready
    ? <a href={checkoutUrl} rel="nofollow sponsored" className={'inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#8B243E] px-6 py-3 text-center font-bold text-white shadow-[0_10px_24px_rgba(139,36,62,.2)] transition hover:bg-[#6B1930] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8B243E] ' + (compact ? 'w-full text-sm' : 'w-full text-base sm:w-auto sm:px-9')}>Get the PDF · {price} <ArrowRight size={19} aria-hidden="true"/></a>
    : <Link prefetch={false} href={productUrl} className="inline-flex min-h-14 items-center justify-center rounded-full bg-[#8B243E] px-6 font-bold text-white">See current availability</Link>

  return <div className="min-h-screen bg-[#FFFCF7] pb-24 text-[#24382C] sm:pb-0">
    <header className="border-b border-[#E7DCCA] bg-[#FFFCF7] px-5 py-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
        <Link href="/" className="font-serif text-3xl leading-none tracking-tight text-[#244333]">dyasse<span className="text-[#8B243E]">.</span></Link>
        <span className="text-right text-[11px] font-bold uppercase tracking-[.14em] text-[#5D6A5D]">Christmas collection<br/>Digital pattern only</span>
      </div>
    </header>

    <section className="border-b border-[#E7DCCA] bg-[linear-gradient(120deg,#F7F0E3_0%,#FFFCF7_56%,#EAF1E8_100%)] px-5 py-8 sm:py-14">
      <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
        <div>
          <span className="inline-flex rounded-full border border-[#B4C5B4] bg-[#F1F6ED] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[.12em] text-[#31563A]">15 ornaments · One download</span>
          <h1 className="mt-4 font-serif text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.02] tracking-[-.045em]">A Christmas tree<br className="hidden sm:block"/> made by <em className="text-[#8B243E]">you.</em></h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-[#4C5D50] sm:text-lg">Crochet 15 classic Christmas ornaments, from stars and snowmen to Santa, reindeer and candy canes. Make a matching set for your tree, garland or gift wrapping.</p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <p className="text-3xl font-bold text-[#24382C]">{price}<span className="ml-1 text-xs font-semibold text-[#5A6A59]">USD</span></p>
            <span className="rounded-lg border border-[#D8D9CB] bg-white px-3 py-2 text-xs font-bold text-[#4D624D]">17-page English PDF</span>
          </div>
          <p className="mt-3 flex gap-2 text-sm font-semibold text-[#8B243E]"><FileText size={18} aria-hidden="true"/> Pattern instructions only. No finished ornaments or supplies.</p>
          <div className="mt-5">{cta()}</div>
          {ready && <p className="mt-3 flex items-center gap-2 text-xs text-[#526654]"><ShieldCheck size={16} aria-hidden="true"/> Secure Gumroad checkout &amp; digital download after payment</p>}
        </div>
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-white bg-[#EEE7DC] shadow-[0_20px_44px_rgba(64,76,48,.13)]">
            <Image src={photos[0]} alt={productCoverAlt(product)} fill priority sizes="(min-width:1024px) 46vw,100vw" className="object-contain"/>
            <figcaption className="absolute bottom-3 left-3 rounded-md bg-white/95 px-3 py-2 text-[10px] font-bold uppercase tracking-wide text-[#6D283A]">AI-assisted design preview</figcaption>
          </div>
          <a href="#all-designs" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#31563A] underline underline-offset-4">Explore all 15 designs <ArrowRight size={16} aria-hidden="true"/></a>
        </figure>
      </div>
    </section>

    <section id="all-designs" className="mx-auto max-w-6xl px-5 py-12 sm:py-16">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><p className="text-xs font-bold uppercase tracking-[.15em] text-[#8B243E]">The whole collection</p><h2 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">15 designs. Endless color choices.</h2></div>
        <p className="text-sm font-medium text-[#536552]">Included together in one PDF</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {photos.map((src, i) => <figure key={src} className="overflow-hidden rounded-xl border border-[#E1D8C7] bg-white">
          <div className="relative aspect-[4/3] bg-[#F0ECE4]"><Image src={src} alt={i === 0 ? productCoverAlt(product) : productGalleryAlt(product, i)} fill sizes="(min-width:1024px) 24vw,50vw" className="object-contain" loading="lazy"/></div>
          <figcaption className="px-3 py-3 text-xs font-semibold leading-5 text-[#405544]">{galleryLabels[i] || 'Ornament design preview'}</figcaption>
        </figure>)}
      </div>
      <p className="mt-3 text-xs leading-6 text-[#536552]">These AI-assisted design previews illustrate the intended results, not actual test-sample photographs.</p>
      <ol className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
        {descriptions.map(([name, detail], i) => <li key={name} className="flex items-start gap-3 rounded-lg border border-[#E4DCCC] bg-white p-4"><span className="rounded-md bg-[#F0F4EB] px-2 py-1 text-xs font-bold text-[#31563A]">{String(i+1).padStart(2,'0')}</span><div><p className="font-bold leading-5">{name}</p><p className="mt-1 text-xs leading-5 text-[#536552]">{detail}</p></div></li>)}
      </ol>
    </section>

    <section className="border-y border-[#E3DAC8] bg-[#F2F5EF] px-5 py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-2">
        <article className="rounded-2xl border border-[#D4DDCF] bg-white p-6 sm:p-8">
          <Download className="text-[#31563A]" aria-hidden="true"/><h2 className="mt-3 font-serif text-3xl tracking-tight">What is inside the PDF</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-[#435747]">
            {['15 complete ornament instructions over 17 pages','English, US crochet terminology','Row-by-row or round-by-round instructions and stitch totals','Color changes, shaping, finishing, embroidery and hanging loops','Construction diagrams where useful'].map(item => <li key={item} className="flex gap-2"><Check size={18} className="mt-1 shrink-0 text-[#31563A]" aria-hidden="true"/>{item}</li>)}
          </ul>
        </article>
        <article className="rounded-2xl border border-[#D4DDCF] bg-white p-6 sm:p-8">
          <Scissors className="text-[#31563A]" aria-hidden="true"/><h2 className="mt-3 font-serif text-3xl tracking-tight">Get your supplies ready</h2>
          <p className="mt-4 text-sm leading-7 text-[#435747]"><strong>Skill:</strong> comfortable with basic crochet stitches, counting rows and rounds, and simple assembly. Short-row shaping for the candy cane needs extra care.</p>
          <p className="mt-3 text-sm leading-7 text-[#435747]"><strong>Materials:</strong> bulky weight 5 yarn, 5 mm hook (or size for firm stitches), tapestry needle, scissors, removable markers and hanging yarn or cord.</p>
          <p className="mt-3 text-xs leading-6 text-[#536552]">Choose your own colors. Finished sizes depend on yarn and tension. Keep ornaments and hanging loops away from small children and pets.</p>
        </article>
      </div>
    </section>

    <section className="mx-auto max-w-4xl px-5 py-12 sm:py-16">
      <h2 className="font-serif text-4xl tracking-tight">Before you start</h2>
      <div className="mt-6 space-y-3">
        {faq.map(([question, answer]) => <details key={question} className="rounded-xl border border-[#E2D9C8] bg-white p-4 sm:p-5"><summary className="min-h-8 cursor-pointer font-bold leading-6">{question}</summary><p className="mt-3 text-sm leading-7 text-[#435747]">{answer}</p></details>)}
      </div>
      <div className="mt-6 rounded-lg border border-[#D7E0D3] bg-[#F3F6EF] p-4 text-xs leading-6 text-[#435747]"><strong>About the previews &amp; pattern:</strong> The design previews and pattern development were AI-assisted. The seller reports that manual testing passed; exact physical results have not been independently documented. <Link href="/contact" className="font-semibold underline underline-offset-4">Ask a question before buying</Link> if a particular detail matters to you.</div>
    </section>

    <section className="border-t border-[#E3DAC8] bg-[#244333] px-5 py-12 text-center text-white sm:py-16">
      <div className="mx-auto max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[.13em] text-[#EBDBC0]">One PDF · 15 seasonal patterns</p>
        <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Make your favorite first.</h2>
        <p className="mt-3 text-sm leading-7 text-[#E2EBDC]">Digital crochet instructions only. Download after verified payment.</p>
        <div className="mt-6">{cta()}</div>
        <Link href={productUrl} prefetch={false} className="mt-4 inline-block min-h-11 py-2 text-sm font-semibold text-[#E2EBDC] underline underline-offset-4">Full product details</Link>
      </div>
    </section>
    <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-[#536552]"><span>Dyasse Shop · Digital craft patterns</span><nav aria-label="Store policies" className="flex flex-wrap gap-4"><Link href="/contact">Support</Link><Link href="/refund-policy">Corrections &amp; refunds</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav></footer>
    {ready && <aside aria-label="Purchase the digital PDF" className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E3DAC8] bg-[#FFFCF7]/95 px-4 py-3 backdrop-blur sm:hidden"><p className="mb-2 text-center text-xs font-semibold text-[#536552]">15 designs · 17-page digital PDF</p>{cta(true)}</aside>}
  </div>
}
