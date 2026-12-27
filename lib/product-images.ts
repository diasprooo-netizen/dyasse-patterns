import type { Product } from '@/types/product'

/** One list for visible gallery, structured data, and XML image sitemap. */
export function productImages(product: Pick<Product, 'image_url' | 'gallery_images'>): string[] {
  return [...new Set([product.image_url, ...product.gallery_images].filter(Boolean))]
}
