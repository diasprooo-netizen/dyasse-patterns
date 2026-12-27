import { CHRISTMAS_ORNAMENT_BUNDLE_SLUG, primaryCollection } from '@/lib/seo'
import { notFound } from 'next/navigation'
import { cache } from 'react'

import { hasSupabaseConfig } from '@/lib/supabase/server'
import { createCatalogClient } from '@/lib/supabase/catalog'
import type { Product } from '@/types/product'
import { hasPayPalMerchantConfiguration } from '@/lib/paypal-server'

// Explicit public projection: never fetch private delivery paths or QA evidence.
export const publicProductSelect = 'id,created_at,updated_at,title,slug,description,price,sale_price,currency,image_url,gallery_images,gumroad_link,paypal_link,features,materials,what_you_will_learn,tags,category,is_published,is_featured,is_on_sale,sale_badge,upsell_product_ids,cross_sell_product_ids,seo_title,seo_description,qa_verified,lemon_checkout_url,paypal_price_usd_cents,paypal_checkout_enabled,gumroad_is_published,gumroad_checkout_verified'
// Collection grids need only card fields. Avoid transferring every full PDF listing
// description, gallery and checkout record for all 172 products on each request.
const productCardSelect = 'id,created_at,updated_at,title,slug,category,price,sale_price,currency,image_url,seo_title,seo_description,paypal_checkout_enabled,paypal_price_usd_cents,is_published,qa_verified,is_featured,is_on_sale,sale_badge'

function normalizeArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : []
}

function normalizeProduct(row: Record<string, unknown>): Product {
  return {
    id: String(row.id),
    created_at: String(row.created_at),
    updated_at: row.updated_at ? String(row.updated_at) : null,
    title: String(row.title),
    slug: String(row.slug),
    description: String(row.description),
    price: Number(row.price),
    sale_price: row.sale_price === null || row.sale_price === undefined ? null : Number(row.sale_price),
    currency: String(row.currency ?? 'USD'),
    image_url: String(row.image_url),
    gallery_images: normalizeArray(row.gallery_images),
    gumroad_link: row.gumroad_link ? String(row.gumroad_link) : null,
    gumroad_checkout_verified: Boolean(row.gumroad_checkout_verified),
    gumroad_is_published: Boolean(row.gumroad_is_published),
    lemon_checkout_url: row.lemon_checkout_url ? String(row.lemon_checkout_url) : null,
    paypal_link: row.paypal_link ? String(row.paypal_link) : null,
    paypal_price_usd_cents: row.paypal_price_usd_cents == null ? null : Number(row.paypal_price_usd_cents),
    paypal_checkout_enabled: Boolean(row.paypal_checkout_enabled),
    digital_file_path: null,
    features: normalizeArray(row.features),
    materials: normalizeArray(row.materials),
    what_you_will_learn: normalizeArray(row.what_you_will_learn),
    tags: normalizeArray(row.tags),
    category: row.category ? String(row.category) : null,
    is_published: Boolean(row.is_published),
    is_featured: Boolean(row.is_featured),
    is_on_sale: Boolean(row.is_on_sale),
    sale_badge: row.sale_badge ? String(row.sale_badge) : null,
    upsell_product_ids: normalizeArray(row.upsell_product_ids),
    cross_sell_product_ids: normalizeArray(row.cross_sell_product_ids),
    seo_title: row.seo_title ? String(row.seo_title) : null,
    seo_description: row.seo_description ? String(row.seo_description) : null,
    qa_verified: Boolean(row.qa_verified),
    test_evidence_url: null,
  }
}

export function normalizeProducts(rows: Record<string, unknown>[] | null | undefined): Product[] {
  return (rows ?? []).map(normalizeProduct)
}

// Keep actual database flags in authenticated admin forms. The public
// catalog must not advertise a PayPal action if the server configuration
// cannot safely validate the seller; Gumroad remains independently available.
function publicReadyProduct(product: Product): Product {
  return hasPayPalMerchantConfiguration() ? product : { ...product, paypal_checkout_enabled: false }
}

/**
 * Only errors that could be temporary are retried. Never turn a failed
 * Supabase read into an empty catalog or a false product 404.
 */
type ReadResult = {
  error: { code?: string; message: string } | null
  status: number
}
const TRANSIENT_CODES = new Set(['57014', 'PGRST000', 'PGRST001', 'PGRST002', 'PGRST003'])
function isTransient(result: ReadResult): boolean {
  return result.status === 0 || result.status === 408 || result.status === 429 ||
    result.status >= 500 || TRANSIENT_CODES.has(result.error?.code || '')
}

async function withCatalogRetry<T extends ReadResult>(
  operation: string,
  read: () => PromiseLike<T>,
): Promise<T> {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const result = await read()
      if (!result.error) return result
      console.error('Catalog query failed', {
        operation, attempt, status: result.status, code: result.error.code || 'unknown',
      })
      if (!isTransient(result) || attempt === 2) throw new Error('Catalog temporarily unavailable')
    } catch (error) {
      if (attempt === 2 || (error instanceof Error && error.message === 'Catalog temporarily unavailable')) {
        throw error
      }
      console.warn('Retrying catalog read after network failure', { operation, attempt })
    }
  }
  throw new Error('Catalog temporarily unavailable')
}

function allowUnconfiguredCatalogInCI(): boolean {
  // A CI-only static build may lack public Supabase credentials. Production,
  // Vercel previews, partially configured environments and real query errors
  // must fail normally rather than presenting an empty public catalog.
  return process.env.GITHUB_ACTIONS === 'true' &&
    !process.env.VERCEL && !process.env.VERCEL_ENV &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
}

/** Memoize only within a server render/request, not across publication changes. */
export const getPublishedProducts = cache(async (): Promise<Product[]> => {
  if (!hasSupabaseConfig()) {
    if (allowUnconfiguredCatalogInCI()) return []
    throw new Error('Catalog is not configured')
  }

  const supabase = createCatalogClient()
  const { data, error } = await withCatalogRetry('published-products', () =>
    supabase.from('products').select(publicProductSelect)
      .eq('is_published', true).eq('qa_verified', true)
      .order('created_at', { ascending: false })
      .abortSignal(AbortSignal.timeout(8000)),
  )
  if (error || !data) throw new Error('Catalog temporarily unavailable')
  return normalizeProducts(data as Record<string, unknown>[]).map(publicReadyProduct)
})

/** Lightweight, request-cached catalog for cards, collection links and collection metadata. */
export const getPublishedProductCards = cache(async (): Promise<Product[]> => {
  if (!hasSupabaseConfig()) {
    if (allowUnconfiguredCatalogInCI()) return []
    throw new Error('Catalog is not configured')
  }
  const supabase = createCatalogClient()
  const { data, error } = await withCatalogRetry('published-product-cards', () =>
    supabase.from('products').select(productCardSelect)
      .eq('is_published', true).eq('qa_verified', true)
      .order('created_at', { ascending: false })
      .abortSignal(AbortSignal.timeout(8000)),
  )
  if (error || !data) throw new Error('Catalog temporarily unavailable')
  // Card components never render full product descriptions or PDF detail fields.
  return normalizeProducts((data as Record<string, unknown>[]).map(row => ({ ...row, description: '' }))).map(publicReadyProduct)
})

/** A real no-match is 404; database errors are not product deletions. */
export const getProductBySlug = cache(async (slug: string, fresh = false): Promise<Product> => {
  if (!hasSupabaseConfig()) throw new Error('Catalog is not configured')

  const supabase = createCatalogClient(fresh)
  const { data, error } = await withCatalogRetry('product-by-slug', () => {
    const query = supabase.from('products').select(publicProductSelect)
      .eq('slug', slug).eq('is_published', true).eq('qa_verified', true)
    // The corrected Mary Jane edition must not use the old response cached
    // before the buyer PDF was replaced. A deterministic sort for this single
    // unique-slug query gives it a separate cache key while retaining ISR.
    if (slug === 'crochet-baby-booties-pattern-pdf-mary-jane-t-bar-shoe-tutorial-digital-download') {
      query.order('updated_at', { ascending: false })
    }
    return query.abortSignal(AbortSignal.timeout(8000)).maybeSingle()
  })
  if (error) throw new Error('Catalog temporarily unavailable')
  if (!data) notFound()
  return publicReadyProduct(normalizeProduct(data as Record<string, unknown>))
})

export async function getRelatedProducts(product: Product): Promise<{ upsells: Product[]; crossSells: Product[] }> {
  // Related items are optional: if a catalog-wide read is unavailable,
  // keep the already-loaded primary product page and checkout usable.
  let products: Product[]
  try {
    products = await getPublishedProducts()
  } catch (error) {
    console.error('Related products unavailable; keeping product page visible', error)
    return { upsells: [], crossSells: [] }
  }
  const byId = new Map(products.map((item) => [item.id, item]))
  const selectedUpsells = product.upsell_product_ids.map((id) => byId.get(id)).filter((item): item is Product => Boolean(item))
  const seasonalBundle = product.slug === 'christmas-tree-keychain-crochet-pattern-pdf-mini-holiday-tree-ornament-festive-crochet-pattern'
    ? products.find(p => p.slug === CHRISTMAS_ORNAMENT_BUNDLE_SLUG)
    : undefined
  const selectedCrossSells = product.cross_sell_product_ids.map((id) => byId.get(id)).filter((item): item is Product => Boolean(item))
  // Link neighboring patterns within each collection so older designs are
  // reachable from their peers. Keep explicitly curated suggestions first.
  const collection = primaryCollection(product)
  const peers = products.filter(item => primaryCollection(item) === collection)
    .sort((a, b) => a.slug.localeCompare(b.slug, 'en'))
  const position = peers.findIndex(item => item.id === product.id)
  const orderedPeers = peers.slice(position + 1).concat(peers.slice(0, Math.max(position, 0)))
  const curatedIds = new Set([...selectedUpsells, ...selectedCrossSells].map(item => item.id))
  const fallback = orderedPeers.filter(item => item.id !== product.id && !curatedIds.has(item.id)).slice(0, 3)

  return {
    upsells: selectedUpsells.length > 0 || selectedCrossSells.length > 0 ? selectedUpsells : fallback,
    crossSells: [...(selectedCrossSells.length > 0 ? selectedCrossSells : fallback), ...(seasonalBundle ? [seasonalBundle] : [])],
  }
}

export function getDiscountPercent(price: number, salePrice: number | null): number | null {
  if (!salePrice || salePrice >= price || price <= 0) return null
  return Math.round(((price - salePrice) / price) * 100)
}
