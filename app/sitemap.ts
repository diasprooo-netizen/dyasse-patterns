import type { MetadataRoute } from 'next'
import { getPublishedProducts } from '@/lib/products'
import { CHRISTMAS_ORNAMENT_BUNDLE_SLUG, collectionSeo, isChristmasCollectionProduct, IS_OFFICIAL_DOMAIN, primaryCollection, SITE_URL } from '@/lib/seo'
import { PUBLIC_LESSONS } from '@/lib/academy-public-lessons'
import { lessonHref } from '@/lib/academy-course'
import { extraGuideSlugs } from '@/lib/pro-craft-guides'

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
    '/privacy': '2026-12-05',
    '/terms': '2026-12-05',
    '/refund-policy': '2026-12-05',
    '/guides': '2026-12-05',
    '/academy': '2026-12-18',
    '/academy/starter-kit': '2026-12-18',
    '/academy/crochet': '2026-12-05',
    '/academy/knitting': '2026-12-05',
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
    'christmas-crochet': '2026-12-23',
    'knitting-patterns': '2026-12-23',
    'baby-shoes': '2026-12-23',
    'keychains': '2026-12-23',
    'crochet-bags': '2026-12-23',
    'amigurumi': '2026-12-23',
    'crochet-accessories': '2026-12-23',
    'beaded-bags': '2026-12-23',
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

  const additionalGuides: MetadataRoute.Sitemap=extraGuideSlugs.map(slug=>({url:SITE_URL+'/guides/'+slug,lastModified:new Date('2026-12-05'),changeFrequency:'monthly' as const,priority:0.7}))

  const publicAcademyPages: MetadataRoute.Sitemap=(['crochet','knitting'] as const).flatMap(c=>PUBLIC_LESSONS[c].map(slug=>({
    url:SITE_URL+lessonHref(c,slug),lastModified:new Date('2026-12-05'),changeFrequency:'monthly' as const,priority:0.65
  })))

  const productPages = products.map(p => ({
    url: SITE_URL + '/product/' + encodeURIComponent(p.slug),
    lastModified: new Date(p.updated_at ?? p.created_at),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
    images: [...new Set([p.image_url, ...p.gallery_images].filter((url): url is string => Boolean(url)))],
  }))

  return [...staticPages, ...collections, ...additionalGuides, ...publicAcademyPages, ...productPages]
}
