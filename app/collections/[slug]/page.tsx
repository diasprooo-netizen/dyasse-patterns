import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { ArrowLeft, ArrowUpRight, BookOpen, Footprints, Gift, Layers3, Scissors } from 'lucide-react'
import { getPublishedProductCards } from '@/lib/products'
import { purchasePause } from '@/lib/purchase-pause'
import { ProductCard } from '@/components/product-card'
import { productCoverAlt } from '@/lib/image-seo'
import { CHRISTMAS_ORNAMENT_BUNDLE_SLUG, collectionSeo, isChristmasCollectionProduct, primaryCollection, productDisplayTitle, safeJsonLd, SITE_URL } from '@/lib/seo'
import type { Product } from '@/types/product'

type Collection = { label: string; tagline: string; intro: string; match: (product: Product) => boolean; theme: string; icon: typeof Scissors; eyebrow: string }
const collections: Record<string, Collection> = {
  'crochet-patterns': {
    label: 'Crochet patterns', tagline: 'Made with every little stitch.',
    intro: 'Discover crochet ideas for bags, keepsakes and everyday accessories. Browse the published PDF pattern listings; temporarily unavailable designs are marked.',
    match: p => !['knitting-patterns', 'beaded-bags'].includes(primaryCollection(p)),
    theme: 'bg-[#F1EDE6] text-[#1A1715]', icon: Scissors, eyebrow: 'THE CROCHET EDIT',
  },
  'christmas-crochet': {
    label: 'Christmas crochet patterns', tagline: 'Small handmade ideas for the holidays.',
    intro: 'Shop Christmas crochet pattern PDFs for a miniature layered tree keychain ornament and Santa-inspired baby booties. Compare design previews, materials and digital instructions before choosing a holiday make.',
    match: isChristmasCollectionProduct,
    theme: 'bg-[#F1EDE6] text-[#1A1715]', icon: Gift, eyebrow: 'HOLIDAY CROCHET PATTERNS',
  },
  'knitting-patterns': {
    label: 'Knitting patterns', tagline: 'For the cosy things in life.',
    intro: 'Hats, headbands, scarves and textured projects. Browse patterns with clear project details when releases are available.',
    match: p => primaryCollection(p) === 'knitting-patterns',
    theme: 'bg-[#F1EDE6] text-[#1A1715]', icon: Layers3, eyebrow: 'THE KNITTING EDIT',
  },
  'baby-shoes': {
    label: 'Crochet baby booties patterns', tagline: 'Tiny projects, thoughtful details.',
    intro: 'Baby shoes, booties and sandals in downloadable pattern form. Review measurements and sizing details before a purchase.',
    match: p => primaryCollection(p) === 'baby-shoes',
    theme: 'bg-[#F1EDE6] text-[#1A1715]', icon: Footprints, eyebrow: 'LITTLE BEGINNINGS',
  },
  'crochet-bags': {
    label: 'Crochet bags & purses', tagline: 'A bag worth making yourself.',
    intro: 'Shop crochet bag patterns for handbags, backpacks, purses and pencil cases. Explore design previews, materials, sizing and PDF instructions before you make your next handmade bag.',
    match: p => primaryCollection(p) === 'crochet-bags',
    theme: 'bg-[#F1EDE6] text-[#1A1715]', icon: Layers3, eyebrow: 'BAGS & PURSES',
  },
  'amigurumi': {
    label: 'Amigurumi & plush', tagline: 'Small characters, big imagination.',
    intro: 'Find amigurumi crochet PDF patterns for plush toys and little decorative makes. Read the full project details before choosing your next make.',
    match: p => primaryCollection(p) === 'amigurumi' || /\bamigurumi\b|\bplush\b/i.test(p.title),
    theme: 'bg-[#F1EDE6] text-[#1A1715]', icon: Gift, eyebrow: 'THE PLUSH EDIT',
  },
  'crochet-accessories': {
    label: 'Crochet accessories', tagline: 'Wear it. Gift it. Make it.',
    intro: 'Discover crochet wearable PDF patterns and accessories for handmade projects. Check materials, sizing and technique details in each released pattern.',
    match: p => primaryCollection(p) === 'crochet-accessories',
    theme: 'bg-[#F1EDE6] text-[#1A1715]', icon: Scissors, eyebrow: 'CROCHET ACCESSORIES',
  },
  'beaded-bags': {
    label: 'Beaded bag patterns', tagline: 'A little sparkle, made stitch by stitch.',
    intro: 'Explore beaded purse and evening bag PDF patterns. Each listing identifies the digital instructions and the materials to consider.',
    match: p => primaryCollection(p) === 'beaded-bags',
    theme: 'bg-[#F1EDE6] text-[#1A1715]', icon: Layers3, eyebrow: 'THE BEADED EDIT',
  },
  'keychains': {
    label: 'Crochet keychain patterns', tagline: 'Small makes. So much heart.',
    intro: 'Shop crochet keychain PDF patterns for miniature charms, little crochet bags, sports keychains and tiny gifts. Each download contains written instructions for the depicted design.',
    match: p => primaryCollection(p) === 'keychains',
    theme: 'bg-[#F1EDE6] text-[#1A1715]', icon: Gift, eyebrow: 'SMALL & LOVELY',
  },
}
const patternComparisons: Record<string, { slug: string; label: string; note: string }[]> = {
  'crochet-bags': [
    {
      slug: 'crochet-rose-bag-pattern-3d-floral-clutch-with-gold-o-ring-handles-pdf',
      label: '3D Rose Clutch',
      note: 'Choose this if you want a flower-shaped statement clutch with raised petals and round handles. Use the design preview to decide whether the sculpted silhouette suits the occasion.',
    },
    {
      slug: 'crochet-bow-bag-pattern-pdf-chunky-yarn-shoulder-purse-coquette-ribbon-bag-diy',
      label: 'Chunky Bow Shoulder Bag',
      note: 'Choose this for a shoulder bag with a functional pouch and sculptural bow. The listing describes an intermediate PDF with gauge checkpoints, measurements and hardware details.',
    },
    {
      slug: 'mustard-mesh-crochet-tote-bag-pattern-pdf-macrame-cord-market-bag-beach-shoulder-purse-tutorial',
      label: 'Mustard Mesh Tote',
      note: 'Choose an openwork market tote with a dense base and shoulder straps rather than a sculptural clutch. The listing specifies intermediate crochet, 3–4 mm cotton cord and a 5 mm hook, with approximate dimensions of 34 × 28 × 8 cm at gauge. It is not a macramé knotting guide.',
    },
  ],
  'keychains': [
    {
      slug: 'mini-crochet-heart-ring-keychain-pdf-pattern-tiny-bag-charm',
      label: 'Mini Heart Ring',
      note: 'Choose a padded heart with a braided-look cord and split ring for a small charm. The listing describes an easy-intermediate project about 6 cm high with the ring.',
    },
    {
      slug: 'bumblebee-keychain-crochet-pattern-pdf',
      label: 'Sleeping Bumblebee',
      note: 'Choose a shaped character with wings, antennae and embroidered eyes instead. The listing specifies fine or sport cotton, a 2.5 mm hook, around 11.5 cm in length and a confident beginner level.',
    },
  ],
  'baby-shoes': [
    {
      slug: 'watermelon-baby-mary-jane-crochet-pattern-03-month-prewalker-shoes-pdf',
      label: 'Watermelon Mary Janes',
      note: 'This prewalker design is written for 0–3 months. Check the finished sole measurement and crochet gauge before picking yarn; age alone is not a reliable fit guide.',
    },
    {
      slug: 'baby-booties-crochet-pattern-pdf-floral-mary-jane-baby-shoes',
      label: 'Floral Mary Janes',
      note: 'Compare the sole measurement, fastening and decorative details on this listing with the watermelon pair. If you are making a gift, check the intended foot length before deciding.',
    },
  ],
}

const collectionGuides: Record<string, { heading: string; paragraphs: string[] }> = {
  'christmas-crochet': {
    heading: 'Pick the right Christmas crochet PDF pattern',
    paragraphs: [
      'For a decorative ornament or bag charm, the Christmas tree keychain design has a layered tree, star, trunk and optional beads in the listing. Check the exact PDF before purchasing supplies. Keyrings and bead decorations are not suitable for infant play; keep these small ornaments out of babies’ reach. Yarn, stuffing and keyring parts are not supplied.',
      'For the Santa baby booties, compare the size and finishing details before starting. For infant wear, use securely sewn textile construction and embroidered yarn details; omit detachable buttons, beads, hard buckles, metal hardware and loose ties. The pictured yellow buckle motif is decorative, not evidence that a hard buckle belongs in the finished bootie. All listings are digital instructions, not finished goods.'
    ]
  },
  'crochet-patterns': {
    heading: 'How to choose a crochet PDF pattern',
    paragraphs: [
      'Start with the type of project you want to make, whether that is a miniature crochet keychain, a structured bag, a wearable accessory or baby booties. Open the individual pattern to check the materials, hook size, finished dimensions and techniques actually listed for that design.',
      'Every available item here is a digital PDF pattern, not a finished handmade product. Use the design previews and written project notes to compare designs before choosing a download.'
    ]
  },
  keychains: {
    heading: "Choosing a mini crochet keychain pattern",
    paragraphs: [
      "Compare the finished outline before choosing a miniature keychain. A tiny animal needs defined shaping and neat joins, while a small bag charm, sports design or flat shape may emphasize edging and surface details. Look at the design previews to understand whether you want a soft plush form or a flatter accessory, rather than choosing by a generic skill label.",
      "Start with the yarn weight and hook listed in that particular PDF. A firmer fabric can help a small piece hold its shape, while changing yarn or tension can change the finished size. Check separately whether the design calls for stuffing, a split ring, jump ring or other attachment hardware; the download provides instructions, not physical materials. Check the finished joins and attachments carefully.",
      "First-time miniature makers can compare a simpler shape with a design containing several assembled parts. Read the pattern listing for any techniques and finishing details it actually documents, then consult our keychain guide for general hardware and assembly considerations. Each individual pattern has its own sequence; there is no universal set of stitch counts for these designs."
    ]
  },
  'crochet-bags': {
    heading: "Crochet handbag, backpack and pouch PDF patterns",
    paragraphs: [
      "Choose a bag by its use and structure, not only its colour. A roomy market tote behaves differently from a structured clutch or drawstring backpack. Look at the design previews and compare base shape, handle attachments, opening and closure style. Open the actual listing for the materials and construction notes supplied with that specific PDF rather than assuming every bag uses a lining, zip or particular hardware.",
      "Yarn influences how a crochet bag feels and holds its contents. Cotton and firmer cords are often considered when stitch definition and structure matter, while softer yarns may need different treatment. This is general guidance: the chosen PDF should determine your yarn weight, hook and gauge requirements. Making a small swatch before the base can help you check tension and the fabric you will get.",
      "Plan finishing before buying supplies. Handles, closures, lining, joins and straps can be as important as the main stitchwork, and some techniques require additional tools. Compare two or three available bag patterns in this collection, and use our free guide on choosing yarn for crochet bags for a more detailed explanation. Dyasse sells digital instructions only, not the completed handbag or a materials kit."
    ]
  },
  'baby-shoes': {
    heading: "Crochet baby shoes: check the size before starting",
    paragraphs: [
      "Measure the intended foot when possible instead of relying on an age label alone. A 0–3 month or 3–6 month description is a starting point, not a guarantee of fit. Check the individual PDF for stated sole dimensions, yarn, hook and gauge information before starting. At this small scale, changes to tension can change the finished size even if your stitch counts match.",
      "Baby Mary Jane shoes, tiny sandals, decorative clogs and other prewalker styles have different upper and strap constructions. Compare the design previews of the sole and fastening, then work the first sole carefully before building the upper. Measure it against the pattern’s actual instructions and make the second sole with similar tension; do not copy a measurement or a strap count from another design.",
      "Check safety as closely as fit. Decorative buttons, loose beads or detachable accents can become choking hazards; avoid unsecured pieces and supervise use. Handmade prewalker accessories are not protective footwear for walking. For general sizing and gauge explanations, read our baby-shoe guide, and follow each purchased PDF’s own finishing steps and safety instructions. The listing is for a digital pattern, not a finished pair of shoes."
    ]
  },
  'crochet-accessories': {
    heading: 'Wearable crochet patterns and accessories',
    paragraphs: [
      'Browse crochet PDF patterns for hats, bun covers and decorative hair accessories. For wearable projects, pay particular attention to measurements, stretch, yarn choice and any elastic, bead or attachment requirements.',
      'Look through the design previews and project notes to understand the intended design before purchasing its written instructions.'
    ]
  },
  'knitting-patterns': {
    heading: 'Compare knitting hats, scarves and headband PDFs',
    paragraphs: [
      'Look at the documented yarn weight, gauge, needle size and completed measurements for each knitting pattern. Ribbed hats, twisted headbands and cable scarves involve different stitch techniques, so choose by construction as well as finished appearance.',
      'Need help with row-by-row instructions or knitting abbreviations? Read our free guide before purchasing a knitting PDF. The finished garment, yarn and tools are not included.'
    ]
  },
  'beaded-bags': {
    heading: 'Choosing a beaded bag PDF project',
    paragraphs: [
      'Beaded evening bags vary by bead size, cord or thread, frame shape, closures and finishing technique. Compare the design previews and individual materials lists before buying instructions for a purse.',
      'Each item is a digital pattern rather than a finished handbag or materials kit. Use the product listing to confirm what the selected PDF includes.'
    ]
  },
  amigurumi: {
    heading: 'Small amigurumi and crochet character projects',
    paragraphs: [
      'Amigurumi patterns often combine individually made shapes, stuffing and careful assembly. Read the materials and finishing notes to understand the construction before starting.',
      'Patterns are supplied as PDF instructions; the finished item, stuffing and hardware are not shipped.'
    ]
  }
}
// Avoid rendering the entire crochet catalog into a single >1 MB HTML document.
// Each numbered page is an independently crawlable URL with a self-canonical.
const COLLECTION_PAGE_SIZE = 36
const PAGINATED_COLLECTIONS = new Set(['crochet-patterns', 'baby-shoes'])
function requestedPage(value: unknown): number {
  if (typeof value !== 'string' || !/^[1-9]\d{0,2}$/.test(value)) return 1
  const parsed = Number(value)
  return Number.isSafeInteger(parsed) ? parsed : 1
}
export function generateStaticParams() { return Object.keys(collections).map(slug=>({slug})) }
export async function generateMetadata({ params: routeParams, searchParams: queryParams }:{params:Promise<{slug:string}>,searchParams?:Promise<{page?:string}>}):Promise<Metadata>{
  const params = await routeParams
  const searchParams = await queryParams

  const c=collections[params.slug]
  if(!c)return {title:'Collection not found',robots:{index:false}}
  const products=(await getPublishedProductCards()).filter(p=>c.match(p))
  const seo=collectionSeo[params.slug as keyof typeof collectionSeo]
  const isPaginated=PAGINATED_COLLECTIONS.has(params.slug)
  const page=isPaginated?requestedPage(searchParams?.page):1
  const pageCount=Math.max(1,Math.ceil(products.length/COLLECTION_PAGE_SIZE))
  if (isPaginated && page>pageCount) return {title:'Collection page not found',robots:{index:false,follow:true}}
  const path='/collections/'+params.slug+(isPaginated&&page>1?'?page='+page:'')
  const title=isPaginated&&page>1?(params.slug==='baby-shoes'?'Crochet Baby Shoe Patterns':'Crochet PDF Patterns')+' – Page '+page:seo.title
  const seasonalBundle=params.slug==='christmas-crochet' && products.some(p=>p.slug===CHRISTMAS_ORNAMENT_BUNDLE_SLUG)
  const description=seasonalBundle
    ? 'Shop downloadable Christmas crochet patterns, including a 15-design ornament bundle, mini tree keychain and Santa-inspired baby booties.'
    : isPaginated&&page>1
    ?'Browse page '+page+' of '+pageCount+' of '+(params.slug==='baby-shoes'?'our crochet baby shoe PDF patterns. Compare prewalker booties, sandals and sizing details.':'our crochet PDF patterns, including baby booties, handbags, keychains and handmade accessories.')+' Every item is a digital download.'
    :seo.description
  const cover=products[(page-1)*COLLECTION_PAGE_SIZE]??products[0]
  return {
    title,
    description,
    alternates:{canonical:path},
    robots:{index:products.length>0,follow:true},
    openGraph:{title,description,url:path,type:'website',images:cover?.image_url?[{url:cover.image_url,alt:productCoverAlt(cover)}]:[]},
    twitter:{card:'summary_large_image',title,description,images:cover?.image_url?[cover.image_url]:[]}
  }
}
export const revalidate = 3600
export default async function Collection({ params: routeParams, searchParams: queryParams }:{params:Promise<{slug:string}>,searchParams?:Promise<{page?:string}>}) {
  const params = await routeParams
  const searchParams = await queryParams

  const c=collections[params.slug]
  if (!c) notFound()
  const Icon=c.icon
  const relatedGuide = params.slug === 'keychains' ? { href: '/guides/crochet-keychain-patterns', label: 'Crochet keychain ideas and hardware' }
    : params.slug === 'crochet-bags' ? { href: '/guides/choosing-yarn-for-crochet-bags', label: 'How to choose yarn for crochet bags' }
    : params.slug === 'baby-shoes' ? { href: '/guides/crochet-baby-shoes-sizing', label: 'Crochet baby shoe sizing and gauge' }
    : params.slug === 'amigurumi' ? { href: '/guides/amigurumi-for-beginners', label: 'Amigurumi techniques for beginners' }
    : params.slug === 'beaded-bags' ? { href: '/guides/beaded-crochet-bag-basics', label: 'Crochet with beads and right-angle weave' }
    : null
  const readingGuide = params.slug === 'knitting-patterns'
    ? { href: '/guides/knitting-patterns-for-beginners', label: 'Learn how to read knitting patterns' }
    : { href: '/guides/crochet-patterns-for-beginners', label: 'Learn how to read crochet patterns' }
  const list=(await getPublishedProductCards()).filter(p=>c.match(p))
  const seasonalBundle=params.slug==='christmas-crochet' ? list.find(p=>p.slug===CHRISTMAS_ORNAMENT_BUNDLE_SLUG) : undefined
  if (seasonalBundle) list.sort((a,b)=> Number(b.slug===CHRISTMAS_ORNAMENT_BUNDLE_SLUG)-Number(a.slug===CHRISTMAS_ORNAMENT_BUNDLE_SLUG))
  const intro=seasonalBundle
    ? 'Explore downloadable Christmas crochet patterns for your tree, holiday gifts and seasonal projects. Choose the 15-design ornament PDF bundle, a layered Christmas tree keychain or Santa-inspired baby booties.'
    : c.intro
  const isPaginated=PAGINATED_COLLECTIONS.has(params.slug)
  const page=isPaginated?requestedPage(searchParams?.page):1
  const pageCount=isPaginated?Math.max(1,Math.ceil(list.length/COLLECTION_PAGE_SIZE)):1
  if (isPaginated && page>pageCount) notFound()
  const visibleProducts=isPaginated
    ?list.slice((page-1)*COLLECTION_PAGE_SIZE,page*COLLECTION_PAGE_SIZE)
    :list
  const comparisons = (patternComparisons[params.slug] ?? [])
    .filter(item => list.some(product => product.slug === item.slug))
  const heroProduct = visibleProducts.find(p => Boolean(p.image_url))
  const canonical=SITE_URL+'/collections/'+params.slug+(isPaginated&&page>1?'?page='+page:'')
  const graph={
    '@context':'https://schema.org',
    '@graph':[
      {'@type':'CollectionPage','@id':canonical+'#page',name:collectionSeo[params.slug as keyof typeof collectionSeo].title,description:intro,url:canonical},
      {'@type':'BreadcrumbList',itemListElement:[
        {'@type':'ListItem',position:1,name:'Home',item:SITE_URL+'/'},
        {'@type':'ListItem',position:2,name:c.label,item:canonical},
      ]},
      ...(visibleProducts.length>0?[{'@type':'ItemList',itemListElement:visibleProducts.map((p,i)=>({'@type':'ListItem',position:isPaginated?(page-1)*COLLECTION_PAGE_SIZE+i+1:i+1,name:productDisplayTitle(p),url:SITE_URL+'/product/'+encodeURIComponent(p.slug)}))}]:[])
    ]
  }
  return <div className="bg-white text-[#1A1715]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:safeJsonLd(graph)}}/>
    <section className={'relative overflow-hidden border-b border-[#DAEAF2] '+c.theme}>
      <div className="pointer-events-none absolute -right-24 -top-32 h-[460px] w-[460px] rounded-full border-[1px] border-[#D3C8BA]/50" aria-hidden="true"/>
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 md:grid-cols-[1.2fr_.8fr] md:items-center md:py-24">
        <div className="relative z-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-medium opacity-70">
            <Link href="/" className="hover:underline">Home</Link><span>/</span><span>{c.label}</span>
          </nav>
          <p className="mt-12 text-[10px] font-bold uppercase tracking-[.22em]">{c.eyebrow}</p>
          <h1 className="mt-4 max-w-xl font-serif text-[clamp(3.2rem,6vw,5.7rem)] leading-[1.07] tracking-[-.055em] text-[#1A1715]">{c.label}{page > 1 ? ' – Page ' + page : ''}<span className="text-[#866534]">.</span></h1>
          <p className="mt-6 font-serif text-[26px] italic font-normal opacity-80">{c.tagline}</p>
          <p className="mt-5 max-w-xl text-[15px] leading-8 text-[#4A5F70]">{intro}</p>
          <div className="mt-8 flex flex-wrap gap-5">
            <Link href="/#collections" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-8"><ArrowLeft size={16}/> All collections</Link>
            <Link href="/patterns" className="inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-8">Browse the complete PDF pattern catalog <ArrowUpRight size={16}/></Link>
          </div>
          {seasonalBundle ? <Link href={'/product/'+encodeURIComponent(seasonalBundle.slug)} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#781D35] underline underline-offset-4">Explore the 15-design ornament PDF bundle <ArrowUpRight size={16}/></Link> : null}
        </div>
        {heroProduct ? <div className="relative hidden aspect-[5/4] overflow-hidden border border-white/80 bg-white shadow-sm md:block">
          <Image src={heroProduct.image_url} alt={productCoverAlt(heroProduct)} fill sizes="(min-width:1024px) 36vw, 50vw" className="object-cover" priority/>
          <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] bg-white/95 px-3 py-2 text-[11px] font-semibold text-[#384B5A]">{productDisplayTitle(heroProduct)}</span>
        </div> : <div aria-hidden="true" className="relative hidden h-[290px] items-center justify-center md:flex">
          <div className="absolute h-64 w-64 rotate-12 rounded-[65px] border-2 border-white/80 bg-white/25" />
          <div className="absolute h-48 w-48 -rotate-12 rounded-full border border-current opacity-25" />
          <Icon className="relative" size={115} strokeWidth={.8}/>
        </div>}
      </div>
    </section>
    {comparisons.length > 1 ? <section aria-label="Pattern comparison" className="mx-auto max-w-7xl px-5 pt-12 sm:px-8">
      <div className="rounded-lg border border-[#E2DCD2] bg-[#F9F6F1] p-6 sm:p-8">
        <h2 className="font-serif text-2xl text-[#1A1715]">Which PDF pattern fits your project?</h2>
        <p className="mt-2 text-sm leading-6 text-[#4A5F70]">These are design descriptions and listing specifications, not claims of physically verified finished samples.</p>
        <dl className="mt-5 grid gap-5 md:grid-cols-2">
          {comparisons.map(item => <div key={item.slug}>
            <dt><Link href={'/product/' + encodeURIComponent(item.slug)} className="font-semibold text-[#755626] underline underline-offset-4">{item.label}</Link></dt>
            <dd className="mt-2 text-sm leading-7 text-[#4A5F70]">{item.note}</dd>
          </div>)}
        </dl>
      </div>
    </section> : null}
    <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div><span className="dyasse-eyebrow">THE EDIT</span>
          <h2 className="mt-3 font-serif text-[clamp(2.4rem,4vw,3.2rem)] tracking-[-.04em]">Explore the patterns</h2></div>
        <span className="rounded-full border border-[#E2DCD2] px-4 py-2 text-xs font-semibold text-[#7C786D]">{list.filter(p=>!purchasePause(p)).length} available{list.some(p=>purchasePause(p))?' · ' + list.filter(p=>purchasePause(p)).length + ' under review':null}</span>
      </div>
      {list.length ?
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{visibleProducts.map(p=><ProductCard key={p.id} product={p} imageFit={params.slug==='christmas-crochet'&&p.slug==='christmas-tree-keychain-crochet-pattern-pdf-mini-holiday-tree-ornament-festive-crochet-pattern'?'contain':'cover'}/>)}</div>
      : <div className="grid gap-8 overflow-hidden rounded-[6px] border border-[#DAEAF2] bg-white p-8 sm:p-12 md:grid-cols-[1fr_auto] md:items-center">
          <div><p className="dyasse-eyebrow">A NOTE FROM THE STUDIO</p>
            <h3 className="mt-4 max-w-lg font-serif text-[clamp(2rem,4vw,3rem)] leading-[1.12] tracking-[-.04em]">We&apos;re putting the finishing touches on this collection.</h3>
            <p className="mt-5 max-w-xl text-[15px] leading-8 text-[#6C787E]">Our patterns are reviewed before they appear for purchase. Nothing in this collection is listed for sale yet, and we won&apos;t show unreviewed drafts as ready-to-buy items.</p>
            <Link href="/faq" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#92555C] underline underline-offset-8">Learn how our PDF patterns work <ArrowUpRight size={17}/></Link>
          </div>
          <div aria-hidden="true" className="flex h-36 w-36 items-center justify-center rounded-[35px] bg-[#E5EAE3] text-[#68806D]"><BookOpen size={62} strokeWidth={.95}/></div>
        </div>}
      {isPaginated && pageCount>1 ? <nav aria-label={c.label + " catalog pages"} className="mt-10 flex flex-wrap items-center justify-center gap-2">
        {page>1 ? <Link href={'/collections/'+params.slug+(page-1===1?'':'?page='+(page-1))} className="rounded-full border border-[#CFDFE9] bg-white px-4 py-2 text-sm font-semibold text-[#314A5E]">Previous</Link> : null}
        {Array.from({length:pageCount},(_,i)=>{
          const number=i+1
          return <Link key={number} href={'/collections/'+params.slug+(number===1?'':'?page='+number)}
            aria-current={number===page?'page':undefined}
            className={'rounded-full border px-4 py-2 text-sm font-bold '+(number===page?'border-[#866534] bg-[#866534] text-white':'border-[#CFDFE9] bg-white text-[#314A5E] hover:border-[#866534]')}>{number}</Link>
        })}
        {page<pageCount ? <Link href={'/collections/'+params.slug+'?page='+(page+1)} className="rounded-full border border-[#CFDFE9] bg-white px-4 py-2 text-sm font-semibold text-[#314A5E]">Next</Link> : null}
      </nav> : null}
    </section>
    {list.length>0 && collectionGuides[params.slug] ? <section className="border-t border-[#E0ECF3] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <h2 className="font-serif text-[clamp(2rem,3vw,2.6rem)] tracking-[-.04em]">{collectionGuides[params.slug].heading}</h2>
        <div className="mt-5 grid max-w-5xl gap-6 md:grid-cols-2">{collectionGuides[params.slug].paragraphs.map((paragraph,i)=><p key={i} className="text-[15px] leading-8 text-[#546878]">{paragraph}</p>)}</div>
        {['crochet-bags', 'baby-shoes', 'keychains'].includes(params.slug) && visibleProducts.length > 0 ? <div className="mt-7">
          <p className="text-sm font-semibold text-[#35495C]">Explore currently released patterns:</p>
          <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
            {visibleProducts.slice(0, 3).map(p => <li key={p.id}><Link href={'/product/' + encodeURIComponent(p.slug)} className="text-sm font-semibold text-[#866534] underline underline-offset-4">{productDisplayTitle(p)}</Link></li>)}
          </ul>
        </div> : null}
        <div className="mt-6 flex flex-wrap gap-4">
          {relatedGuide ? <Link href={relatedGuide.href} className="inline-flex items-center gap-2 text-sm font-semibold text-[#866534] underline underline-offset-4">{relatedGuide.label} <ArrowUpRight size={16}/></Link> : null}
          <Link href={readingGuide.href} className="inline-flex items-center gap-2 text-sm font-semibold text-[#866534] underline underline-offset-4">{readingGuide.label} <ArrowUpRight size={16}/></Link>
        </div>
      </div>
    </section> : null}
    <section className="border-t border-[#E2DCD2] bg-[#F1EDE6]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <h2 className="font-serif text-3xl tracking-[-.04em]">Plan your next project</h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-8 text-[#667279]">Every listing is for downloadable instructions, not a finished handmade item. Before selecting a pattern, review its materials, project size, techniques and delivery details. Unreviewed drafts are not offered for sale.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link href="/guides" className="rounded-full border border-[#D4C8BA] bg-white px-5 py-3 text-sm font-bold text-[#354857] hover:bg-[#E8E1D8]">Explore project guides</Link>
          <Link href="/guides/crochet-patterns-for-beginners" className="rounded-full border border-[#D4C8BA] bg-white px-5 py-3 text-sm font-bold text-[#354857] hover:bg-[#E8E1D8]">Crochet pattern reading guide</Link>
          <Link href="/guides/knitting-patterns-for-beginners" className="rounded-full border border-[#D4C8BA] bg-white px-5 py-3 text-sm font-bold text-[#354857] hover:bg-[#E8E1D8]">Knitting pattern reading guide</Link>
          {relatedGuide ? <Link href={relatedGuide.href} className="rounded-full border border-[#D4C8BA] bg-white px-5 py-3 text-sm font-bold text-[#354857] hover:bg-[#E8E1D8]">{relatedGuide.label}</Link> : null}
          <Link href="/faq" className="rounded-full border border-[#D4C8BA] bg-white px-5 py-3 text-sm font-bold text-[#354857] hover:bg-[#E8E1D8]">PDF download FAQ</Link>
        </div>
      </div>
    </section>
  </div>
}
