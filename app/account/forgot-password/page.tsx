import Link from 'next/link'
import { ArrowLeft, KeyRound } from 'lucide-react'
import { allowedNext } from '@/lib/auth-navigation'

export const dynamic = 'force-dynamic'
export const metadata = { title: 'Recover your Dyasse account', robots: { index: false, follow: false } }
const messages: Record<string, string> = {
  sent: 'If this email belongs to a Dyasse account, a password reset link will be sent. Check your inbox and spam folder, then open the link in this same browser.',
  invalid: 'Enter a valid email address and try again.',
  expired: 'This recovery link is no longer valid in this browser. Request a new link and open it here.',
  unavailable: 'Password recovery is temporarily unavailable here. Please use dyasse.com or contact support if the problem continues.',
}

export default async function ForgotPassword({ searchParams }: { searchParams?: Promise<{ next?: string; status?: string }> }) {
  const query = await searchParams
  const next = allowedNext(query?.next)
  const status = typeof query?.status === 'string' && Object.hasOwn(messages, query.status) ? query.status : ''
  return <div className="bg-[#fcfaf7] px-5 py-16 text-[#352c25] sm:px-8 lg:py-24">
    <div className="mx-auto max-w-xl rounded-[30px] border border-[#e5d8c9] bg-white p-8 shadow-sm sm:p-12">
      <Link href={'/account/login?next=' + encodeURIComponent(next)} className="inline-flex items-center gap-2 text-sm text-[#785f50]"><ArrowLeft size={16}/> Back to sign in</Link>
      <span className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2e7dc] text-[#a26e51]"><KeyRound size={27} strokeWidth={1.4}/></span>
      <h1 className="mt-6 font-serif text-4xl tracking-tight">Reset your password.</h1>
      <p className="mt-4 text-sm leading-7 text-[#756558]">Enter your registered email address. Your orders and purchased patterns will stay in your account.</p>
      {status ? <p role={status === 'sent' ? 'status' : 'alert'} className="mt-5 rounded-xl bg-[#f2e8df] p-4 text-sm leading-6 text-[#5a463a]">{messages[status]}</p> : null}
      <form action="/auth/request-password-reset" method="post" className="mt-8 space-y-5">
        <input type="hidden" name="next" value={next}/>
        <label className="block text-sm font-semibold">Email address
          <input type="email" name="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" className="mt-2 block w-full rounded-xl border border-[#d9c9bb] bg-[#fffcf7] px-4 py-3.5 font-normal outline-none focus:border-[#a77355]"/>
        </label>
        <div hidden aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
        <button type="submit" className="inline-flex min-h-13 w-full items-center justify-center rounded-full bg-[#352c25] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#94654d]">Send reset link</button>
      </form>
      <p className="mt-6 text-sm text-[#756558]">Need help accessing a purchase? <Link href="/support" className="font-semibold underline underline-offset-4">Contact Dyasse support</Link>.</p>
    </div>
  </div>
}
