import { catalogPrice } from '@/lib/catalog-pricing'

interface PriceDisplayProps {
  price: number
  salePrice?: number | null
  isOnSale: boolean
  currency?: string
  size?: 'sm' | 'lg'
}

export function formatPrice(price: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(price)
}

// Do not advertise a reference price, percentage saving or urgency without
// independently recorded evidence of a genuine prior offering.
export function PriceDisplay({ price, salePrice, isOnSale, currency = 'USD', size = 'lg' }: PriceDisplayProps) {
  const priceClass = size === 'lg' ? 'text-4xl' : 'text-2xl'
  return <p className={`${priceClass} font-semibold text-[#1A1715]`}>{formatPrice(catalogPrice(price, salePrice, isOnSale), currency)}</p>
}
