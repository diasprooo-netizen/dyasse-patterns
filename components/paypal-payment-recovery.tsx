'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

// A customer can check an already-created order without restarting checkout.
// The server only looks up payment status; this action can never charge again.
export function PayPalPaymentRecovery({ orderId }: { orderId: string }) {
  const router = useRouter()
  const [checking, setChecking] = useState(false)
  const [message, setMessage] = useState('')

  async function checkPayment() {
    setChecking(true)
    setMessage('')
    try {
      const response = await fetch('/api/paypal/reconcile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ orderId }),
      })
      const data = await response.json() as { status?: string; message?: string; error?: string }
      setMessage(data.message || data.error || 'Payment check unavailable. If charged, do not pay again.')
      if (response.ok && (data.status === 'completed' || data.status === 'refunded')) router.refresh()
    } catch {
      setMessage('Payment check unavailable. If PayPal charged you, do not pay again; try later or contact support.')
    } finally { setChecking(false) }
  }

  return <div className="space-y-2">
    <button onClick={checkPayment} type="button" disabled={checking}
      className="rounded-full border border-[#C7D8E4] px-5 py-3 text-sm font-semibold disabled:opacity-60">
      {checking ? 'Checking payment…' : 'Check PayPal payment'}
    </button>
    {message && <p role="status" className="text-sm leading-6 text-[#52687B]">{message}</p>}
  </div>
}
