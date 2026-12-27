import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getPublishedProductCards } from '@/lib/products'
import { productDisplayTitle } from '@/lib/seo'

const projectExamples = {
  crochet: [
    {slug:'color-block-crochet-wristlet-keychain-pattern-strap-pdf', note:'A small accessory idea to explore after practising a foundation chain.'},
    {slug:'crochet-pencil-case-pattern-pdf-pastel-cherry-zipper-pouch-tutorial-beginner-friendly', note:'A larger project idea: straight single-crochet fabric and zipper assembly.'},
  ],
  knitting: [
    {slug:'no-curl-knit-headband-pattern-flat-ear-warmer-pdf-for-beginners', note:'A flat garter-stitch project idea once you can knit and count rows.'},
    {slug:'reversible-ribbed-knit-scarf-pattern-pdf-beginner-2-row-repeat-winter-scarf-with-slip-edge', note:'A later project idea to explore when you are ready for ribbing and finishing.'},
  ],
} as const

type Craft = keyof typeof projectExamples

/** Links only to currently published products; nothing is promised as part of a free lesson. */
export async function AcademyPatternLinks({craft,lesson}: {craft?: Craft;lesson?:string}) {
  // The free education must remain accessible if the product catalog has an outage.
  const cards = await getPublishedProductCards().catch(() => [])

  const candidates = craft ? [...projectExamples[craft]] : [...projectExamples.crochet, ...projectExamples.knitting]
  // For single-crochet and garter lessons, surface the most relevant example first.
  if (lesson === 'single-crochet-rows') candidates.reverse()
  const examples = candidates.flatMap(example => {
    const product = cards.find(card => card.slug === example.slug)
    return product ? [{...example, title:productDisplayTitle(product)}] : []
  })
  if (!examples.length) return null
  return <section aria-label="Optional paid pattern examples" className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
    <div className="rounded-2xl border border-[#DED4C9] bg-white p-6 sm:p-8">
      <p className="text-xs font-bold uppercase tracking-[.15em] text-[#87566E]">Optional projects after practising</p>
      <h2 className="mt-3 font-serif text-3xl text-[#293431]">Explore related pattern ideas</h2>
      <p className="mt-3 text-sm leading-7 text-[#655F57]">These are separate paid digital patterns from the Dyasse catalog, not part of the free lessons. Review each PDF’s skill requirements, supplies and design previews before choosing a project.</p>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {examples.map(example => <li key={example.slug} className="rounded-lg border border-[#E2DCD2] p-4">
          <Link href={'/product/'+encodeURIComponent(example.slug)} className="inline-flex items-center gap-2 font-semibold text-[#825367] underline underline-offset-4">{example.title} <ArrowRight size={15} aria-hidden="true"/></Link>
          <p className="mt-2 text-xs leading-6 text-[#655F57]">{example.note}</p>
        </li>)}
      </ul>
    </div>
  </section>
}
