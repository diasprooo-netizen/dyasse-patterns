import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { AUTH_ORIGIN, allowedNext, authResponse, originMatches, readAuthForm } from '@/lib/auth-navigation'

export const runtime = 'nodejs'
function back(request: NextRequest, key: string, message: string, next = '/account/orders') {
  const url = new URL('/account/signup', request.url)
  url.searchParams.set(key, message)
  url.searchParams.set('next', allowedNext(next))
  return authResponse(NextResponse.redirect(url, { status: 303 }))
}
export async function POST(request: NextRequest) {
  if (!originMatches(request)) return authResponse(new NextResponse('Forbidden', { status: 403 }))
  const form = await readAuthForm(request)
  if (!form) return authResponse(new NextResponse('Invalid request', { status: 400 }))
  const email = String(form.get('email') || '').trim().toLowerCase()
  const fullName = String(form.get('full_name') || '').trim()
  const password = String(form.get('password') || '')
  const confirm = String(form.get('confirm') || '')
  const next = allowedNext(form.get('next'))
  if (fullName.length < 2 || fullName.length > 100 || email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      password.length < 8 || password.length > 128 || password !== confirm)
    return back(request, 'error', 'invalid', next)
  try {
    const db = await createClient()
    const redirect = new URL('/account/login', AUTH_ORIGIN)
    redirect.searchParams.set('next', next)
    const { error } = await db.auth.signUp({
      email, password, options: { emailRedirectTo: redirect.toString(), data: { full_name: fullName } },
    })
    if (error) return back(request, 'error', 'unavailable', next)
    return back(request, 'message', 'check-email', next)
  } catch { return back(request, 'error', 'unavailable', next) }
}
