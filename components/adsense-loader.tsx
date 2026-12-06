'use client'
import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { adsenseConfig,adsAllowedPath } from '@/lib/adsense-config'

/**
 * Opt-in script only on allowed educational routes, never checkout, account,
 * privacy, 404, purchase pages or member-only lessons. Auto ads must also be
 * restricted in the AdSense dashboard to avoid unwanted placements.
 */
export function AdSenseLoader(){
 const pathname=usePathname()
 if(!adsenseConfig.enabled||!adsenseConfig.clientId||!adsAllowedPath(pathname))return null
 return <Script id="dyasse-adsense-script" strategy="afterInteractive" async
  src={'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+adsenseConfig.clientId}
  crossOrigin="anonymous"/>
}
