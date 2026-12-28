import { NextRequest, NextResponse } from 'next/server'
import { createClient, hasSupabaseConfig } from '@/lib/supabase/server'
import { createServiceClient } from '@/lib/supabase/service'
import { checkoutRequestAttribution, applyGumroadAttribution } from '@/lib/checkout-attribution'
import { purchasePause, PURCHASE_PAUSED_MESSAGE } from '@/lib/purchase-pause'
export const dynamic='force-dynamic'
export async function GET(request:NextRequest,{ params: routeParams }:{params:Promise<{slug:string}>}) {
  const params = await routeParams
  if (purchasePause({ slug: params.slug })) return new NextResponse(PURCHASE_PAUSED_MESSAGE, {status:409,headers:{'Cache-Control':'no-store'}})

  if (!hasSupabaseConfig()) return NextResponse.redirect(new URL('/collections/crochet-patterns',request.url))
  const supabase=await createClient()
  const {data}=await supabase.from('products').select('id,slug,digital_file_path,gumroad_link,gumroad_checkout_verified,gumroad_is_published').eq('slug',params.slug).eq('is_published',true).eq('qa_verified',true).maybeSingle()
  if (data && purchasePause(data)) return new NextResponse(PURCHASE_PAUSED_MESSAGE, {status:409,headers:{'Cache-Control':'no-store'}})
  if (!data?.gumroad_link || !data.gumroad_checkout_verified || !data.gumroad_is_published) return new NextResponse('Product unavailable', {status:404})
  let target: URL
  try {target=new URL(data.gumroad_link)} catch {return new NextResponse('Invalid checkout link',{status:503})}
  const allowed=(target.hostname==='gumroad.com'||target.hostname.endsWith('.gumroad.com'))&&target.protocol==='https:'
  if(!allowed) return new NextResponse('Checkout unavailable',{status:503})
  // Gumroad's documented `wanted=true` parameter opens the secure payment form
  // immediately, skipping a second click on the Gumroad product page.
  // Preserve any existing variant/coupon parameters on the verified product URL.
  target.searchParams.set('wanted', 'true')
  // Anonymous source label only: no visitor IDs, emails or IPs stored.
  const attribution = checkoutRequestAttribution(new URL(request.url), request.headers.get('referer') || '', params.slug)
  applyGumroadAttribution(target, attribution)
  // Gumroad can report paid orders by UTM campaign. A redirect is not a sale.
  try {const admin=createServiceClient();await admin.from('checkout_clicks').insert({product_id:data.id,source:attribution.source === 'x' ? 'other' : attribution.source})} catch {}
  return NextResponse.redirect(target,302)
}
