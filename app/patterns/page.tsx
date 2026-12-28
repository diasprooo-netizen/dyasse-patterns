import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, BookOpen, FileText } from 'lucide-react'
import { getPublishedProducts } from '@/lib/products'
import { purchasePause } from '@/lib/purchase-pause'
import { collectionSeo, isChristmasCollectionProduct, primaryCollection, productDisplayTitle, safeJsonLd, SITE_URL, type CollectionSlug } from '@/lib/seo'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'All Crochet & Knitting PDF Patterns',
  description: 'Browse all released Dyasse Shop crochet, knitting and beaded pattern PDFs by project type. Find bag, keychain, baby shoe, toy and accessory designs.',
  alternates: { canonical: '/patterns' },
}

const order: CollectionSlug[] = [
  'crochet-bags', 'keychains', 'baby-shoes', 'amigurumi',
  'crochet-accessories', 'knitting-patterns', 'beaded-bags', 'crochet-patterns',
]

const choicePatterns = [
  {
    slug: 'mini-crochet-heart-ring-keychain-pdf-pattern-tiny-bag-charm',
    note: 'For a small padded heart and split-ring charm; the listing gives an approximate finished height of 6 cm including the split ring.',
  },
  {
    slug: 'bumblebee-keychain-crochet-pattern-pdf',
    note: 'For a striped, softly shaped character with wings and antennae; the listing specifies fine or sport cotton and a 2.5 mm hook.',
  },
  {
    slug: 'mustard-mesh-crochet-tote-bag-pattern-pdf-macrame-cord-market-bag-beach-shoulder-purse-tutorial',
    note: 'For an openwork shoulder tote crocheted with cord; the listing specifies 3–4 mm cord, a 5 mm hook and an intermediate skill level.',
  },
]

export default async function AllPatterns() {
  // Server-rendered HTML links, refreshed automatically as catalog items
  // are published or unpublished. No draft/QA-held patterns appear here.
  const products = await getPublishedProducts()
  const groups = order.map(slug => ({
    slug,
    label: collectionSeo[slug].label,
    items: products.filter(p => primaryCollection(p) === slug)
      .sort((a,b) => a.title.localeCompare(b.title, 'en')),
  })).filter(group => group.items.length > 0)

  const choices = choicePatterns.flatMap(({ slug, note }) => {
    const product = products.find(p => p.slug === slug)
    return product ? [{ product, note }] : []
  })
  const hasChristmasPatterns = products.some(isChristmasCollectionProduct)

  const listingSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'CollectionPage', '@id': SITE_URL + '/patterns#page', name: 'Dyasse crochet and knitting patterns', url: SITE_URL + '/patterns' },
      { '@type': 'ItemList',
        itemListElement: products.map((product, index) => ({
          '@type': 'ListItem', position: index + 1,
          name: productDisplayTitle(product),
          url: SITE_URL + '/product/' + encodeURIComponent(product.slug),
        })),
      },
    ],
  }
  return <div className="min-h-screen bg-white text-[#172231]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(listingSchema)}}/>
    <section className="border-b border-[#DCE9F1] bg-[#EAF6FC] px-5 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-[#31546C]">Home <ArrowRight size={14}/></Link>
        <p className="mt-8 text-xs font-bold uppercase tracking-[.17em] text-[#781D35]">Dyasse Shop · Pattern library</p>
        <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.7rem,5vw,4.7rem)] leading-[1.08] tracking-[-.05em]">
          Browse all crochet &amp; knitting PDF patterns
        </h1>
        <p className="mt-5 max-w-3xl text-[15px] leading-8 text-[#405D70]">
          Explore {products.length} published digital patterns by project type. Choose a design to see its design previews,
          available materials information and secure download options. These listings are instructions, not finished handmade items.
        </p>
        <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-[#395469]">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2"><FileText size={15}/> Digital PDF products</span>
          <Link href="/guides" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 hover:underline"><BookOpen size={15}/> Free pattern guides</Link>
        </div>
      </div>
    </section>
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <nav aria-label="Jump to a pattern category" className="flex flex-wrap gap-2">
        {groups.map(group => <a href={'#'+group.slug} key={group.slug}
          className="rounded-full border border-[#D6E5EE] bg-[#F6FAFD] px-4 py-2 text-xs font-semibold text-[#344C60] hover:border-[#781D35]">
          {group.label} ({group.items.length})
        </a>)}
        {hasChristmasPatterns ? <Link href="/collections/christmas-crochet"
          className="rounded-full border border-[#D6E5EE] bg-[#F6FAFD] px-4 py-2 text-xs font-semibold text-[#344C60] hover:border-[#781D35]">
          Christmas crochet patterns
        </Link> : null}
      </nav>

      {choices.length > 0 ? <section aria-labelledby="choose-a-project" className="mt-8 rounded-lg border border-[#DCE9F1] bg-[#F6FAFD] p-6 sm:p-8">
        <h2 id="choose-a-project" className="font-serif text-[26px] tracking-[-.04em]">Choose a project that suits you</h2>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-[#405D70]">Compare the size, materials and techniques described on each listing before choosing a digital pattern. Design previews illustrate the intended result; they do not establish that every pattern has been physically tested.</p>
        <dl className="mt-5 grid gap-5 md:grid-cols-3">
          {choices.map(({ product, note }) => <div key={product.id}>
            <dt><Link prefetch={false} href={'/product/' + encodeURIComponent(product.slug)} className="text-sm font-semibold text-[#781D35] underline underline-offset-4">{productDisplayTitle(product)}</Link></dt>
            <dd className="mt-2 text-sm leading-6 text-[#405D70]">{note}</dd>
          </div>)}
        </dl>
      </section> : null}

      {groups.map(group => <section id={group.slug} key={group.slug} aria-labelledby={group.slug+'-title'} className="scroll-mt-28 border-b border-[#E0EBF2] py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 id={group.slug+'-title'} className="font-serif text-[29px] tracking-[-.04em] sm:text-[36px]">{group.label}</h2>
            <p className="mt-2 text-sm text-[#5A7183]">{group.items.length} released pattern{group.items.length===1?'':'s'}</p>
          </div>
          <Link href={'/collections/'+group.slug} className="inline-flex items-center gap-2 text-sm font-bold text-[#781D35] underline underline-offset-4">
            View category <ArrowRight size={16}/>
          </Link>
        </div>
        <ul className="grid gap-x-9 gap-y-3 sm:grid-cols-2">
          {group.items.map(product => <li key={product.id} className="border-b border-[#EEF3F7] py-2">
            <Link prefetch={false} href={'/product/'+encodeURIComponent(product.slug)}
              className="inline-flex items-start gap-2 text-[13px] leading-6 text-[#34495B] hover:text-[#781D35] hover:underline">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#B99286]"/>
              <span>{productDisplayTitle(product)}{purchasePause(product)?<span className="ml-2 text-xs font-semibold text-[#795F3D]">(Temporarily unavailable)</span>:null}</span>
            </Link>
          </li>)}
        </ul>
      </section>)}

      {groups.length===0 ? <p className="rounded-2xl border border-[#DCE9F1] bg-[#F7FBFD] p-8 text-sm text-[#50697A]">The pattern catalog is temporarily unavailable. Please check back or visit our help page.</p> : null}
      <div className="mt-9 flex flex-wrap gap-5 text-sm">
        <Link href="/guides" className="font-bold text-[#781D35] underline">Explore free crochet &amp; knitting guides</Link>
        <Link href="/contact" className="font-bold text-[#781D35] underline">Questions about a pattern?</Link>
      </div>
    </div>
  </div>
}
