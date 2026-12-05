import type { MetadataRoute } from 'next'
import { IS_OFFICIAL_DOMAIN, SITE_URL } from '@/lib/seo'
import { PUBLIC_LESSONS } from '@/lib/academy-public-lessons'
import { academy, lessonHref } from '@/lib/academy-course'

export default function robots(): MetadataRoute.Robots {
  if (!IS_OFFICIAL_DOMAIN) {
    // No indexing of the staging deployment or unlaunched catalog.
    return { rules: [{ userAgent: '*', disallow: '/' }] }
  }
  return {
    rules: [{
      userAgent: '*',
      // Six introductory lessons are explicitly public. All remaining lesson URLs remain blocked.
      allow: ['/',...(['crochet','knitting'] as const).flatMap(c=>PUBLIC_LESSONS[c].map(s=>lessonHref(c,s)))],
      disallow: [
        '/admin', '/account', '/api', '/auth', '/auth-debug',
        '/go', '/cart', '/checkout', '/login', '/products',
        '/favorites', '/studio-preview', '/search',
        '/academy/register', '/academy/complete', '/academy/join', '/academy/welcome',
        ...(['crochet','knitting'] as const).flatMap(c=>academy[c].lessons.filter(l=>!PUBLIC_LESSONS[c].includes(l.slug)).map(l=>lessonHref(c,l.slug))),
      ],
    }],
    sitemap: SITE_URL + '/sitemap.xml',
    host: SITE_URL,
  }
}
