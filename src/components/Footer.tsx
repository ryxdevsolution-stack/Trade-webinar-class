import { WEBINAR } from '../config/webinar'

export default function Footer() {
  return (
    <footer style={{ background: '#111111' }}>
      {/* Top divider strip */}
      <div className="w-full h-1" style={{ background: 'linear-gradient(to right, #FF6500, #F5A623, #FF6500)' }} />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">

          {/* Brand */}
          <div className="sm:col-span-1">
            <p
              className="font-display text-white text-2xl tracking-widest mb-2"
            >
              {WEBINAR.host}
            </p>
            <p className="text-xs" style={{ color: '#FF6500' }}>Professional Forex Trader</p>
            <p className="text-sm mt-3 leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>
              Teaching battle-tested Forex strategies to serious traders.
            </p>
          </div>

          {/* Webinar Info */}
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: '#FF6500' }}>
              Webinar Details
            </p>
            <ul className="space-y-2">
              {[
                { label: 'Date',     value: WEBINAR.date     },
                { label: 'Time',     value: WEBINAR.time     },
                { label: 'Duration', value: WEBINAR.duration },
                { label: 'Mode',     value: WEBINAR.mode     },
              ].map(({ label, value }) => (
                <li key={label} className="flex items-center gap-2 text-sm">
                  <span style={{ color: 'rgba(255,255,255,0.35)' }}>{label}:</span>
                  <span style={{ color: 'rgba(255,255,255,0.75)' }}>{value}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Plans */}
          <div>
            <p className="text-xs font-bold tracking-widest uppercase mb-4" style={{ color: '#FF6500' }}>
              Plans
            </p>
            <ul className="space-y-2">
              {(['basic', 'premium'] as const).map((key) => (
                <li key={key} className="flex items-center justify-between text-sm">
                  <span style={{ color: 'rgba(255,255,255,0.55)' }}>{WEBINAR.plans[key].label}</span>
                  <span className="font-semibold" style={{ color: '#F5A623' }}>₹{WEBINAR.plans[key].price}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            © {new Date().getFullYear()} {WEBINAR.host}. All rights reserved.
          </p>
          <p className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>
            🔒 Payments secured by Razorpay
          </p>
        </div>
      </div>
    </footer>
  )
}
