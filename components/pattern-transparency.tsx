import Link from 'next/link'
import { Info } from 'lucide-react'

const additionalNotes: Record<string, string> = {
  "crochet-clutch-bag-pattern-pdf-metallic-purple-flex-frame-purse-braided-strap-handbag-tutorial":
    "The current 10-page edition contains written instructions and diagrams or tables, not step-by-step photographs. Frame fit and finished opening require a sample check.",
  "cable-knit-scarf-pattern-pdf-easy-textured-winter-scarf":
    "The cover describes the design as reversible; the reverse face is not independently verified. If identical front and back cable texture is essential, wait for a confirmed sample.",
  "crochet-baby-booties-pattern-pdf-mary-jane-t-bar-shoe-tutorial-digital-download":
    "The image depicts decorative bows and jewel-like centers. Do not attach detachable decorative hardware to an infant-wear item; follow the purchased yarn construction instructions.",

  "beaded-flap-bag-pattern-pdf-structured-black-purse-tutorial":
    "The current edition contains an inconsistent bead-quantity calculation. The stated quantities and dimensions need a corrected RAW-unit count and sample. We recommend waiting for confirmation before buying supplies or relying on the finished size.",
  "crochet-baby-sandals-pattern-pdf-teddy-bear-double-sole-tutorial":
    "The current sole instructions have conflicting stitch totals across sizes. This edition needs corrected instructions and a fit test before making a wearable sample. We recommend waiting for the correction before buying. Hard or detachable decorative parts are not for infant wear.",
  "easy-cowl-knitting-pattern-pdf-beginner-one-stitch-repeat-neck-warmer-quick-gift-project":
    "The current repeat and gauge do not establish the pictured texture or stated circumference. We recommend waiting for the corrected edition before buying for a specific fit.",
  "crochet-bucket-bag-pattern-pearl-strap-drawstring-purse-pdf-download":
    "The current PDF contains inconsistent circumference and base measurements. The finished opening and strap load need sample verification. Do not rely on the stated finished size before correction.",
  "cable-knit-headband-pattern-pdf-advanced-saxon-braid-ear-warmer":
    "The current PDF uses separate front and back cable crossings. The interwoven braid pictured and final fit are not confirmed by the current instructions. We recommend waiting for the corrected edition if that braid is essential.",
  "twist-headband-knitting-pattern-pdf-ribbed-ear-warmer-for-beginners":
    "The current PDF uses a 1 × 1 rib. Its strip length is not the head circumference; check the seam method and fit before choosing your size.",
  "crochet-baby-sandals-pattern-red-beige-braided-toe-shoes-pdf-download":
    "The original instructions specify small buttons. They are appropriate only for a decorative display sample, not infant wear. A yarn-only closure needs a separate fit check.",
  "crochet-baby-booties-pattern-pdf-rainbow-toe-prewalker-shoes-lace-tie-newborn-tutorial":
    "The current original design specifies long lace ties for decorative/display use. Do not make a wearable infant version from this finish without a separately tested safe closure.",
  "baby-mary-jane-espadrille-booties-crochet-pattern-pdf-summer-baby-shoes-heart-charm-0-6m":
    "The preview shows gold-colored heart hardware for off-body display only. The current corrected infant-wear instructions call for a fixed sewn strap and embroidered yarn heart.",
  "crochet-soccer-ball-keychain-pattern-football-charm-pdf":
    "The current instructions specify 12 pentagons and 20 hexagons. The finished diameter depends on the joined motif size and needs sample measurement; the listing does not guarantee an exact ball diameter.",
  "cable-knit-hat-pattern-pdf-textured-beanie-with-ribbed-brim":
    "This is one adult beanie PDF, not a three-hat pattern set. Check the cable swatch and finished head fit.",

  'watermelon-baby-mary-jane-crochet-pattern-03-month-prewalker-shoes-pdf':
    'The preview shows button-like fastenings. The current corrected PDF uses sewn yarn straps and embroidered seeds, not detachable buttons. Follow the PDF rather than the illustrated fastening.',
  'crochet-baby-mary-jane-shoes-pattern-pdf-flower-baby-booties-tutorial':
    'Some previews show bead- or button-like decorations. The current corrected PDF uses yarn-only finishing for the infant-wear design; do not add detachable hardware to reproduce the preview.',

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
