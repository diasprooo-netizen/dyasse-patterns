import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { AUTH_ORIGIN, authResponse, originMatches, readAuthForm } from '@/lib/auth-navigation'
import { RECOVERY_GRANT_COOKIE, recoverySecret, readGrant, verifyGrantSession, clearRecoveryCookies } from '@/lib/auth-recovery'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export async function POST(request: NextRequest) {
  if (!originMatches(request) || request.nextUrl.origin !== AUTH_ORIGIN)
    return authResponse(new NextResponse('Forbidden', { status: 403 }))
  const expired = () => {
    const response = authResponse(NextResponse.redirect(new URL('/account/forgot-password?status=expired', request.url), { status: 303 }))
    clearRecoveryCookies(response.cookies)
    return response
  }
  const secret = recoverySecret()
  const grant = secret ? readGrant(request.cookies.get(RECOVERY_GRANT_COOKIE)?.value, secret) : null
  if (!grant) return expired()
  const form = await readAuthForm(request)
  if (!form) return authResponse(new NextResponse('Invalid request', { status: 400 }))
  const password = form.get('password') || ''
  const confirm = form.get('confirm') || ''
  const back = (status: string) => authResponse(NextResponse.redirect(new URL('/account/reset-password?status=' + status, request.url), { status: 303 }))
  if (password.length < 8 || password.length > 128 || password !== confirm) return back('invalid')

  try {
    const db = await createClient()
    if (!await verifyGrantSession(db.auth, grant)) return expired()
    const { error } = await db.auth.updateUser({ password })
    if (error) return back('failed')
    // A successful password change revokes refresh sessions when possible.
    // Never retry the update or imply failure if sign-out alone fails.
    try { await db.auth.signOut({ scope: 'global' }) } catch { /* Already changed. */ }
    const location = new URL('/account/login', request.url)
    location.searchParams.set('next', grant.next)
    location.searchParams.set('message', 'password-updated')
    const response = authResponse(NextResponse.redirect(location, { status: 303 }))
    clearRecoveryCookies(response.cookies)
    return response
  } catch { return back('failed') }
}
