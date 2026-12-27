import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { AUTH_ORIGIN, authResponse } from '@/lib/auth-navigation'
import {
  RECOVERY_PENDING_COOKIE, recoverySecret, readPending, makeGrant,
  emailFingerprint, isRecoveryExchange, verifiedSessionId, clearRecoveryCookies, setGrant,
} from '@/lib/auth-recovery'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
export async function GET(request: NextRequest) {
  const failure = () => {
    const response = authResponse(NextResponse.redirect(new URL('/account/forgot-password?status=expired', request.url), { status: 303 }))
    clearRecoveryCookies(response.cookies)
    return response
  }
  if (request.nextUrl.origin !== AUTH_ORIGIN) return failure()
  const secret = recoverySecret()
  if (!secret) return failure()
  const pending = readPending(request.cookies.get(RECOVERY_PENDING_COOKIE)?.value, secret)
  const code = request.nextUrl.searchParams.get('code')
  if (!pending || !code || !/^[A-Za-z0-9_-]{8,800}$/.test(code)) return failure()
  let db: Awaited<ReturnType<typeof createClient>> | undefined
  let exchanged = false
  try {
    db = await createClient()
    const { data, error } = await db.auth.exchangeCodeForSession(code)
    if (error || !data.session || !data.user) return failure()
    exchanged = true

    // Require a recovery-marked exchange, not a generic sign-in callback.
    // Verify the returned access token with the provider and compare against
    // the signed pending identity, then bind the grant to this session ID.
    const token = data.session.access_token
    const { data: { user }, error: userError } = await db.auth.getUser(token)
    if (!isRecoveryExchange(data) || userError || !user?.email ||
        user.id !== data.user.id || emailFingerprint(user.email, secret) !== pending.emailHash) {
      await db.auth.signOut({ scope: 'local' }).catch(() => undefined)
      return failure()
    }
    const sessionId = verifiedSessionId(token, user.id)
    const grant = sessionId ? makeGrant(user.id, sessionId, pending.next, secret) : null
    if (!grant) {
      await db.auth.signOut({ scope: 'local' }).catch(() => undefined)
      return failure()
    }
    const response = authResponse(NextResponse.redirect(new URL('/account/reset-password', request.url), { status: 303 }))
    clearRecoveryCookies(response.cookies)
    setGrant(response.cookies, grant)
    return response
  } catch {
    if (exchanged && db) await db.auth.signOut({ scope: 'local' }).catch(() => undefined)
    return failure()
  }
}
