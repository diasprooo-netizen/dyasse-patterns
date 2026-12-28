import type { MetadataRoute } from 'next'
import { getPublishedProducts } from '@/lib/products'
import { productImages } from '@/lib/product-images'
import { CHRISTMAS_ORNAMENT_BUNDLE_SLUG, collectionSeo, isChristmasCollectionProduct, IS_OFFICIAL_DOMAIN, primaryCollection, SITE_URL } from '@/lib/seo'
import { PUBLIC_LESSONS } from '@/lib/academy-public-lessons'
import { lessonHref } from '@/lib/academy-course'
import { extraGuideSlugs, proGuideModifiedDate } from '@/lib/pro-craft-guides'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // The temporary Vercel URL is intentionally non-indexed until dyasse.com
  // is connected and verified. Draft product URLs never enter any sitemap.
  if (!IS_OFFICIAL_DOMAIN) return []

  const products = await getPublishedProducts()
  const activeCollections = new Set(products.map(primaryCollection))
  // Include the seasonal collection only while its verified patterns are available.
  if (products.some(isChristmasCollectionProduct)) {
    activeCollections.add('christmas-crochet')
  }
  // Include the main crochet collection as the parent for all crochet projects.
  if (products.some(p => primaryCollection(p) !== 'knitting-patterns' && primaryCollection(p) !== 'beaded-bags')) {
    activeCollections.add('crochet-patterns')
  }

  // File-content modification dates verified from GitHub history. Do not
  // stamp every URL with the build date: Google ignores inaccurate lastmod.
  const sourceModified: Record<string, string> = {
    '/': '2026-12-05',
    '/about': '2026-12-05',
    '/contact': '2026-12-05',
    '/faq': '2026-12-05',
    '/privacy': '2026-12-18',
    '/terms': '2026-12-05',
    '/refund-policy': '2026-12-20',
    '/guides': '2026-12-05',
    '/academy': '2026-12-27',
    '/academy/starter-kit': '2026-12-27',
    '/academy/crochet': '2026-12-27',
    '/academy/knitting': '2026-12-27',
    '/patterns': '2026-12-23',
    '/guides/crochet-patterns-for-beginners': '2026-12-05',
    '/guides/knitting-patterns-for-beginners': '2026-12-26',
    '/guides/crochet-keychain-patterns': '2026-12-05',
    '/guides/choosing-yarn-for-crochet-bags': '2026-12-26',
    '/guides/crochet-baby-shoes-sizing': '2026-12-05',
  }
  const productModified = (p: (typeof products)[number]) =>
    new Date(p.updated_at ?? p.created_at).getTime()
  const newestCatalogDate = products.length
    ? Math.max(...products.map(productModified))
    : Date.parse('2026-11-27')
  // A verified day-level source edit is emitted as a date, without an
  // invented time. A genuinely newer catalog/member timestamp still wins.
  const sourceOrMemberModified = (edited: string, newestMemberDate: number): string | Date =>
    Date.parse(edited) >= newestMemberDate ? edited : new Date(newestMemberDate)
  const ornamentBundle = products.find(p => p.slug === CHRISTMAS_ORNAMENT_BUNDLE_SLUG)
  const staticPages: MetadataRoute.Sitemap = Object.entries(sourceModified)
    .map(([path, edited]) => ({
      url: SITE_URL + path,
      lastModified: path === '/patterns'
        ? sourceOrMemberModified(edited, newestCatalogDate)
        : path === '/guides/crochet-patterns-for-beginners' && ornamentBundle
          ? sourceOrMemberModified(edited, productModified(ornamentBundle))
          : new Date(path === '/' ? Math.max(Date.parse(edited), newestCatalogDate) : Date.parse(edited)),
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : path.startsWith('/guides') ? 0.7 : 0.5,
    }))

  // Emit only first-page canonical collection URLs. Pagination is crawlable
  // through the regular HTML links, but not needed in the sitemap.
  // PR #85 changed the shared collection markup on 2026-12-23.
  const collectionContentModified: Record<string, string> = {
    'crochet-patterns': '2026-12-23',
    'christmas-crochet': '2026-12-28',
    'knitting-patterns': '2026-12-23',
    'baby-shoes': '2026-12-27',
    'keychains': '2026-12-23',
    'crochet-bags': '2026-12-23',
    'amigurumi': '2026-12-23',
    'crochet-accessories': '2026-12-23',
    'beaded-bags': '2026-12-27',
  }
  const collections: MetadataRoute.Sitemap = Object.keys(collectionSeo)
    .filter(slug => activeCollections.has(slug as keyof typeof collectionSeo))
    .map(slug => {
      const inCollection = products.filter(p =>
        slug === 'christmas-crochet'
          ? isChristmasCollectionProduct(p)
          : slug === 'crochet-patterns'
            ? primaryCollection(p) !== 'knitting-patterns' && primaryCollection(p) !== 'beaded-bags'
            : primaryCollection(p) === slug,
      )
      return {
        url: SITE_URL + '/collections/' + slug,
        lastModified: sourceOrMemberModified(collectionContentModified[slug] ?? '2026-11-22', Math.max(...inCollection.map(productModified))),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      }
    })

  const additionalGuides: MetadataRoute.Sitemap=extraGuideSlugs.map(slug=>({url:SITE_URL+'/guides/'+slug,lastModified:proGuideModifiedDate(slug),changeFrequency:'monthly' as const,priority:0.7}))

  const publicAcademyPages: MetadataRoute.Sitemap=(['crochet','knitting'] as const).flatMap(c=>PUBLIC_LESSONS[c].map(slug=>({
    url:SITE_URL+lessonHref(c,slug),lastModified:'2026-12-27',changeFrequency:'monthly' as const,priority:0.65
  })))

  const previewDisclosureUpdated = new Set([
    "crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial",
    "cable-knit-scarf-pattern-pdf-easy-textured-winter-scarf",
    "crochet-baby-booties-pattern-pdf-mary-jane-t-bar-shoe-tutorial-digital-download",

    "beaded-flap-bag-pattern-pdf-structured-black-purse-tutorial",
    "crochet-baby-sandals-pattern-pdf-teddy-bear-double-sole-tutorial",
    "easy-cowl-knitting-pattern-pdf-beginner-one-stitch-repeat-neck-warmer-quick-gift-project",
    "crochet-bucket-bag-pattern-pearl-strap-drawstring-purse-pdf-download",
    "cable-knit-headband-pattern-pdf-advanced-saxon-braid-ear-warmer",
    "twist-headband-knitting-pattern-pdf-ribbed-ear-warmer-for-beginners",
    "crochet-baby-sandals-pattern-red-beige-braided-toe-shoes-pdf-download",
    "crochet-baby-booties-pattern-pdf-rainbow-toe-prewalker-shoes-lace-tie-newborn-tutorial",
    "baby-mary-jane-espadrille-booties-crochet-pattern-pdf-summer-baby-shoes-heart-charm-0-6m",
    "crochet-soccer-ball-keychain-pattern-football-charm-pdf",
    "cable-knit-hat-pattern-pdf-textured-beanie-with-ribbed-brim",

    'watermelon-baby-mary-jane-crochet-pattern-03-month-prewalker-shoes-pdf',
    'crochet-baby-mary-jane-shoes-pattern-pdf-flower-baby-booties-tutorial',
  ])
  const productPages = products.map(p => ({
    url: SITE_URL + '/product/' + encodeURIComponent(p.slug),
    lastModified: (p.slug !== CHRISTMAS_ORNAMENT_BUNDLE_SLUG && productImages(p).length > 5) || previewDisclosureUpdated.has(p.slug)
      ? sourceOrMemberModified('2026-12-27', productModified(p))
      : new Date(p.updated_at ?? p.created_at),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
    images: productImages(p),
  }))

  return [...staticPages, ...collections, ...additionalGuides, ...publicAcademyPages, ...productPages]
}
