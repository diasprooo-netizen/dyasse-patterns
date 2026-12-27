import Link from 'next/link'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { KeyRound } from 'lucide-react'
import { createClient } from '@/lib/supabase/server'
import { RECOVERY_GRANT_COOKIE, recoverySecret, readGrant, verifyGrantSession } from '@/lib/auth-recovery'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Choose a new password', robots: { index: false, follow: false } }

export default async function ResetPassword({ searchParams }: { searchParams?: Promise<{ status?: string }> }) {
  const query = await searchParams
  const cookieStore = await cookies()
  const secret = recoverySecret()
  const grant = secret ? readGrant(cookieStore.get(RECOVERY_GRANT_COOKIE)?.value, secret) : null
  if (!grant) redirect('/account/forgot-password?status=expired')
  let valid = false
  try {
    const db = await createClient()
    valid = await verifyGrantSession(db.auth, grant)
  } catch { /* An unavailable provider cannot authorize recovery. */ }
  if (!valid) redirect('/account/forgot-password?status=expired')
  const error = query?.status === 'invalid' ? 'Use matching passwords of at least 8 and at most 128 characters.' :
    query?.status === 'failed' ? 'The password could not be updated. Try a different password, or request a fresh link if this continues.' : ''
  return <div className="bg-[#fcfaf7] px-5 py-16 text-[#352c25] sm:px-8 lg:py-24">
    <div className="mx-auto max-w-xl rounded-[30px] border border-[#e5d8c9] bg-white p-8 shadow-sm sm:p-12">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2e7dc] text-[#a26e51]"><KeyRound size={27} strokeWidth={1.4}/></span>
      <h1 className="mt-6 font-serif text-4xl tracking-tight">Choose a new password.</h1>
      <p className="mt-4 text-sm leading-7 text-[#756558]">Your recovery link is valid in this browser. For your security, choose a strong password you have not used elsewhere.</p>
      {error ? <p role="alert" className="mt-5 rounded-xl bg-[#fff0ec] p-4 text-sm leading-6 text-[#9b3324]">{error}</p> : null}
      <form action="/auth/reset-password" method="post" className="mt-8 space-y-5">
        <label className="block text-sm font-semibold">New password
          <input type="password" name="password" required minLength={8} maxLength={128} autoComplete="new-password" placeholder="At least 8 characters" className="mt-2 block w-full rounded-xl border border-[#d9c9bb] bg-[#fffcf7] px-4 py-3.5 font-normal outline-none focus:border-[#a77355]"/>
        </label>
        <label className="block text-sm font-semibold">Confirm new password
          <input type="password" name="confirm" required minLength={8} maxLength={128} autoComplete="new-password" className="mt-2 block w-full rounded-xl border border-[#d9c9bb] bg-[#fffcf7] px-4 py-3.5 font-normal outline-none focus:border-[#a77355]"/>
        </label>
        <button type="submit" className="inline-flex min-h-13 w-full items-center justify-center rounded-full bg-[#352c25] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#94654d]">Update password</button>
      </form>
      <p className="mt-6 text-sm text-[#756558]">Link expired? <Link href={'/account/forgot-password?next=' + encodeURIComponent(grant.next)} className="font-semibold underline underline-offset-4">Request a new recovery link</Link>.</p>
    </div>
  </div>
}
