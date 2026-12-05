import type { ProGuide } from '@/lib/pro-craft-guide-type'
import { crochetHookSizeGuide } from '@/lib/pro-craft-guides/crochet-hook-size-chart'
import { crochetTermsGuide } from '@/lib/pro-craft-guides/us-vs-uk-crochet-terms'
import { yarnWeightGuide } from '@/lib/pro-craft-guides/yarn-weight-and-yardage-guide'
import { amigurumiGuide } from '@/lib/pro-craft-guides/amigurumi-for-beginners'
import { gaugeSwatchGuide } from '@/lib/pro-craft-guides/how-to-gauge-swatch-crochet-knitting'
import { beadedBagGuide } from '@/lib/pro-craft-guides/beaded-crochet-bag-basics'
import { crochetCareGuide } from '@/lib/pro-craft-guides/crochet-care-washing-blocking-guide'
const guides:ProGuide[]=[crochetHookSizeGuide,crochetTermsGuide,yarnWeightGuide,amigurumiGuide,gaugeSwatchGuide,beadedBagGuide,crochetCareGuide]
export const extraGuides:Record<string,ProGuide>=Object.fromEntries(guides.map(guide=>[guide.slug,guide]))
export const extraGuideSlugs=guides.map(guide=>guide.slug)
