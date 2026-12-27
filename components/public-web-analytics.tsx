'use client'

import { Analytics } from '@vercel/analytics/next'
import { filterPublicAnalyticsEvent } from '@/lib/public-analytics'

export function PublicWebAnalytics() {
  if (process.env.NODE_ENV !== 'production') return null
  return <Analytics beforeSend={filterPublicAnalyticsEvent} />
}
