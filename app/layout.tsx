import type { Metadata } from 'next'
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import { CookielessAnalytics } from '@/components/cookieless-analytics'
import { SiteChrome } from '@/components/site-chrome'
import { AdSenseLoader } from '@/components/adsense-loader'
import { adsenseConfig } from '@/lib/adsense-config'
import { CartProvider } from '@/context/CartContext'
import { FavoritesProvider } from '@/context/FavoritesContext'
import { Toaster } from 'sonner'
import './globals.css'
import { SITE_URL, IS_OFFICIAL_DOMAIN, safeJsonLd } from '@/lib/seo'

// The GA4 web stream is configured in Vercel Production. Google Consent Mode
// defaults to denied before gtag.js loads. The visitor can allow Analytics
// storage via CookielessAnalytics; advertising consent remains denied.
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''
const gaConfigured = /^G-[A-Z0-9]+$/i.test(gaMeasurementId)
const defaultSocialImage = 'https://ouvdzdhpinteofjyccfe.supabase.co/storage/v1/object/public/dyasse-product-images/crochet-soccer-ball-keychain-pattern-football-charm-pdf__01.webp'
const gaBootstrap = gaConfigured ? `
  if (window.location.hostname === 'dyasse.com' || window.location.hostname === 'www.dyasse.com') {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('set', 'allow_google_signals', false);
    window.gtag('set', 'allow_ad_personalization_signals', false);
    window.gtag('js', new Date());
    window.gtag('config', '${gaMeasurementId}', {
      send_page_view: false,
      ...(new URLSearchParams(window.location.search).get('ga_debug') === '1' ? { debug_mode: true } : {})
    });
  }
` : ''

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // Pinterest website-claim code from the seller's verification file.
  other: { 'p:domain_verify': 'a0af1bd1feb8136add284518f1977505', ...(adsenseConfig.clientId ? {'google-adsense-account':adsenseConfig.clientId} : {}) },
  title: { default: 'Crochet PDF Patterns: Keychains, Bags & Accessories | Dyasse Shop', template: '%s | Dyasse Shop' },
  description: 'Shop crochet PDF patterns for miniature keychains, handmade bags, baby booties and accessories. Browse designs, materials and digital downloads.',
  robots: { index: IS_OFFICIAL_DOMAIN, follow: IS_OFFICIAL_DOMAIN },
  openGraph: { type: 'website', url: '/', siteName: 'Dyasse Shop', title: 'Crochet PDF Patterns | Dyasse Shop', description: 'Digital crochet PDF patterns for keychains, bags, baby booties and accessories.', images: [{ url: defaultSocialImage, alt: 'Black and white crochet soccer ball keychain pattern from Dyasse Shop' }] },
  twitter: { card: 'summary_large_image', title: 'Dyasse Shop — Crochet PDF Patterns', description: 'Crochet keychain, bag and baby booties PDF patterns for your next handmade project.', images: [defaultSocialImage] },
}
const contactEmail=process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || 'dyasse@gmail.com'
const officialSocialLinks=['https://www.pinterest.com/TopStor/']
const websiteSchema = {
 '@context': 'https://schema.org',
 '@graph': [
  { '@type':'Organization','@id':SITE_URL+'/#organization',name:'Dyasse Shop',url:SITE_URL,logo:{'@type':'ImageObject',url:SITE_URL+'/icon.svg'},sameAs:officialSocialLinks,contactPoint:{'@type':'ContactPoint',contactType:'customer support',email:contactEmail,url:SITE_URL+'/contact'} },
  { '@type':'WebSite','@id':SITE_URL+'/#website',name:'Dyasse Shop',url:SITE_URL,publisher:{'@id':SITE_URL+'/#organization'},inLanguage:'en' },
 ],
}

const atelierDisplay = Cormorant_Garamond({subsets:['latin'],weight:['400','500','600'],style:['normal','italic'],display:'swap',variable:'--font-atelier-display'})
const atelierBody = Plus_Jakarta_Sans({subsets:['latin'],weight:['400','500','600'],display:'swap',variable:'--font-atelier-body'})

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={atelierDisplay.variable+" "+atelierBody.variable}><body className="min-h-screen bg-background font-sans text-foreground antialiased"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(websiteSchema) }} /><CartProvider><FavoritesProvider><SiteChrome>{children}</SiteChrome><Toaster richColors position="bottom-right"/></FavoritesProvider></CartProvider>{process.env.NODE_ENV === 'production' && <Analytics />}<CookielessAnalytics /><AdSenseLoader/>{gaConfigured && process.env.NODE_ENV === 'production' ? <>
    <Script id="dyasse-ga4-consent-bootstrap" strategy="beforeInteractive">{gaBootstrap}</Script>
    <Script id="dyasse-ga4-script" src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaMeasurementId)}`} strategy="afterInteractive" />
  </> : null}</body></html>
}
