import type { Metadata } from 'next'

import { catalogPrice } from '@/lib/catalog-pricing'
import { purchasePause, PURCHASE_PAUSED_MESSAGE } from '@/lib/purchase-pause'
import { ProductFunnel } from '@/components/product-funnel'
import { productCoverAlt } from '@/lib/image-seo'
import { productImages } from '@/lib/product-images'
import { ProductReviews } from '@/components/product-reviews'
import { getProductBySlug, getRelatedProducts } from '@/lib/products'
import { collectionSeo, productBreadcrumbCollection, productDisplayTitle, productSeoDescription, productSeoTitle, safeJsonLd, SITE_NAME, SITE_URL } from '@/lib/seo'

export const revalidate = 3600
// Generate product ISR pages on first request, then revalidate hourly.
export function generateStaticParams() { return [] }

type PageProps = { params: Promise<{ slug: string }> }

type OfferProduct = Awaited<ReturnType<typeof getProductBySlug>>
function verifiedOffer(product: OfferProduct): { price: number } | null {
  const paypalReady = product.paypal_checkout_enabled &&
    !!process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID && !!process.env.PAYPAL_CLIENT_SECRET &&
    Number.isSafeInteger(product.paypal_price_usd_cents) &&
    Number(product.paypal_price_usd_cents) > 0 &&
    typeof product.digital_file_path === 'string' &&
    /^DYS-\d{4}\/Pattern\.pdf$/.test(product.digital_file_path)
  const gumroadReady = !!product.gumroad_link &&
    product.gumroad_is_published && product.gumroad_checkout_verified
  if (!product.is_published || !product.qa_verified || product.currency !== 'USD' ||
      !(product.price > 0) || (!paypalReady && !gumroadReady)) return null
  const price = paypalReady ? Number(product.paypal_price_usd_cents) / 100
    : catalogPrice(product.price, product.sale_price, product.is_on_sale)
  return Number.isFinite(price) && price > 0 ? {price:Number(price.toFixed(2))} : null
}

export async function generateMetadata({ params: routeParams }: PageProps): Promise<Metadata> {
  const params = await routeParams

  // Only QA-approved, published catalog items are accessible; a draft returns 404.
  const product = await getProductBySlug(params.slug)
  const title = productSeoTitle(product)
  const description = purchasePause(product) ? PURCHASE_PAUSED_MESSAGE + ' Design preview only.' : productSeoDescription(product)
  const url = `/product/${encodeURIComponent(product.slug)}`
  const offer = verifiedOffer(product)
  return {
    title: { absolute: `${title} | Dyasse` },
    description,
    alternates: { canonical: url },
    openGraph: {
      // Next.js 14 throws at runtime for unsupported OpenGraph type "product".
      // Keep supported og:type=website; verified Product/Offer JSON-LD
      // and price metadata still describe the purchasable digital pattern.
      type: 'website',
      url,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: product.image_url ? [{ url: product.image_url, alt: productCoverAlt(product) }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: product.image_url ? [product.image_url] : [],
    },
    // The JSON-LD Product/Offer is the primary rich-pin data source.
    // Only publish purchase metadata when checkout is verified server-side.
    ...(offer ? {other:{
      'product:price:amount': offer.price.toFixed(2),
      'product:price:currency': 'USD',
      'product:availability': purchasePause(product) ? 'outofstock' : 'instock',
    }} : {}),
  }
}

export default async function ProductPage({ params: routeParams }: PageProps) {
  const params = await routeParams

  const product = await getProductBySlug(params.slug)
  const related = await getRelatedProducts(product)
  const col = productBreadcrumbCollection(product)
  const craft = col === 'beaded-bags' ? 'beading' : col === 'knitting-patterns' ? 'knitting' : 'crochet'
  const url = `${SITE_URL}/product/${encodeURIComponent(product.slug)}`

  const offer = verifiedOffer(product)
  const hasVerifiedOffer = offer !== null
  const currentPrice = offer?.price ?? product.price
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        '@id': url + '#product',
        url,
        name: productDisplayTitle(product),
        description: purchasePause(product) ? PURCHASE_PAUSED_MESSAGE + ' Design preview only.' : productSeoDescription(product),
        image: productImages(product),
        sku: product.id,
        brand: { '@type': 'Brand', name: SITE_NAME },
        ...(hasVerifiedOffer ? { offers: {
          '@type': 'Offer',
          url,
          price: Number(currentPrice.toFixed(2)),
          priceCurrency: 'USD',
          availability: purchasePause(product) ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
          seller: { '@type': 'Organization', '@id': SITE_URL + '/#organization', name: SITE_NAME, logo: SITE_URL + '/icon.svg' },
        } } : {}),
        category: collectionSeo[col].label,
        additionalProperty: [
          { '@type': 'PropertyValue', name: 'Product format', value: `Digital PDF ${craft} pattern instructions; no physical product` },
          { '@type': 'PropertyValue', name: 'Delivery method', value: 'Digital download after verified payment; no physical shipping' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': url + '#breadcrumbs',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL + '/' },
          { '@type': 'ListItem', position: 2, name: collectionSeo[col].label, item: `${SITE_URL}/collections/${col}` },
          { '@type': 'ListItem', position: 3, name: productDisplayTitle(product), item: url },
        ],
      },
    ],
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(graph) }} />
    <ProductFunnel product={product} upsells={related.upsells} crossSells={related.crossSells} />
    <ProductReviews productId={product.id} hasGumroad={!!(product.gumroad_link&&product.gumroad_is_published&&product.gumroad_checkout_verified)} />
  </>
}
