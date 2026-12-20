/** Featured is editorial placement, never a price or scarcity claim. */
export function SaleBadge({ isFeatured }: { isFeatured?: boolean }) {
  if (!isFeatured) return null
  return <span className="rounded-full border border-[#D8A24A]/40 px-3 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#866534]">Featured</span>
}
