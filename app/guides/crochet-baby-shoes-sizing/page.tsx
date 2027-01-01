import type { Metadata } from 'next'
import { EditorialGuide, type GuideLink, type GuideSection } from '@/components/editorial-guide'

export const metadata: Metadata = {
  title: 'Crochet Baby Shoe Sizing & Gauge',
  description: "How to approach crochet baby booties and prewalker shoe PDF patterns: read the size range, check gauge and take care with straps and decorations.",
  alternates: { canonical: '/guides/crochet-baby-shoes-sizing' },
  openGraph: { type: 'article', title: "Crochet Baby Shoes: Sizing, Gauge & Safety Before You Start", description: "How to approach crochet baby booties and prewalker shoe PDF patterns: read the size range, check gauge and take care with straps and decorations.", url: '/guides/crochet-baby-shoes-sizing' },
}
const sections: GuideSection[] = [
  {
    "title": "Age ranges are a starting point, not a measurement",
    "paragraphs": [
      "Crochet baby-shoe patterns often describe an intended age range, but babies of the same age do not always have the same foot length. If you are making a gift, seek a current foot measurement where possible, then compare it with the finished dimensions provided in the actual pattern.",
      "The Watermelon Mary Jane PDF is a one-size 0–3 month prewalker design. Its target sole is 9.5 × 5 cm and the target heel height is about 4.5 cm. These are pattern targets, not measured results or a guarantee of fit; compare the completed sole with the intended foot measurement."
    ]
  },
  {
    "title": "Check the sole and the gauge first",
    "paragraphs": [
      "The sole provides the foundation for the width and length of a crocheted prewalker shoe. If you change yarn thickness or hook size, the sole dimensions can change even if you follow the same stitch counts. Gauge and tension are therefore especially important with small footwear.",
      "For the Watermelon design, the PDF specifies 24 single crochet stitches × 26 rows per 10 × 10 cm, lightly blocked, using DK cotton or cotton blend and a 2.5 mm hook or the size needed to obtain gauge. Check the sole after Round 3 and compare both soles before shaping the uppers. The PDF asks you to remake an incorrect sole rather than add arbitrary stitches."
    ]
  },
  {
    "title": "Understand sewn straps and decorative details",
    "paragraphs": [
      "The Watermelon Mary Jane PDF uses a coral upper, green and white rind details and five embroidered seeds per shoe. Its three-row yarn strap is sewn at both ends; the pattern does not use a buttonhole or detachable button. Some design previews show button-like accents; they illustrate the intended look, not the actual fastening or a tested sample.",
      "For this design, use yarn-only finishing: no buttons, beads, charms, metal parts, ties or loose cords. Check the opening on a soft measuring form before securing the strap and inspect the finished pair for loose threads or tightness. If it cannot slide on and off without force, do not use it on an infant. Remove decorative booties for sleep. This pattern is not a safety certification or walking footwear."
    ]
  },
  {
    "title": "Before you buy the PDF or start crocheting",
    "paragraphs": [
      "Read the product description to confirm you are purchasing digital instructions rather than finished shoes. Check the required yarn, hook and finishing materials, along with terminology and construction method. For a gift, also check whether the recipient wants prewalker footwear and whether the finished style suits their needs."
    ],
    "bullets": [
      "Confirm the intended age range and any finished dimensions shown for the design.",
      "Measure and compare the first sole before making the second shoe.",
      "For Watermelon, verify the sewn strap and flush embroidery; omit detachable hardware.",
      "Follow the pattern's own gauge, stitch counts and assembly order."
    ]
  },
  {
    "title": "Where to find the right instructions",
    "paragraphs": [
      "The Dyasse Shop baby-footwear collection links to the currently released digital pattern. For help with US crochet terminology, turning rows and increases, the free crochet-pattern reading guide explains the basics before you begin."
    ]
  }
]
const related: GuideLink[] = [
  {
    "href": "/collections/baby-shoes",
    "label": "Crochet baby shoes patterns",
    "context": "View the currently available prewalker PDF pattern."
  },
  {
    "href": "/product/watermelon-baby-mary-jane-crochet-pattern-03-month-prewalker-shoes-pdf",
    "label": "Watermelon Mary Jane PDF",
    "context": "0–3 month design, target sole 9.5 × 5 cm, sewn yarn straps and seed embroidery; no detachable buttons."
  },
  {
    "href": "/guides/crochet-patterns-for-beginners",
    "label": "Crochet abbreviations guide",
    "context": "Learn to follow stitch counts and common US crochet terms."
  }
]

export default function GuidePage() {
  return <EditorialGuide slug="crochet-baby-shoes-sizing" title="Crochet Baby Shoes: Sizing, Gauge & Safety Before You Start" description="How to approach crochet baby booties and prewalker shoe PDF patterns: read the size range, check gauge and take care with straps and decorations." eyebrow="BABY SHOE PATTERN GUIDE" sections={sections} related={related}/>
}
