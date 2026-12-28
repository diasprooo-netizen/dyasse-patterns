import { NextRequest, NextResponse } from 'next/server'
import { customerIdentity } from '@/lib/customer'
import { allowedNext, authResponse, originMatches, readAuthForm } from '@/lib/auth-navigation'
import { createServiceClient } from '@/lib/supabase/service'
export const runtime = 'nodejs'
export async function POST(request: NextRequest) {
  if (!originMatches(request)) return authResponse(NextResponse.json({ error: 'Invalid origin' }, { status: 403 }))
  const f = await readAuthForm(request)
  if (!f) return authResponse(NextResponse.json({ error: 'Invalid request' }, { status: 400 }))
  const next = allowedNext(f.get('next'))
  const me = await customerIdentity()
  if (!me) {
    const login = new URL('/account/login', request.url)
    login.searchParams.set('next', '/account/profile?next=' + encodeURIComponent(next))
    return authResponse(NextResponse.redirect(login, { status: 303 }))
  }
  const name = String(f.get('full_name') || '').trim().replace(/\s+/g, ' ')
  const phone = String(f.get('phone') || '').trim()
  const back = new URL('/account/profile', request.url)
  back.searchParams.set('next', next)
  if (name.length < 2 || name.length > 100 || phone.length > 32 || !/^[-+\d\s().]*$/.test(phone)) {
    back.searchParams.set('error', 'invalid')
    return authResponse(NextResponse.redirect(back, { status: 303 }))
  }
  const db = createServiceClient()
  const { error } = await db.from('customer_profiles').upsert({
    user_id: me.id, full_name: name, phone: phone || null, updated_at: new Date().toISOString(),
  }, { onConflict: 'user_id' })
  if (error) {
    back.searchParams.set('error', 'unavailable')
    return authResponse(NextResponse.redirect(back, { status: 303 }))
  }
  return authResponse(NextResponse.redirect(new URL(next, request.url), { status: 303 }))
}
