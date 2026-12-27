import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { allowedNext, authResponse } from '@/lib/auth-navigation'
import { isRecoveryExchange, clearRecoveryCookies } from '@/lib/auth-recovery'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code')
  const next = allowedNext(request.nextUrl.searchParams.get('next'), '/academy')
  const unavailable = () => authResponse(NextResponse.redirect(new URL('/academy/join?status=unavailable', request.url), { status: 303 }))
  if (!code || !/^[A-Za-z0-9_-]{8,800}$/.test(code)) return unavailable()
  try {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.exchangeCodeForSession(code)
    if (error || !data.session || !data.user) return unavailable()
    // A recovery PKCE code belongs only to the dedicated callback; never
    // grant a standalone recovery session through the academy callback.
    if (isRecoveryExchange(data)) {
      await supabase.auth.signOut({ scope: 'local' }).catch(() => undefined)
      const response = authResponse(NextResponse.redirect(new URL('/account/forgot-password?status=expired', request.url), { status: 303 }))
      clearRecoveryCookies(response.cookies)
      return response
    }
    const response = authResponse(NextResponse.redirect(new URL(next, request.url), { status: 303 }))
    clearRecoveryCookies(response.cookies)
    return response
  } catch { return unavailable() }
}
