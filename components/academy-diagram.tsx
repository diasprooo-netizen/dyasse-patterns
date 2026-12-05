import type { DiagramKind } from '@/lib/academy-course'

type Props={kind:DiagramKind;caption?:string;colour?:string}
export function AcademyDiagram({kind,caption,colour='#87536D'}:Props){
 const knit=['knit','purl','rib','cable','lace'].includes(kind)
 const circular=['rounds','granny','increase'].includes(kind)
 const labels:Record<DiagramKind,string>={
 materials:'Understanding tools and yarn',chain:'Foundation chain / V-shaped loops',single:'Single crochet / two loops on hook',double:'Double crochet / two pull-through stages',
 rounds:'Working in rounds / mark the first stitch',increase:'Count increases and decreases',granny:'Corner spaces and joined motifs',
 gauge:'Measure a central area, not the swatch edges',knit:'Live stitches on two needles',purl:'Bring yarn to front for a purl stitch',
 rib:'Alternating knit and purl columns',cable:'Cable stitches held across a panel',lace:'Planned yarn-over holes and decreases',finish:'Even edging and secured yarn tails'}
 return <figure className="overflow-hidden rounded-[26px] border border-[#E3D9D0] bg-[#FBF8F3]">
  <svg viewBox="0 0 760 350" role="img" aria-label={caption||labels[kind]} className="block h-auto w-full">
    <defs>
      <pattern id="academy-paper" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M0 24H24M24 0V24" fill="none" stroke="#EAE4DB" strokeWidth="0.45"/>
      </pattern>
      <marker id="academy-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0L10 5L0 10Z" fill={colour}/>
      </marker>
    </defs>
    <rect width="760" height="350" rx="12" fill="#FBF8F3"/>
    <rect x="18" y="18" width="724" height="314" rx="18" fill="url(#academy-paper)" stroke="#E8DFD4"/>
    <text x="50" y="61" fill="#7F746B" fontSize="15" fontWeight="700" letterSpacing="2">STITCH STUDY • DYASSE ACADEMY</text>
    {kind==='materials'?<>
      <path d="M125 160Q210 80 300 170T460 176" fill="none" stroke={colour} strokeWidth="10" strokeLinecap="round"/>
      <path d="M415 121L625 225" fill="none" stroke="#BB8E6C" strokeWidth="18" strokeLinecap="round"/>
      <path d="M412 122Q385 107 382 137" fill="none" stroke="#BB8E6C" strokeWidth="18" strokeLinecap="round"/>
      <circle cx="170" cy="216" r="63" fill="none" stroke={colour} strokeWidth="9" strokeDasharray="26 5"/>
      <text x="148" y="302" fill="#62584D" fontSize="17">yarn</text><text x="526" y="278" fill="#62584D" fontSize="17">hook / needle</text>
    </>:null}
    {['chain','single','double','finish'].includes(kind)?<>
      {Array.from({length:8},(_,i)=><g key={i} transform={`translate(${78+i*72} 176)`}>
        <path d="M-22 -12Q0 -46 21 -13Q25 0 0 20Q-22 4 -22 -12Z" fill="none" stroke={colour} strokeWidth="8" strokeLinecap="round"/>
        {kind!=='chain'?<path d="M-16 21Q0 48 18 21" fill="none" stroke="#C18B75" strokeWidth="6"/>:null}
      </g>)}
      <path d="M62 180Q80 245 138 229Q209 215 244 265" fill="none" stroke={colour} strokeWidth="6" strokeLinecap="round"/>
      <path d="M489 102L607 146" fill="none" stroke="#AC826A" strokeWidth="13" strokeLinecap="round"/>
      <path d="M511 120Q468 120 472 150" fill="none" stroke="#AC826A" strokeWidth="13" strokeLinecap="round"/>
      <text x="88" y="296" fill="#736D66" fontSize="17">1</text><text x="164" y="296" fill="#736D66" fontSize="17">2</text><text x="238" y="296" fill="#736D66" fontSize="17">3</text><text x="628" y="167" fill="#736D66" fontSize="17">hook</text>
    </>:null}
    {circular?<g transform="translate(380 195)">
      {[120,94,64,34].map((r,i)=><circle key={r} r={r} stroke={i===0?colour:i===1?'#C78F77':'#9CA79C'} strokeWidth={i===0?8:6} fill="none" strokeDasharray={i===0?'20 8':undefined}/>)}
      {kind==='granny'?<rect x="-103" y="-103" width="206" height="206" rx="8" fill="none" stroke={colour} strokeWidth="9"/>:null}
      <path d="M145 0L188 -26" stroke={colour} strokeWidth="3" markerEnd="url(#academy-arrow)"/>
      <text x="175" y="-50" fontSize="16" fill="#76685B">start marker</text>
      <text x="-13" y="6" fontSize="24" fill="#806F62">1</text>
    </g>:null}
    {kind==='gauge'?<>
      {Array.from({length:8},(_,r)=>Array.from({length:12},(_,c)=><path key={r+'-'+c} d={`M${120+c*40} ${101+r*25}q18 -22 35 0q-17 20 -35 0Z`} fill="none" stroke="#A07A81" strokeWidth="3.3"/>))}
      <rect x="193" y="130" width="292" height="143" rx="2" fill="none" stroke={colour} strokeDasharray="12 8" strokeWidth="4"/>
      <path d="M193 285H485" stroke={colour} strokeWidth="3" markerEnd="url(#academy-arrow)"/>
      <text x="288" y="314" fontSize="17" fill="#63554E">measure here</text>
    </>:null}
    {knit?<g>
      {Array.from({length:11},(_,i)=><path key={i} d={`M${94+i*52} 136Q${105+i*52} 80 ${123+i*52} 140Q${128+i*52} 172 ${104+i*52} 214Q${91+i*52} 231 ${94+i*52} 259`} fill="none" stroke={i%2===0?colour:'#B4867F'} strokeWidth="7" strokeLinecap="round"/>)}
      <path d="M75 120L686 120" stroke="#BF956B" strokeWidth="12" strokeLinecap="round"/>
      <path d="M89 270L688 270" stroke="#BF956B" strokeWidth="7" strokeLinecap="round"/>
      {kind==='cable'?<path d="M235 215C265 135 340 210 365 142S465 150 490 214" fill="none" stroke="#526D61" strokeWidth="8"/>:null}
      {kind==='lace'?<>{[245,352,458].map(x=><circle key={x} cx={x} cy="205" r="16" fill="#FBF8F3" stroke={colour} strokeWidth="5"/>)}</>:null}
      <text x="130" y="308" fill="#6E6358" fontSize="17">live stitches</text>
      <text x="542" y="94" fill="#6E6358" fontSize="16">needle</text>
    </g>:null}
  </svg>
  <figcaption className="border-t border-[#E9DED4] px-6 py-4 text-sm leading-6 text-[#70625B]">{caption||labels[kind]} <span className="text-[#A39384]">· Schematic illustration, not a measured pattern chart</span></figcaption>
 </figure>
}
