import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { createServiceClient } from '@/lib/supabase/service'
import { allowedNext, authResponse, originMatches, readAuthForm } from '@/lib/auth-navigation'
import { clearRecoveryCookies } from '@/lib/auth-recovery'

type CookieOptions = { path?: string; domain?: string; maxAge?: number; expires?: Date; httpOnly?: boolean; secure?: boolean; sameSite?: boolean | 'lax' | 'strict' | 'none' }

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  if (!originMatches(request)) return authResponse(new NextResponse('Forbidden', { status: 403 }))
  const form = await readAuthForm(request)
  if (!form) return authResponse(new NextResponse('Invalid request', { status: 400 }))

  const email = String(form.get('email') || '').trim().toLowerCase()
  const password = String(form.get('password') || '')
  const next = allowedNext(form.get('next'))
  const loginUrl = new URL('/account/login', request.url)
  loginUrl.searchParams.set('next', next)
  const back = (error: string) => {
    loginUrl.searchParams.set('error', error)
    return authResponse(NextResponse.redirect(loginUrl, { status: 303 }))
  }

  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !password || password.length > 128) return back('credentials')
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!supabaseUrl || !supabaseAnonKey) return back('unavailable')

  const response = authResponse(NextResponse.redirect(new URL(next, request.url), { status: 303 }))
  try {
    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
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
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error || !data.user || !data.session) return back('credentials')

    clearRecoveryCookies(response.cookies)
    // A saved profile is useful, but a temporary profile write failure must
    // not prevent an otherwise successful sign-in (including checkout).
    if (data.user.id && typeof data.user.user_metadata?.full_name === 'string') {
      const name = data.user.user_metadata.full_name.trim()
      if (name.length >= 2 && name.length <= 100) {
        try {
          const db = createServiceClient()
          const { data: existing } = await db.from('customer_profiles').select('user_id').eq('user_id', data.user.id).maybeSingle()
          if (!existing) await db.from('customer_profiles').insert({ user_id: data.user.id, full_name: name })
        } catch {
          // The verified signup name remains available to customerIdentity().
        }
      }
    }
    return response
  } catch { return back('unavailable') }
}
