import 'server-only'
import { createHmac, timingSafeEqual } from 'node:crypto'
import { allowedNext } from '@/lib/auth-navigation'

export const RECOVERY_PENDING_COOKIE = '__Host-dyasse-recovery-pending'
export const RECOVERY_GRANT_COOKIE = '__Host-dyasse-recovery-grant'
export const PENDING_SECONDS = 30 * 60
export const GRANT_SECONDS = 10 * 60

type Pending = { type: 'pending'; emailHash: string; next: string; issued: number; expires: number }
type Grant = { type: 'grant'; userId: string; sessionId: string; next: string; expires: number }
type Recovery = Pending | Grant

type CookieSink = {
  set: (name: string, value: string, options: {
    path: '/'; secure: true; httpOnly: true; sameSite: 'lax'; maxAge: number
  }) => unknown
}
export function recoverySecret() {
  const key = process.env.DYASSE_AUTH_RECOVERY_SECRET
  // No insecure fallback or public env variable. Use a randomly generated
  // 32-byte-or-longer secret shared by all server instances.
  return typeof key === 'string' && key.length >= 32 ? key : null
}
function sign(data: string, secret: string, purpose: string) {
  return createHmac('sha256', secret).update('dyasse.auth-recovery/v1:' + purpose + '\0' + data).digest('base64url')
}
export function emailFingerprint(email: string, secret: string) {
  return sign(email.trim().toLowerCase(), secret, 'email')
}
function seal(payload: Recovery, secret: string) {
  const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url')
  return body + '.' + sign(body, secret, 'cookie')
}
function unseal(value: string | undefined, secret: string, now: number): Recovery | null {
  if (!value || value.length > 4096 || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]{43}$/.test(value)) return null
  const [body, signature] = value.split('.')
  const expected = sign(body, secret, 'cookie')
  if (!timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) return null
  try {
    const p: unknown = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'))
    if (!p || typeof p !== 'object' || !('type' in p) || !('expires' in p) || !('next' in p) ||
        typeof p.expires !== 'number' || !Number.isSafeInteger(p.expires) || p.expires <= now ||
        typeof p.next !== 'string' || allowedNext(p.next) !== p.next) return null
    if (p.type === 'pending' && 'emailHash' in p && 'issued' in p &&
        typeof p.emailHash === 'string' && /^[A-Za-z0-9_-]{43}$/.test(p.emailHash) &&
        typeof p.issued === 'number' && Number.isSafeInteger(p.issued) && p.issued <= now &&
        p.expires - p.issued === PENDING_SECONDS * 1000)
      return { type: 'pending', emailHash: p.emailHash, next: p.next, issued: p.issued, expires: p.expires }
    if (p.type === 'grant' && 'userId' in p && 'sessionId' in p &&
        typeof p.userId === 'string' && UUID.test(p.userId) &&
        typeof p.sessionId === 'string' && UUID.test(p.sessionId) &&
        p.expires - now <= GRANT_SECONDS * 1000)
      return { type: 'grant', userId: p.userId, sessionId: p.sessionId, next: p.next, expires: p.expires }
  } catch { /* Invalid signed payload: deny. */ }
  return null
}
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
export function makePending(email: string, next: string, secret: string, now = Date.now()) {
  return seal({ type: 'pending', emailHash: emailFingerprint(email, secret), next: allowedNext(next), issued: now, expires: now + PENDING_SECONDS * 1000 }, secret)
}
export function readPending(value: string | undefined, secret: string, now = Date.now()) {
  const p = unseal(value, secret, now)
  return p?.type === 'pending' ? p : null
}
export function makeGrant(userId: string, sessionId: string, next: string, secret: string, now = Date.now()) {
  if (!UUID.test(userId) || !UUID.test(sessionId)) return null
  return seal({ type: 'grant', userId, sessionId, next: allowedNext(next), expires: now + GRANT_SECONDS * 1000 }, secret)
}
export function readGrant(value: string | undefined, secret: string, now = Date.now()) {
  const p = unseal(value, secret, now)
  return p?.type === 'grant' ? p : null
}

/** Extract identifiers from an access token only AFTER the exact token has
 * been verified by Supabase Auth getUser(token). This function alone is not
 * JWT authentication and must never authorize a user. */
export function verifiedSessionId(token: string, verifiedUserId: string, now = Date.now()): string | null {
  if (!UUID.test(verifiedUserId) || token.length > 16384) return null
  try {
    const parts = token.split('.')
    if (parts.length !== 3 || !parts[1]) return null
    const claims = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'))
    return claims.sub === verifiedUserId && typeof claims.session_id === 'string' &&
      UUID.test(claims.session_id) && typeof claims.exp === 'number' &&
      claims.exp * 1000 > now ? claims.session_id : null
  } catch { return null }
}

function setCookie(cookies: CookieSink, name: string, value: string, maxAge: number) {
  cookies.set(name, value, { path: '/', secure: true, httpOnly: true, sameSite: 'lax', maxAge })
}
export function setPending(cookies: CookieSink, value: string) { setCookie(cookies, RECOVERY_PENDING_COOKIE, value, PENDING_SECONDS) }
export function setGrant(cookies: CookieSink, value: string) { setCookie(cookies, RECOVERY_GRANT_COOKIE, value, GRANT_SECONDS) }
export function clearPending(cookies: CookieSink) { setCookie(cookies, RECOVERY_PENDING_COOKIE, '', 0) }
export function clearGrant(cookies: CookieSink) { setCookie(cookies, RECOVERY_GRANT_COOKIE, '', 0) }
export function clearRecoveryCookies(cookies: CookieSink) { clearPending(cookies); clearGrant(cookies) }

/** Supabase Auth verifies this exact token with the Auth service. Match the
 * token's verified identity and session against the signed recovery grant.
 * A regular authenticated session or a different login cannot use a grant. */
type RecoveryAuth = {
  getSession: () => Promise<{ data: { session: { access_token: string } | null }; error: unknown }>
  getUser: (token: string) => Promise<{ data: { user: { id: string } | null }; error: unknown }>
}
export async function verifyGrantSession(auth: RecoveryAuth, grant: Grant) {
  try {
    const sessionResult = await auth.getSession()
    const token = sessionResult.data.session?.access_token
    if (sessionResult.error || !token) return false
    const verified = await auth.getUser(token)
    if (verified.error || verified.data.user?.id !== grant.userId) return false
    return verifiedSessionId(token, grant.userId) === grant.sessionId
  } catch { return false }
}

// The pinned auth-js 2.70.0 PKCE implementation marks the verifier at reset
// request time and returns data.redirectType at exchange time; its public
// AuthTokenResponse type omits that field. Fail closed if it ever disappears.
export function isRecoveryExchange(data: unknown) {
  return !!data && typeof data === 'object' && 'redirectType' in data && data.redirectType === 'recovery'
}
