import { GumroadCheckoutLink } from '@/components/gumroad-checkout-link'
import { ExternalLink } from 'lucide-react'
import { LemonCheckoutLink } from '@/components/lemon-checkout-link'
import { CheckoutAccountChoice } from '@/components/checkout-account-choice'
import { validLemonCheckoutUrl } from '@/lib/checkout'
import { hasPayPalMerchantConfiguration } from '@/lib/paypal-server'

interface BuyButtonsProps {
  slug: string
  gumroadLink?: string | null
  gumroadCheckoutVerified?: boolean
  gumroadIsPublished?: boolean
  lemonCheckoutUrl?: string | null
  paypalCheckoutEnabled?: boolean
  paypalPriceUsdCents?: number | null
}

// This component must remain cookie-free and safe to render in a public
// ISR product page. Only the client-side checkout gate reads account state.
export function BuyButtons({ slug, gumroadLink, gumroadCheckoutVerified, gumroadIsPublished, lemonCheckoutUrl, paypalCheckoutEnabled, paypalPriceUsdCents }: BuyButtonsProps) {
  const gumroadReady = !!(gumroadLink && gumroadIsPublished && gumroadCheckoutVerified)
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
  // Published PayPal readiness is constrained by the database; no private path
  // is passed to public components. Payment APIs still validate the product,
  // actual amount, private PDF path, customer identity, and provider response.
  const paypalReady = !!(paypalCheckoutEnabled && clientId && hasPayPalMerchantConfiguration()
    && Number.isSafeInteger(paypalPriceUsdCents) && Number(paypalPriceUsdCents) > 0)

  if (paypalReady) {
    return <CheckoutAccountChoice
      slug={slug}
      clientId={clientId!}
      priceCents={paypalPriceUsdCents!}
      hasGumroad={gumroadReady}
    />
  }

  if (gumroadReady) return <div className="space-y-2">
    <GumroadCheckoutLink slug={slug}
      className="inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#781D35] px-8 py-4 text-center font-bold text-white hover:bg-[#5C1428]">
      Buy PDF as a guest on Gumroad <ExternalLink size={18} />
    </GumroadCheckoutLink>
    <p className="text-xs leading-5 text-[#536879]">No Dyasse account required. Gumroad sends the download after payment.</p>
  </div>

  if (validLemonCheckoutUrl(lemonCheckoutUrl)) return <LemonCheckoutLink checkoutUrl={lemonCheckoutUrl!}/>

  return <p className="rounded-2xl border border-[#DDEAF2] bg-[#F0F8FD] p-4 text-sm text-[#46596A]">
    Secure checkout will be available once the pattern PDF, price and payment delivery are reviewed.
  </p>
}
