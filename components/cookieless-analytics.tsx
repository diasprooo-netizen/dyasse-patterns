'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { isOfficialAnalyticsHost, publicGaPage, publicAnalyticsPath } from '@/lib/public-analytics'

type ConsentChoice = 'loading' | 'unset' | 'allowed' | 'denied'
type GtagWindow = Window & {
  gtag?: (...args: unknown[]) => void
  dataLayer?: unknown[]
}

const CONSENT_KEY = 'dyasse-analytics-consent-v2'
const LEGACY_CONSENT_KEY = 'dyasse-analytics-consent-v1'
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ''
// The owner must disable GA4 Enhanced Measurement in the web stream and
// check real network events before enabling manual mode. send_page_view
// alone cannot suppress its automatic SPA history events.
const manualModeEnabled = process.env.NODE_ENV === 'production' &&
  process.env.NEXT_PUBLIC_GA4_MANUAL_MODE_CONFIRMED === 'true' &&
  /^G-[A-Z0-9]+$/i.test(measurementId)
const CONSENT_FLAGS = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' } as const

function onOfficialSite() {
  return isOfficialAnalyticsHost(window.location.hostname)
}

function disableGoogleTag() {
  if (!measurementId) return
  Object.assign(window, { [`ga-disable-${measurementId}`]: true })
}

function sendPublicPage(page: NonNullable<ReturnType<typeof publicGaPage>>) {
  if (!manualModeEnabled || !onOfficialSite()) return
  const w = window as GtagWindow
  Object.assign(w, { [`ga-disable-${measurementId}`]: false })

  if (!w.gtag) {
    w.dataLayer = w.dataLayer || []
    // Match Google's supported gtag argument-queue interface.
    w.gtag = function () { w.dataLayer!.push(arguments) }
    w.gtag('consent', 'default', { analytics_storage: 'denied', ...CONSENT_FLAGS })
    w.gtag('set', 'allow_google_signals', false)
    w.gtag('set', 'allow_ad_personalization_signals', false)
    w.gtag('set', { page_location: page.page_location, page_path: page.page_path,
      page_referrer: page.page_referrer, page_title: page.page_title })
    w.gtag('consent', 'update', { analytics_storage: 'granted', ...CONSENT_FLAGS })
    w.gtag('js', new Date())
    w.gtag('config', measurementId, { send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, page_location: page.page_location,
      page_referrer: page.page_referrer, page_title: page.page_title })
    const script = document.createElement('script')
    script.id = 'dyasse-ga4-manual'
    script.async = true
    script.referrerPolicy = 'no-referrer'
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId)
    document.head.appendChild(script)
  } else {
    w.gtag('consent', 'update', { analytics_storage: 'granted', ...CONSENT_FLAGS })
    w.gtag('set', { page_location: page.page_location, page_path: page.page_path,
      page_referrer: page.page_referrer, page_title: page.page_title })
  }

  w.gtag('event', 'page_view', { send_to: measurementId, ...page })
}

/** Basic opt-in: no GA script before consent or without confirmed manual mode.
 * Only explicit public paths receive pageviews. Account, checkout, support,
 * download, admin and unrecognized routes suppress the tag. */
export function CookielessAnalytics() {
  const [choice, setChoice] = useState<ConsentChoice>('loading')
  const [editing, setEditing] = useState(false)
  const pathname = usePathname()
  const previousPage = useRef<string | null>(null)
  const consentRef = useRef<ConsentChoice>('loading')

  useEffect(() => {
    if (!onOfficialSite()) return

    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(CONSENT_KEY)
      window.localStorage.removeItem(LEGACY_CONSENT_KEY)
    } catch {}
    const initial: ConsentChoice = stored === 'allowed' ? 'allowed' : stored === 'denied' ? 'denied' : 'unset'
    consentRef.current = initial
    if (initial !== 'allowed') disableGoogleTag()
    setChoice(initial)

    const openPreferences = () => setEditing(true)
    window.addEventListener('dyasse:analytics-preferences', openPreferences)
    // Disable measurement immediately when another tab revokes consent.
    const storageChange = (event: StorageEvent) => {
      if (event.key !== CONSENT_KEY && event.key !== null) return
      const next: ConsentChoice = event.newValue === 'allowed' ? 'allowed'
        : event.newValue === 'denied' ? 'denied' : 'unset'
      consentRef.current = next
      if (next !== 'allowed') { disableGoogleTag(); previousPage.current = null }
      setChoice(next)
    }
    window.addEventListener('storage', storageChange)
    return () => {
      window.removeEventListener('dyasse:analytics-preferences', openPreferences)
      window.removeEventListener('storage', storageChange)
      disableGoogleTag()
    }
  }, [])

  useEffect(() => {
    if (!onOfficialSite() || !manualModeEnabled || consentRef.current !== 'allowed'
        || choice !== 'allowed' || !publicAnalyticsPath(pathname)) {
      disableGoogleTag()
      previousPage.current = null
      return
    }
    const page = publicGaPage(window.location.href, previousPage.current ? '' : document.referrer)
    if (!page) { disableGoogleTag(); previousPage.current = null; return }
    // Query-only navigation is intentionally not a new tracked page.
    if (previousPage.current === page.page_path) return
    previousPage.current = page.page_path
    sendPublicPage(page)
  }, [choice, pathname])

  function choose(allow: boolean) {
    if (!onOfficialSite()) return
    const next = allow ? 'allowed' : 'denied'
    consentRef.current = next
    if (!allow) {
      disableGoogleTag()
      previousPage.current = null
      // With the destination disabled, update an existing consent queue only.
      ;(window as GtagWindow).gtag?.('consent', 'update', { analytics_storage: 'denied', ...CONSENT_FLAGS })
    }
    try { window.localStorage.setItem(CONSENT_KEY, next) } catch {}
    setChoice(next)
    setEditing(false)
  }

  if (choice === 'loading' || (!editing && choice !== 'unset')) return null

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-label="Optional website analytics preferences"
      className="fixed inset-x-3 bottom-3 z-[110] mx-auto max-w-[810px] rounded-2xl border border-[#BFD9E8] bg-white p-5 text-[#20364B] shadow-[0_14px_50px_rgba(25,47,67,.2)] sm:inset-x-6 sm:p-6"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="max-w-xl">
          <h2 className="text-sm font-bold">Help us understand visits to Dyasse Shop</h2>
          <p className="mt-2 text-xs leading-6 text-[#536879]">
            Optional Google Analytics cookies, when enabled, help count visits to public storefront pages.
            We do not use advertising cookies. You can decline and keep browsing normally.
            {' '}<a className="font-semibold underline underline-offset-2" href="/privacy">Privacy details</a>.
          </p>
        </div>
        <div className="flex w-full shrink-0 gap-2 sm:w-auto">
          <button type="button" onClick={() => choose(false)}
            className="min-h-11 flex-1 rounded-full border border-[#C4D8E4] bg-white px-4 py-2 text-xs font-semibold text-[#354D61] sm:flex-none">
            Decline
          </button>
          <button type="button" onClick={() => choose(true)}
            className="min-h-11 flex-1 rounded-full bg-[#284D67] px-4 py-2 text-xs font-semibold text-white sm:flex-none">
            Allow analytics
          </button>
        </div>
      </div>
    </section>
  )
}

export function AnalyticsPreferencesButton() {
  return (
    <button type="button"
      className="text-sm font-semibold text-[#80543e] underline underline-offset-4"
      onClick={() => window.dispatchEvent(new Event('dyasse:analytics-preferences'))}>
      Manage analytics preferences
    </button>
  )
}
