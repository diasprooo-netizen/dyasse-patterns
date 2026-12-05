/**
 * Centralized, fail-closed AdSense configuration.
 * NOTE: This config enables technical readiness, NOT approval or guaranteed revenue.
 * Google CMP must be published and applicable consent requirements met before
 * enabling ad scripts. /ads.txt also requires the server-side pub-ID env var.
 */
const clientId=(process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID||'').trim()
const cmpReady=process.env.NEXT_PUBLIC_ADSENSE_CMP_READY==='true'
const envEnabled=process.env.NEXT_PUBLIC_ADSENSE_ENABLED==='true'

export const adsenseConfig={
 clientId:/^ca-pub-\d{16}$/.test(clientId)?clientId:null,
 enabled:envEnabled && cmpReady && /^ca-pub-\d{16}$/.test(clientId),
 cmpReady,
 requested:envEnabled,
 articleSlot:/^\d{5,25}$/.test(process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE||'')
   ?process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE!:null,
 footerSlot:/^\d{5,25}$/.test(process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER||'')
   ?process.env.NEXT_PUBLIC_ADSENSE_SLOT_FOOTER!:null,
} as const

export function adsAllowedPath(pathname:string){
 if(pathname.startsWith('/guides/')&&/^[a-z0-9-]+$/.test(pathname.slice(8)))return true
 return /^\/academy\/(?:crochet|knitting)\/lessons\/(?:tools-and-yarn|slip-knot-and-chain|single-crochet-rows|needles-yarn-and-tension|cast-on-basics|knit-stitch-garter)$/.test(pathname)
}
