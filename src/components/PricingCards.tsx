import { Check, Zap } from 'lucide-react'
import { WEBINAR } from '../config/webinar'
import type { Plan } from '../types'

interface Props {
  onSelect: (plan: Plan) => void
}

export default function PricingCards({ onSelect }: Props) {
  return (
    <section className="py-16 sm:py-20" style={{ background: '#FAFAFA' }}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: '#FF6500' }}>
            Choose Your Seat
          </p>
          <h2 className="font-display" style={{ fontSize: 'clamp(2.2rem,5vw,3.5rem)', color: '#111' }}>
            PICK YOUR PLAN
          </h2>
          <p className="mt-2 text-sm" style={{ color: '#6B7280' }}>
            One-time payment · Instant access · No hidden fees
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">

          {/* ── BASIC ── */}
          <div
            className="relative flex flex-col rounded-2xl p-8 transition-all duration-200 hover:-translate-y-1"
            style={{
              background: '#FFFFFF',
              border: '1.5px solid #E8E8E8',
              boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            }}
          >
            {/* Plan label */}
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: '#6B7280' }}>
              Basic
            </p>

            {/* Price */}
            <div className="flex items-end gap-1 mb-1">
              <span className="font-display" style={{ fontSize: '4rem', lineHeight: 1, color: '#111' }}>
                ₹{WEBINAR.plans.basic.price}
              </span>
              <span className="text-sm mb-2" style={{ color: '#9CA3AF' }}>/ seat</span>
            </div>
            <p className="text-xs mb-6" style={{ color: '#9CA3AF' }}>One-time · No recurring charges</p>

            {/* Divider */}
            <div className="w-full h-px mb-6" style={{ background: '#F0F0F0' }} />

            {/* Features */}
            <ul className="space-y-3 flex-1 mb-8">
              {WEBINAR.plans.basic.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm" style={{ color: '#374151' }}>
                  <span
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                    style={{ background: 'rgba(255,101,0,0.1)' }}
                  >
                    <Check className="w-3 h-3" style={{ color: '#FF6500' }} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={() => onSelect('basic')}
              className="w-full font-semibold py-3.5 rounded-xl transition-all duration-200"
              style={{
                border: '2px solid #FF6500',
                color: '#FF6500',
                background: 'transparent',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.background = '#FF6500'
                ;(e.currentTarget as HTMLButtonElement).style.color = '#fff'
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.background = 'transparent'
                ;(e.currentTarget as HTMLButtonElement).style.color = '#FF6500'
              }}
            >
              Get Basic Access
            </button>
          </div>

          {/* ── PREMIUM ── */}
          <div
            className="relative flex flex-col rounded-2xl p-8 transition-all duration-200 hover:-translate-y-1"
            style={{
              background: '#111111',
              border: '1.5px solid #222',
              boxShadow: '0 12px 40px rgba(255,101,0,0.18)',
            }}
          >
            {/* Popular badge */}
            <div
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-white text-xs font-bold"
              style={{ background: '#FF6500', boxShadow: '0 4px 12px rgba(255,101,0,0.4)' }}
            >
              <Zap className="w-3 h-3" /> Most Popular
            </div>

            {/* Plan label */}
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: '#FF6500' }}>
              Premium
            </p>

            {/* Price */}
            <div className="flex items-end gap-1 mb-1">
              <span className="font-display" style={{ fontSize: '4rem', lineHeight: 1, color: '#FFFFFF' }}>
                ₹{WEBINAR.plans.premium.price}
              </span>
              <span className="text-sm mb-2" style={{ color: 'rgba(255,255,255,0.4)' }}>/ seat</span>
            </div>
            <p className="text-xs mb-6" style={{ color: 'rgba(255,255,255,0.35)' }}>One-time · Full access</p>

            {/* Divider */}
            <div className="w-full h-px mb-6" style={{ background: 'rgba(255,255,255,0.08)' }} />

            {/* Features */}
            <ul className="space-y-3 flex-1 mb-8">
              {WEBINAR.plans.premium.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
                  <span
                    className="flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5"
                    style={{ background: 'rgba(255,101,0,0.2)' }}
                  >
                    <Check className="w-3 h-3" style={{ color: '#FF6500' }} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={() => onSelect('premium')}
              className="w-full font-semibold py-3.5 rounded-xl text-white transition-all duration-200 hover:opacity-90"
              style={{
                background: 'linear-gradient(135deg, #FF6500, #FF8C00)',
                boxShadow: '0 6px 20px rgba(255,101,0,0.35)',
              }}
            >
              Get Premium Access
            </button>
          </div>

        </div>

        {/* Trust line */}
        <p className="text-center text-xs mt-8" style={{ color: '#9CA3AF' }}>
          🔒 Secured by Razorpay &nbsp;·&nbsp; Instant booking confirmation &nbsp;·&nbsp; 100% safe checkout
        </p>

      </div>
    </section>
  )
}
