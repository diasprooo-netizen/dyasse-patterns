import type { Product } from '@/types/product'

/**
 * Search-facing copy is derived from verified catalog fields. No invented
 * reviews, "best seller" claims, skill levels, gauges, or dimensions.
 */
export const SITE_NAME = 'Dyasse Shop'
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://dyasse-patterns.vercel.app').replace(/\/$/, '')
export const IS_OFFICIAL_DOMAIN = /^https:\/\/(www\.)?dyasse\.com$/i.test(SITE_URL)

export const collectionSeo = {
  'crochet-patterns': {
    title: 'Crochet PDF Patterns: Bags & Accessories',
    description: 'Explore crochet PDF patterns for baby booties, bags, keychains and wearables. Compare photos, materials and construction before buying.',
    label: 'Crochet patterns',
    keyword: 'crochet patterns PDF',
  },
  'christmas-crochet': {
    title: 'Christmas Crochet PDF Patterns',
    description: 'Browse Christmas crochet PDF patterns for a tree keychain ornament and Santa baby booties. Compare project photos, materials and digital PDF details.',
    label: 'Christmas crochet patterns',
    keyword: 'christmas crochet patterns PDF',
  },
  'knitting-patterns': {
    title: 'Knitting PDF Patterns',
    description: 'Explore knitting PDF patterns for ribbed hats, twisted headbands, cable-knit scarves and textured accessories. Check yarn, sizing and instructions.',
    label: 'Knitting patterns',
    keyword: 'knitting patterns PDF',
  },
  'baby-shoes': {
    title: 'Crochet Baby Booties & Shoes PDF Patterns',
    description: 'Browse crochet baby shoes and booties PDF patterns, including sandals, Mary Janes and tiny clogs. Check sizing and materials before choosing a design.',
    label: 'Baby booties & shoes',
    keyword: 'crochet baby booties pattern',
  },
  keychains: {
    title: 'Crochet Keychain Patterns & Small Gift PDFs',
    description: 'Discover crochet keychain PDF patterns for miniature animals, cars, flowers, hats and bag charms. Explore stitch techniques and project details.',
    label: 'Crochet keychains',
    keyword: 'crochet keychain patterns',
  },
  'crochet-bags': {
    title: 'Crochet Bag & Purse PDF Patterns',
    description: 'Explore crochet bag PDF patterns for textured totes, raffia clutches, crossbody purses and bow bags. Browse materials, assembly and finished designs.',
    label: 'Crochet bags & purses',
    keyword: 'crochet bag pattern PDF',
  },
  amigurumi: {
    title: 'Amigurumi & Crochet Plush PDF Patterns',
    description: 'Crochet plush animals and decorative amigurumi with PDF patterns for an owl, moon, dolphin and other playful projects. Browse design and material details.',
    label: 'Amigurumi & plush',
    keyword: 'amigurumi crochet patterns',
  },
  'crochet-accessories': {
    title: 'Crochet Wearables & Accessories PDF Patterns',
    description: 'Browse crochet accessories and wearable PDF patterns, from practical extras to handmade gifts. Check project details and materials first.',
    label: 'Crochet accessories',
    keyword: 'crochet accessories patterns',
  },
  'beaded-bags': {
    title: 'Beaded Bag & Purse Pattern PDFs',
    description: 'Browse beaded purse and evening bag PDF patterns. Understand the materials and project construction before selecting a digital download.',
    label: 'Beaded bags',
    keyword: 'beaded bag patterns',
  },
} as const

export type CollectionSlug = keyof typeof collectionSeo
export const CHRISTMAS_ORNAMENT_BUNDLE_SLUG = 'christmas-crochet-ornament-patterns-pdf-bundle'

/** The flat ornament bundle is seasonal, without duplicating its catalog group. */
export function isChristmasCollectionProduct(product: Pick<Product, 'slug' | 'title'>): boolean {
  return product.slug === CHRISTMAS_ORNAMENT_BUNDLE_SLUG || /christmas tree keychain|santa baby booties/i.test(product.title)
}

export function productBreadcrumbCollection(product: Product): CollectionSlug {
  return product.slug === CHRISTMAS_ORNAMENT_BUNDLE_SLUG ? 'christmas-crochet' : primaryCollection(product)
}

export function primaryCollection(product: Product): CollectionSlug {
  const cat = (product.category || '').toLowerCase()
  const title = product.title.toLowerCase()
  if (/knitting/.test(cat) || /\b(knit|knitting)\b/.test(title)) return 'knitting-patterns'
  // A baby-themed blanket or plush is not footwear. Require an actual shoe
  // term in the title as well as a baby/infant context (or footwear category).
  const footwear = /\b(?:boot(?:ie|ies|s)?|shoes?|sandals?|slides?|sneakers?|clogs?|loafers?|moccasins?|espadrilles?|mary[ -]?janes?)\b/.test(title)
  const intendedForBaby = /\b(?:baby|infant|newborn|prewalker)\b/.test(title) || /baby footwear/.test(cat)
  if (footwear && intendedForBaby && !/\badult\b/.test(title)) return 'baby-shoes'
  if (/keychains/.test(cat) || /keychain|key ring|keyring/.test(title)) return 'keychains'
  if (/beaded bag/.test(cat)) return 'beaded-bags'
  if (/bags & cases/.test(cat)) return 'crochet-bags'
  if (/toys & decor/.test(cat) || /amigurumi|plush/.test(title)) return 'amigurumi'
  if (/wearables/.test(cat)) return 'crochet-accessories'
  return 'crochet-patterns'
}

function compact(value: string): string {
  return value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

function shorten(value: string, max: number): string {
  if (value.length <= max) return value
  const cut = value.slice(0, max + 1)
  return cut.slice(0, cut.lastIndexOf(' ') > max - 25 ? cut.lastIndexOf(' ') : max).replace(/[,\s–-]+$/, '') + '…'
}

export function productSeoTitle(product: Product): string {
  const raw = compact(product.seo_title || product.title)
  // Prefer the edited title and never carry comma-separated marketplace keywords
  // into H1s, cards, image names or structured data. Reserve room for | Dyasse.
  const clean = raw.replace(/\s*\|\s*Dyasse( Shop)?$/i, '').split(',')[0].trim()
  return shorten(clean.replace(/\s*\|\s*/g, ' — '), 51)
}

/** Display the already-edited, comma-free SEO title instead of the old marketplace title. */
export function productDisplayTitle(product: Product): string {
  if (product.slug === CHRISTMAS_ORNAMENT_BUNDLE_SLUG) return shorten(compact(product.title), 51)
  return productSeoTitle(product).replace(/\s*\|\s*/g, ' — ')
}

export function productSeoDescription(product: Product): string {
  const manual = compact(product.seo_description || '')
  if (manual && !/\betsy\b|etsy\.com/i.test(manual)) return shorten(manual, 158)
  const base = shorten(compact(product.title), 81)
  const kind = primaryCollection(product) === 'knitting-patterns' ? 'knitting' : primaryCollection(product) === 'beaded-bags' ? 'beading' : 'crochet'
  return shorten(`${base}. Digital ${kind} PDF pattern from Dyasse Shop. View project details, materials and what is included before checkout.`, 158)
}

export function safeJsonLd(value: object): string {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}
