/**
 * Future editorial ad slot. NOT an advertisement, ad loader, offerwall or CMP.
 * No slot and no third-party script is rendered until separately enabled by
 * the owner after AdSense approval AND a certified TCF CMP review.
 */
export function AdSenseReadyPlacement({placement}:{placement:'guide-mid'|'guide-end'|'academy-mid'}){
 const publisher=process.env.ADSENSE_PUBLISHER_ID
 const approved=process.env.ADSENSE_APPROVED==='true'
 const cmpReady=process.env.ADSENSE_CMP_READY==='true'
 const slotEnabled=process.env.ADSENSE_PLACEHOLDERS_ENABLED==='true'
 if(!approved||!cmpReady||!slotEnabled||!/^pub-[0-9]{16}$/.test(publisher||''))return null
 // Intentionally contains NO ad implementation, because a verified slot,
 // account and region-specific CMP consent have not been connected.
 return <aside aria-label="Advertisement placement reserved" data-future-ad-placement={placement} className="mx-auto my-12 min-h-[250px] max-w-3xl rounded-lg border border-dashed border-[#DCD7CF] bg-[#F9F7F2] p-4 text-center text-xs text-[#807A71]">
  <p>Reserved advertising placement — no advertising is served here yet.</p>
 </aside>
}
