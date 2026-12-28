import { ShoppingBag } from 'lucide-react'
import { CartContent } from '@/components/cart-content'
import { getPublishedProducts } from '@/lib/products'
import { customerIdentity } from '@/lib/customer'
import Link from 'next/link'
import { purchasePause } from '@/lib/purchase-pause'
export const dynamic='force-dynamic'
export const metadata={title:'Your pattern cart | Dyasse Shop',robots:{index:false,follow:false}}
export default async function CartPage(){
 const products=await getPublishedProducts()
 const me=await customerIdentity()
 const clientId=process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID||''
 const enabled=!!(clientId&&process.env.PAYPAL_CLIENT_SECRET)
 return <main className="min-h-[65vh] bg-[#F4F9FD] px-5 py-14 text-[#172231]"><div className="mx-auto max-w-6xl">
  <div className="mb-9 flex items-center gap-3"><ShoppingBag size={29} className="text-[#781D35]"/><div><p className="text-xs font-bold uppercase tracking-widest text-[#781D35]">Your Dyasse collection</p><h1 className="mt-1 font-serif text-4xl">PayPal shopping cart</h1></div></div>
  <p className="mb-8 max-w-2xl text-sm leading-7 text-[#536779]">Combine eligible digital patterns in one PayPal payment using your Dyasse account. Prefer not to sign in? Buy individual PDFs through Gumroad where a guest checkout link is shown.</p>
  {!me?<div className="mb-6 rounded-2xl border border-[#DCEAF2] bg-white p-5 text-sm"><span className="font-bold">Sign in for combined PayPal checkout.</span> <Link href="/account/login?next=/cart" className="ml-2 font-bold text-[#781D35] underline">Sign in</Link> or <Link href="/account/signup" className="font-bold text-[#781D35] underline">create account</Link>.</div>:!me.name?<div className="mb-6 rounded-2xl bg-white p-5 text-sm">Complete your profile for combined PayPal checkout. <Link href="/account/profile?next=/cart" className="font-bold text-[#781D35] underline">Complete details</Link></div>:null}
  <p className="mb-6 rounded-lg border border-[#DCEAF2] bg-white p-4 text-sm leading-6 text-[#405969]">Digital PDF patterns only. Catalog design previews may use AI-generated or edited images; they are not proof of a complete physical test. Review each product page for details and any design notes, or <Link className="font-semibold underline" href="/contact">ask us before paying</Link>.</p>
  <CartContent products={products.map(p=>({id:p.id,title:p.title,slug:p.slug,image_url:p.image_url,paypal_price_usd_cents:p.paypal_price_usd_cents,paypal_checkout_enabled:p.paypal_checkout_enabled,currency:p.currency,paused:!!purchasePause(p),gumroadReady:!purchasePause(p)&&!!(p.gumroad_link&&p.gumroad_is_published&&p.gumroad_checkout_verified)}))} clientId={clientId} checkoutAvailable={enabled&&!!me?.name} accountState={!me?'guest':!me.name?'profile':'ready'}/>
 </div></main>
}
