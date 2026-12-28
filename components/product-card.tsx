import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, FileText } from 'lucide-react'
import { PriceDisplay } from '@/components/price-display'
import { productCoverAlt } from '@/lib/image-seo'
import { SaleBadge } from '@/components/sale-badge'
import type { Product } from '@/types/product'
import { primaryCollection, productDisplayTitle, productSeoDescription } from '@/lib/seo'
import { PatternActions } from '@/components/pattern-actions'
import { purchasePause } from '@/lib/purchase-pause'

export function ProductCard({ product, imageFit = 'cover' }: { product: Product; imageFit?: 'cover' | 'contain' }) {
  const paused = !!purchasePause(product)
  const type = primaryCollection(product) === 'knitting-patterns' ? 'Knitting' : primaryCollection(product) === 'beaded-bags' ? 'Beading' : 'Crochet'
  const href = '/product/' + encodeURIComponent(product.slug)
  const displayTitle = productDisplayTitle(product)
  return <article className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#E2DCD2] bg-white shadow-[0_4px_16px_rgba(26,23,21,.02)] transition duration-300 hover:-translate-y-0.5 hover:border-[#B08D57] hover:shadow-[0_18px_36px_rgba(26,23,21,.07)]">
    <Link href={href} aria-label={'View ' + displayTitle} className="relative block aspect-[4/4.55] overflow-hidden bg-[#F1EDE6]">
      <div className={imageFit === 'contain' ? 'absolute inset-x-2 top-14 bottom-16' : 'absolute inset-0'}>
        <Image src={product.image_url} alt={productCoverAlt(product)} fill sizes="(min-width:1280px) 25vw,(min-width:768px) 33vw,(min-width:640px) 50vw,100vw"
          className={imageFit === 'contain' ? 'object-contain' : 'object-cover transition-transform duration-500 group-hover:scale-[1.035]'}/>
      </div>
      <div className="absolute left-4 top-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 border border-[#E2DCD2] bg-[#FAF8F5]/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.12em] text-[#4A4540] shadow-sm"><FileText size={12}/> PDF · Design preview</span>
        {product.is_featured&&!paused ? <SaleBadge isFeatured={product.is_featured}/> : null}
      </div>
      <span aria-hidden="true" className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-none bg-[#FAF8F5] text-[#1A1715] shadow-sm transition-transform group-hover:-translate-y-0.5"><ArrowUpRight size={19}/></span>
    </Link>
    <div className="flex flex-1 flex-col p-6">
      <p className="text-[10px] font-bold uppercase tracking-[.17em] text-[#866534]">{type} / Digital pattern</p>
      <h3 className="mt-3 line-clamp-2 min-h-[3.3rem] font-serif text-[24px] leading-[1.22] tracking-[-.035em] text-[#1A1715]">
        <Link href={href} className="transition hover:text-[#866534]">{displayTitle}</Link>
      </h3>
      <p className="mt-3 line-clamp-2 text-[13px] leading-6 text-[#61594F]">{paused?'Design preview only; the current PDF is under review.':productSeoDescription(product)}</p>
      <p className="mt-3 text-xs leading-5 text-[#61594F]">{paused?'New purchases through Dyasse Shop paused. Pattern under review.':'Design preview; see pattern details before buying.'}</p>
      <div className="mt-5"><PatternActions id={product.id} title={displayTitle} image={product.image_url} priceCents={product.paypal_price_usd_cents} paypalEnabled={product.paypal_checkout_enabled} paused={paused}/></div>
      <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E2DCD2] pt-5">
        <div>{paused?<span className="text-xs text-[#61594F]">Last listed price</span>:null}<PriceDisplay price={product.price} salePrice={product.sale_price} isOnSale={product.is_on_sale} currency={product.currency} size="sm"/></div>
        <Link href={href} className="inline-flex min-h-10 items-center gap-1.5 text-xs font-bold text-[#866534] hover:text-[#5F172A]">View pattern <ArrowUpRight size={15}/></Link>
      </div>
    </div>
  </article>
}
