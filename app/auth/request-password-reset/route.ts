import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { AUTH_ORIGIN, allowedNext, authResponse, originMatches, readAuthForm } from '@/lib/auth-navigation'
import { RECOVERY_PENDING_COOKIE, recoverySecret, readPending, makePending, setPending, clearGrant } from '@/lib/auth-recovery'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export async function POST(request: NextRequest) {
  if (!originMatches(request)) return authResponse(new NextResponse('Forbidden', { status: 403 }))
  const form = await readAuthForm(request)
  if (!form) return authResponse(new NextResponse('Invalid request', { status: 400 }))
  const next = allowedNext(form.get('next'))
  const location = new URL('/account/forgot-password', request.url)
  location.searchParams.set('next', next)
  // Same response for existing/unregistered email and provider error.
  location.searchParams.set('status', 'sent')
  const response = authResponse(NextResponse.redirect(location, { status: 303 }))
  const email = String(form.get('email') || '').trim().toLowerCase()
  const secret = recoverySecret()
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || form.get('website')) {
    location.searchParams.set('status', 'invalid')
    return authResponse(NextResponse.redirect(location, { status: 303 }))
  }
  // PKCE verifier cookies belong to the browser which requested the reset.
  // Never initiate email/password reset from a preview or alternate host.
  if (request.nextUrl.origin !== AUTH_ORIGIN || !secret) {
    location.searchParams.set('status', 'unavailable')
    return authResponse(NextResponse.redirect(location, { status: 303 }))
  }
  const previous = readPending(request.cookies.get(RECOVERY_PENDING_COOKIE)?.value, secret)
  // Prevent accidental repeat sends. Supabase enforces provider-side rate
  // limits independently (a browser cookie is not a global rate limiter).
  if (previous && Date.now() - previous.issued < 60_000) return response

  // Set a short-lived signed pending marker regardless of account existence.
  // A successful callback needs this marker + PKCE + verified provider user.
  setPending(response.cookies, makePending(email, next, secret))
  clearGrant(response.cookies)
  try {
    const db = await createClient()
    await db.auth.resetPasswordForEmail(email, {
      redirectTo: AUTH_ORIGIN + '/auth/recovery-callback',
    })
  } catch { /* Generic response: never disclose account existence or provider errors. */ }
  return response
}
