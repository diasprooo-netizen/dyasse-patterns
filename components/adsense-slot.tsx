'use client'
import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { adsenseConfig,adsAllowedPath } from '@/lib/adsense-config'

export function AdSenseSlot({placement}:{placement:'guide-mid'|'guide-end'|'academy-mid'|'footer'}){
 const pathname=usePathname()
 const slot=placement==='footer'?adsenseConfig.footerSlot:adsenseConfig.articleSlot
 const ref=useRef<HTMLModElement>(null)
 const allowed=adsenseConfig.enabled&&adsenseConfig.clientId&&slot&&adsAllowedPath(pathname)
 useEffect(()=>{
  if(!allowed||!ref.current)return
  try {
   const w=window as typeof window & {adsbygoogle?:Record<string,unknown>[]}
   w.adsbygoogle=w.adsbygoogle||[]
   w.adsbygoogle.push({})
  }catch {
   // Browser extensions and invalid AdSense account state can prevent filling;
   // never interrupt lesson content or log user data.
  }
 },[allowed,pathname,slot])
 // No empty placeholder, shift or label while ads are disabled/unconfigured.
 if(!allowed)return null
 return <aside aria-label="Advertisement" className="my-10 w-full overflow-hidden border-y border-[#E2DCD2] py-5">
  <p className="mb-4 text-center text-[10px] font-medium uppercase tracking-[.2em] text-[#867C70]">Advertisement</p>
  <ins ref={ref} className="adsbygoogle block min-h-[250px] w-full"
    style={{display:'block',minHeight:250}}
    data-ad-client={adsenseConfig.clientId!} data-ad-slot={slot!}
    data-ad-format="auto" data-full-width-responsive="true"/>
 </aside>
}
