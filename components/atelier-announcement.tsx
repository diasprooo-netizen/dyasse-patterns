import Link from 'next/link'
import { ArrowUpRight, Sparkle } from 'lucide-react'
import { atelierPromo } from '@/lib/promo-config'

export function AtelierAnnouncement() {
  if (!atelierPromo.enabled) return null
  return <div className="relative isolate bg-[#1A1715] text-[#E6CFA8]">
    <div className="mx-auto flex min-h-[39px] max-w-[1440px] items-center justify-center gap-2 px-3 py-2 text-center text-[10px] font-medium tracking-[.08em] sm:gap-3 sm:text-[12px]">
      <Sparkle className="hidden h-3 w-3 shrink-0 text-[#B08D57] sm:block" aria-hidden="true"/>
      <span className="hidden uppercase tracking-[.2em] text-[#D0BA98] sm:inline">{atelierPromo.eyebrow}</span>
      <span className="hidden text-[#826D58] sm:inline" aria-hidden="true">·</span>
      <span className="text-[#F7EDDA]">{atelierPromo.message}</span>
      <Link href={atelierPromo.href} className="inline-flex items-center gap-1 whitespace-nowrap border-b border-[#C2A16D]/70 pb-0.5 font-semibold text-[#E6CFA8] transition hover:border-[#F7EDDA] hover:text-white">{atelierPromo.actionLabel}<ArrowUpRight size={12} strokeWidth={1.5}/></Link>
    </div>
  </div>
}
