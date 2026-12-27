// Enforce non-disruptive headers immediately. CSP is deliberately report-only
// until PayPal, Supabase, analytics, fonts, redirects and other real integrations
// have been tested in a protected preview. No external reporting endpoint.
const reportOnlyPolicy = [
  "default-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "script-src 'self' 'unsafe-inline' https://*.paypal.com https://*.paypalobjects.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://*.doubleclick.net",
  "style-src 'self' 'unsafe-inline' https://*.paypal.com",
  "img-src 'self' data: blob: https://ouvdzdhpinteofjyccfe.supabase.co https://*.paypal.com https://*.paypalobjects.com https://*.google-analytics.com https://*.googlesyndication.com https://*.doubleclick.net",
  "font-src 'self' data: https://*.paypalobjects.com",
  "connect-src 'self' https://ouvdzdhpinteofjyccfe.supabase.co https://*.paypal.com https://*.paypalobjects.com https://*.google-analytics.com https://www.googletagmanager.com https://*.analytics.google.com https://*.googlesyndication.com https://*.doubleclick.net",
  "frame-src 'self' https://*.paypal.com https://*.paypalobjects.com https://*.doubleclick.net https://*.googlesyndication.com",
  "form-action 'self' https://*.paypal.com https://*.gumroad.com",
  "worker-src 'self' blob:",
].join('; ')

export function dyasseSecurityHeaders() {
  const publicHeaders = [
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    // Never disclose referrer paths or query strings, even to same-origin
    // analytics. Explicit, known-source UTM checkout links still work.
    { key: 'Referrer-Policy', value: 'strict-origin' },
    // Do not restrict the payment feature; the legitimate payment SDK may use it.
    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), usb=(), browsing-topics=()' },
    { key: 'Content-Security-Policy-Report-Only', value: reportOnlyPolicy },
  ]
  const privateRoots = ['account', 'auth', 'api', 'admin', 'support', 'cart', 'checkout', 'download', 'favorites', 'go']
  return [
    { source: '/:path*', headers: publicHeaders },
    ...privateRoots.map(root => ({
      source: '/' + root + '/:path*',
      headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }],
    })),
  ]
}
