/** A price offered now is separate from evidence of a genuine prior selling price. */
export function catalogPrice(price: number, salePrice: number | null | undefined, isOnSale: boolean): number {
  return isOnSale && typeof salePrice === 'number' && Number.isFinite(salePrice) && salePrice > 0 && salePrice < price
    ? salePrice : price
}
