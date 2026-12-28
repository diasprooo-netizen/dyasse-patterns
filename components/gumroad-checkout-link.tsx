'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { checkoutAttribution, gumroadHandoffPath } from '@/lib/checkout-attribution'

function browserHandoff(slug: string) {
  return gumroadHandoffPath(slug, checkoutAttribution(new URLSearchParams(window.location.search), document.referrer))
}

// Render a normal, untagged anchor in shared static HTML. Resolve campaign
// labels only in the visitor's browser, without cookies, storage or server-side
// searchParams. Native navigation also prevents Next Link prefetch from
// producing a checkout redirect/click before a buyer actually clicks. The
// same-origin policy allows the existing pre-hydration UTM fallback only
// on the first-party /go hop; /go responses suppress external referrers.
export function GumroadCheckoutLink({ slug, className, children }: {
  slug: string; className: string; children: ReactNode
}) {
  const [href, setHref] = useState(() => gumroadHandoffPath(slug))
  useEffect(() => { setHref(browserHandoff(slug)) }, [slug])

  return <a href={href} rel="nofollow sponsored" referrerPolicy="same-origin" className={className}
    onClick={event => { event.currentTarget.href = browserHandoff(slug) }}>
    {children}
  </a>
}
