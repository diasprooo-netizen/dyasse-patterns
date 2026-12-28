/**
 * Temporary purchase-only holds on exact audited designs.
 * Catalog publication and historical order/download entitlements stay unchanged.
 * Match the immutable row IDs as well as the canonical slug and stored PDF
 * path, so a stale cart or a renamed product cannot bypass the pause.
 */
const holds = [
  {
    id: '471b42c2-df2b-4a5e-8b73-8b27f4613191',
    slug: 'crochet-baby-beanie-pattern-pdf-pink-ribbed-pom-baby-hat-newborn-winter-cap-tutorial',
    digital_file_path: 'DYS-0050/Pattern.pdf',
    reason: 'The current PDF does not match the pictured baby beanie; the corrected pattern is undergoing review.',
  },
  {
    id: '39542692-9631-478b-9129-d5aceb975ee4',
    slug: 'pearl-beaded-clutch-pattern-pdf-bridal-wedding-purse-kiss-lock-evening-bag-tutorial',
    digital_file_path: 'DYS-0076/Pattern.pdf',
    reason: 'The current PDF does not match the pictured clasp and handle construction; the corrected pattern is undergoing review.',
  },
  {
    id: 'c6686789-8d07-4da1-b820-26e1cf670fe4',
    slug: 'crochet-baby-sandals-pattern-pdf-criss-cross-double-sole-tutorial',
    digital_file_path: 'DYS-0004/Pattern.pdf',
    reason: 'The pattern is undergoing correction and the download delivery is being verified.',
  },
  {
    id: '2b8e8884-3383-484f-81c2-93c8fc59b97b',
    slug: 'pearl-beaded-clutch-pattern-pdf-bridal-wedding-purse-right-angle-weave-evening-bag-tutorial',
    digital_file_path: 'DYS-0142/Pattern.pdf',
    reason: 'The bead quantities and pictured construction require correction; the pattern is undergoing review.',
  },
] as const

export const PURCHASE_PAUSED_MESSAGE = 'New purchases through Dyasse Shop are temporarily unavailable while the pattern is reviewed.'
export const PURCHASE_PAUSED_CAPTURE_MESSAGE = 'This pattern is temporarily unavailable through Dyasse Shop. No new payment was initiated by this request. If PayPal already charged you, do not pay again; check your order or contact support.'

type ProductIdentity = {
  id?: string | null
  slug?: string | null
  digital_file_path?: string | null
}

export function purchasePause(product: ProductIdentity) {
  return holds.find(hold =>
    product.id?.toLowerCase() === hold.id ||
    product.slug === hold.slug ||
    product.digital_file_path === hold.digital_file_path
  )
}
