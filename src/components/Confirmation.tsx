import { useState } from 'react'
import { CheckCircle, Calendar, Clock, Copy } from 'lucide-react'
import { WEBINAR } from '../config/webinar'
import type { Plan } from '../types'

interface Props {
  paymentId: string
  plan: Plan
}

export default function Confirmation({ paymentId, plan }: Props) {
  const [copied, setCopied] = useState(false)

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(paymentId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard not available — silent fail
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4 bg-white">
      <div className="max-w-md w-full text-center">

        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-50 border-2 border-green-300 rounded-full flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
        </div>

        <h1 className="font-display text-5xl text-brand-text mb-2">YOU'RE IN!</h1>
        <p className="text-gray-500 mb-8">
          Your seat for the{' '}
          <span className="text-brand-orange font-semibold">{WEBINAR.plans[plan].label} Plan</span>{' '}
          is confirmed. Check your email for the Zoom link.
        </p>

        <div className="bg-white border border-brand-border rounded-2xl p-6 mb-6 text-left space-y-3 shadow-sm">
          <div className="flex items-center gap-3 pb-3 border-b border-brand-border">
            <div className="w-10 h-10 bg-brand-orange/10 border border-brand-orange/20 rounded-lg flex items-center justify-center">
              <span className="font-display text-brand-orange text-lg">A</span>
            </div>
            <div>
              <p className="text-brand-text font-semibold">{WEBINAR.host} — {WEBINAR.topic}</p>
              <p className="text-brand-muted text-xs">{WEBINAR.plans[plan].label} Plan</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Calendar className="w-4 h-4 text-brand-orange" /> {WEBINAR.date}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4 text-brand-orange" /> {WEBINAR.time} · {WEBINAR.duration}
          </div>

          <div className="pt-3 border-t border-brand-border">
            <p className="text-brand-muted text-xs mb-1">Payment ID</p>
            <div className="flex items-center gap-2">
              <code className="text-green-600 text-xs font-mono flex-1 truncate">{paymentId}</code>
              <button
                onClick={copyId}
                aria-label="Copy payment ID"
                className="text-brand-muted hover:text-brand-text transition-colors"
              >
                {copied
                  ? <CheckCircle className="w-4 h-4 text-green-500" />
                  : <Copy className="w-4 h-4" />
                }
              </button>
            </div>
          </div>
        </div>

        <p className="text-brand-muted text-sm">
          Questions? Reach out on Telegram or Instagram{' '}
          <span className="text-brand-orange font-medium">@AV_ESWAR</span>
        </p>
      </div>
    </section>
  )
}
