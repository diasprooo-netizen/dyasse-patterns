import Link from 'next/link'
import { redirect } from 'next/navigation'
import { academyIdentity } from '@/lib/academy-access'
import { PrintButton } from './print-button'
export const dynamic='force-dynamic'
export const metadata={title:'Dyasse Starter Kit: Two Coaster Patterns',robots:{index:false,follow:false}}

function Chart({knit=false}:{knit?:boolean}){
 const cols=knit?20:18, rows=knit?32:20, s=14, w=cols*s, h=rows*s
 return <svg className="h-auto w-full max-w-[370px]" viewBox={`0 0 ${w+67} ${h+16}`} role="img" aria-label={knit?'Knitting chart: 20 knit stitches across 32 rows, color B on rows 7, 8, 25 and 26.':'Crochet chart: 18 single crochet stitches across 20 rows, back loop only on rows 6 and 16.'}>
 <rect x={26} y={7} width={w} height={h} fill="#fff"/>
 {Array.from({length:rows},(_,index)=>{
  const row=rows-index, y=7+index*s, even=row%2===0
  const special=knit?[7,8,25,26].includes(row):[6,16].includes(row)
  return <g key={row}>
    <rect x={26} y={y} width={w} height={s} fill={special?'#ecddca':'#faf8f3'} stroke="#92928a" strokeWidth=".55"/>
    <text x={even?21:w+32} y={y+10.4} textAnchor={even?'end':'start'} fontSize="9" fill="#172525">{row}</text>
    {knit && <text x={w+52} y={y+10.4} fontSize="9" fill="#172525">{special?'B':'A'}</text>}
    {Array.from({length:cols},(_,col)=><g key={col}><line x1={26+col*s} x2={26+col*s} y1={y} y2={y+s} stroke="#92928a" strokeWidth=".55"/><text x={26+(col+.5)*s} y={y+10.6} fontSize="9" textAnchor="middle" fill="#172525">{knit?'K':special?'B':'×'}</text></g>)}
  </g>
 })}
 </svg>
}
export default async function Patterns(){
 const crochet=await academyIdentity('crochet')
 if(!crochet.user)redirect('/academy/starter-kit')
 const knitting=crochet.verified?null:await academyIdentity('knitting')
 if(!crochet.verified&&!knitting?.verified)redirect('/academy/register?track=crochet')
 return <main className="starter-print bg-[#fcfaf6] text-[#25211f]">
 <div className="starter-paper mx-auto max-w-5xl px-5 py-10 sm:px-10">
 <div className="starter-actions flex flex-wrap items-center justify-between gap-3"><Link href="/academy/starter-kit" className="text-sm underline underline-offset-4">Starter kit overview</Link><PrintButton/></div>
 <p className="mb-2 mt-8 text-xs font-semibold uppercase tracking-[.16em] text-[#755437]">Dyasse Shop · Beginner patterns</p>
 <h1 className="font-serif text-5xl">Two coaster patterns</h1>
 <section className="starter-pattern mt-8 border-t border-[#cdbfaf] pt-5">
 <h2 className="font-serif text-4xl">01. Double-Ridge Coaster</h2>
 <p className="mt-1 text-sm text-[#53483d]">Crochet · US terms · Worked flat</p>
 <div className="starter-columns mt-5 grid gap-6 md:grid-cols-[1.07fr_.93fr]">
 <div className="space-y-3 text-sm leading-7">
 <p><strong>Materials:</strong> Worsted-weight cotton, 4 mm hook, yarn needle and scissors.</p>
 <p><strong>Size target:</strong> About 10 × 10 cm (4 × 4 in) at 18 single crochet stitches and 20 rows per 10 cm. Size varies with tension.</p>
 <p><strong>Abbreviations:</strong> ch = chain; sc = single crochet; BLO = back loop only. Regular sc uses both top loops; for BLO insert the hook only into the loop farther from you.</p>
 <p><strong>Foundation:</strong> Ch 19.</p>
 <ol className="space-y-2">
 <li><strong>Row 1:</strong> Sc in the second ch from the hook and in each remaining ch. (18 sc)</li>
 <li><strong>Rows 2–5:</strong> Ch 1, turn, sc across. (18)</li>
 <li><strong>Row 6:</strong> Ch 1, turn, sc in BLO across. (18)</li>
 <li><strong>Rows 7–15:</strong> Ch 1, turn, sc across. (18)</li>
 <li><strong>Row 16:</strong> Repeat Row 6. (18)</li>
 <li><strong>Rows 17–20:</strong> Ch 1, turn, sc across. (18)</li>
 </ol>
 <p>The turning ch never counts. Make your first sc in the first stitch directly below it.</p>
 <p><strong>Finish:</strong> Cut yarn, pull the tail through the last loop and weave in both ends. Dampen and lay flat to dry.</p>
 </div><div><h3 className="mb-2 font-serif text-2xl">Crochet chart</h3><Chart/><p className="mt-2 text-xs leading-5"><strong>×</strong> = sc. <strong>B</strong> = sc in BLO. Start at the bottom with Row 1. Right-handed: odd rows begin at the right; even rows at the left. Left-handed: reverse the directions. Foundation and turning chains are not charted.</p></div>
 </div></section>
 <section className="starter-pattern starter-next mt-10 border-t border-[#cdbfaf] pt-5">
 <h2 className="font-serif text-4xl">02. Twin-Stripe Coaster</h2>
 <p className="mt-1 text-sm text-[#53483d]">Knitting · Garter stitch · Worked flat</p>
 <div className="starter-columns mt-5 grid gap-6 md:grid-cols-[1.07fr_.93fr]">
 <div className="space-y-3 text-sm leading-7">
 <p><strong>Materials:</strong> Worsted-weight cotton in colors A and B, 4 mm straight or circular needles, yarn needle and scissors. If using circular needles, do not join.</p>
 <p><strong>Size target:</strong> About 10 × 10 cm (4 × 4 in) at 20 stitches and 32 garter rows per 10 cm. Cast-on and bind-off may add slightly to the length.</p>
 <p><strong>Cast on:</strong> With A, cast on 20 stitches.</p>
 <p>Turn at the end of each row. Knit all 20 stitches in every row, on both sides.</p>
 <ul className="space-y-2">
 <li><strong>Rows 1–6:</strong> A. (20)</li>
 <li><strong>Rows 7–8:</strong> B. (20)</li>
 <li><strong>Rows 9–24:</strong> A. (20)</li>
 <li><strong>Rows 25–26:</strong> B. (20)</li>
 <li><strong>Rows 27–32:</strong> A. (20)</li>
 </ul>
 <p>Change color at the start of the row. Cut the outgoing yarn, leaving a tail long enough to weave in. Work the new color from the first stitch; do not knot the colors together.</p>
 <p><strong>Finish:</strong> On the next row bind off knitwise in A without tightening. Weave in the ends. Dampen and lay flat to dry.</p>
 </div><div><h3 className="mb-2 font-serif text-2xl">Knitting chart</h3><Chart knit/><p className="mt-2 text-xs leading-5"><strong>K</strong> = knit on either side. A and B at the right indicate yarn color. Start at Row 1 at the bottom. Odd rows read right to left; even rows left to right. Cast-on and bind-off are not charted.</p></div>
 </div></section>
 <p className="mt-8 text-xs text-[#53483d]">Dyasse Shop · Drink coasters, not heat protection.</p>
 </div></main>
}
