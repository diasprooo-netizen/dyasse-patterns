import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { originMatches, authResponse } from '@/lib/auth-navigation'
import { clearRecoveryCookies } from '@/lib/auth-recovery'

type CookieOptions = { path?: string; domain?: string; maxAge?: number; expires?: Date; httpOnly?: boolean; secure?: boolean; sameSite?: boolean | 'lax' | 'strict' | 'none' }

export const runtime = 'nodejs'
export async function POST(request: NextRequest) {
  if (!originMatches(request)) return authResponse(new NextResponse('Forbidden', { status: 403 }))
  const response = authResponse(NextResponse.redirect(new URL('/', request.url), { status: 303 }))
  clearRecoveryCookies(response.cookies)
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return authResponse(NextResponse.redirect(new URL('/account/login', request.url), { status: 303 }))
  try {
    const db = createServerClient(url, key, {
      cookies: {
        get(name: string) { return request.cookies.get(name)?.value },
        set(name: string, value: string, options: CookieOptions) {
          response.cookies.set({ name, value, ...options, path: options?.path ?? '/' })
        },
        remove(name: string, options: CookieOptions) {
          response.cookies.set({ name, value: '', ...options, path: options?.path ?? '/', maxAge: 0 })
        },
      },
    })
    const { error } = await db.auth.signOut()
    if (error) return authResponse(new NextResponse('Could not sign out. Retry.', { status: 503 }))
    return response
  } catch { return authResponse(new NextResponse('Could not sign out. Retry.', { status: 503 })) }
}
