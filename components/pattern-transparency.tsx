import Link from 'next/link'
import { Info } from 'lucide-react'

const additionalNotes: Record<string, string> = {
  'beginner-reversible-scarf-cowl-knitting-pattern-bundle-pdf-download':
    'The listing describes a simple repeat for the scarf and cowl, while the design previews show prominent cable-like motifs. We have not confirmed that the exact pictured motifs follow from the supplied instructions. If that motif is essential to your project, please ask us before buying.',
}

export function PatternTransparency({slug}: {slug: string}) {
  return <aside aria-label="Pattern and image transparency" className="mt-5 rounded-lg border border-[#D9E7EE] bg-[#F4FAFD] p-4 text-[13px] leading-6 text-[#405969]">
    <div className="flex items-start gap-3">
      <Info size={19} strokeWidth={1.6} className="mt-0.5 shrink-0 text-[#607887]" aria-hidden="true"/>
      <div>
        <p className="font-bold text-[#283A4A]">Know what you are buying</p>
        <p className="mt-1">Our catalog includes AI-generated or edited design previews and AI-generated or AI-assisted pattern instructions. This gallery illustrates the intended design, not proof of a finished sample made from this PDF. A complete physical test of this downloadable edition is not independently documented here.</p>
        <p className="mt-2">Your result depends on the yarn, gauge, materials and construction. If you need a specific feature, size or verified sample, <Link href="/contact" className="font-semibold underline underline-offset-4">ask us before purchasing</Link>.</p>
        {additionalNotes[slug] ? <p className="mt-3 border-t border-[#D9E7EE] pt-3"><strong>Design note:</strong> {additionalNotes[slug]}</p> : null}
        <p className="mt-2"><Link href="/about#how-to-choose-dyasse" className="underline underline-offset-4">Our review process</Link>{' · '}<Link href="/refund-policy" className="underline underline-offset-4">Corrections and refunds</Link></p>
      </div>
    </div>
  </aside>
}
