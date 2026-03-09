import { useState } from 'react'
import { Calendar, Clock, ArrowRight, Radio } from 'lucide-react'
import { WEBINAR } from '../config/webinar'
import { Meteors } from './ui/meteors'

interface Props {
  onRegister: () => void
}

export default function Hero({ onRegister }: Props) {
  const [imgError, setImgError] = useState(false)

  return (
    <>
      <style>{`
        @keyframes blob-morph {
          0%, 100% { border-radius: 60% 40% 55% 45% / 55% 45% 55% 45%; }
          33%       { border-radius: 45% 55% 40% 60% / 45% 60% 40% 55%; }
          66%       { border-radius: 55% 45% 60% 40% / 60% 40% 55% 45%; }
        }
        @keyframes float-up {
          0%   { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes dot-pulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50%       { opacity: 0.7; transform: scale(1.4); }
        }
        @keyframes meteor-fall {
          0%   { transform: rotate(215deg) translateX(0);      opacity: 1; }
          70%  { opacity: 1; }
          100% { transform: rotate(215deg) translateX(-500px); opacity: 0; }
        }
        .blob-photo { animation: blob-morph 8s ease-in-out infinite; }
        .reveal-1 { animation: float-up 0.7s ease forwards 0.1s; opacity: 0; }
        .reveal-2 { animation: float-up 0.7s ease forwards 0.25s; opacity: 0; }
        .reveal-3 { animation: float-up 0.7s ease forwards 0.4s; opacity: 0; }
        .reveal-4 { animation: float-up 0.7s ease forwards 0.55s; opacity: 0; }
        .reveal-5 { animation: float-up 0.7s ease forwards 0.7s; opacity: 0; }
      `}</style>

      {/* ── DARK HERO ── */}
      <section
        className="relative min-h-[88vh] flex items-center overflow-hidden"
        style={{ background: '#111111' }}
      >
        {/* Scattered dot particles */}
        {[
          { top: '12%', left: '8%',  s: 3, d: '0s'   },
          { top: '25%', left: '18%', s: 2, d: '0.6s' },
          { top: '60%', left: '5%',  s: 4, d: '1.2s' },
          { top: '75%', left: '22%', s: 2, d: '0.3s' },
          { top: '10%', left: '55%', s: 3, d: '0.9s' },
          { top: '80%', left: '60%', s: 2, d: '1.5s' },
          { top: '40%', left: '92%', s: 3, d: '0.4s' },
          { top: '18%', left: '85%', s: 2, d: '1.1s' },
          { top: '65%', left: '88%', s: 4, d: '0.7s' },
          { top: '50%', left: '45%', s: 2, d: '1.8s' },
        ].map((dot, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white pointer-events-none"
            style={{
              top: dot.top, left: dot.left,
              width: dot.s, height: dot.s,
              animation: `dot-pulse ${2 + i * 0.3}s ease-in-out infinite ${dot.d}`,
            }}
          />
        ))}

        {/* Magic UI Meteor shower */}
        <Meteors number={30} />

        {/* Subtle orange radial glow top-right */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: '-10%', right: '-5%',
            width: 600, height: 600,
            background: 'radial-gradient(circle, rgba(255,101,0,0.12) 0%, transparent 70%)',
          }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

            {/* ── LEFT ── */}
            <div className="order-2 lg:order-1 space-y-6">

              {/* Live badge — styled like the "New" pill in the reference */}
              <div className="reveal-1 inline-flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 text-white text-xs font-bold px-3 py-1 rounded"
                  style={{ background: '#FF6500' }}
                >
                  <Radio className="w-3 h-3" /> LIVE
                </span>
                <span className="text-gray-400 text-sm">
                  Join {WEBINAR.date} · {WEBINAR.time}
                </span>
              </div>

              {/* Headline — reference style: big bold with accent underline */}
              <div className="reveal-2">
                <h1
                  className="font-display leading-none text-white"
                  style={{ fontSize: 'clamp(3.5rem, 8vw, 6rem)', letterSpacing: '0.02em' }}
                >
                  {WEBINAR.topic}
                </h1>
                <p
                  className="font-display mt-1"
                  style={{
                    fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
                    color: '#FF6500',
                    letterSpacing: '0.12em',
                    textDecoration: 'underline',
                    textUnderlineOffset: '6px',
                    textDecorationThickness: '3px',
                  }}
                >
                  {WEBINAR.tagline}
                </p>
              </div>

              {/* Description */}
              <p className="reveal-3 text-gray-400 text-base leading-relaxed max-w-md">
                Learn battle-tested Forex strategies directly from a professional
                trader. Live, interactive, limited seats.
              </p>

              {/* Info pills — like the stock ticker cards in the reference */}
              <div className="reveal-4 flex flex-wrap gap-3">
                {[
                  { Icon: Calendar, label: WEBINAR.date     },
                  { Icon: Clock,    label: WEBINAR.time     },
                  { Icon: Clock,    label: WEBINAR.duration },
                ].map(({ Icon, label }, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                    }}
                  >
                    <Icon className="w-4 h-4" style={{ color: '#FF6500' }} />
                    <span className="text-gray-300 text-sm font-medium">{label}</span>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="reveal-5 flex items-center gap-4">
                <button
                  onClick={onRegister}
                  className="group inline-flex items-center gap-2 font-semibold text-white px-7 py-3.5 rounded-lg transition-all duration-200 hover:scale-105"
                  style={{
                    background: '#FF6500',
                    boxShadow: '0 8px 24px rgba(255,101,0,0.35)',
                  }}
                >
                  Reserve My Seat
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <span className="text-gray-500 text-xs">🔒 Secure · Instant</span>
              </div>

            </div>

            {/* ── RIGHT — organic blob photo ── */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-md" style={{ aspectRatio: '7/8' }}>

                {/* Outer amber glow ring — matches reference's amber tint */}
                <div
                  className="absolute inset-0 blob-photo pointer-events-none"
                  style={{
                    background: 'rgba(245,166,35,0.18)',
                    filter: 'blur(24px)',
                    transform: 'scale(1.08)',
                  }}
                />

                {/* Photo blob */}
                <div
                  className="blob-photo relative w-full h-full overflow-hidden"
                  style={{
                    boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
                  }}
                >
                  {/* Amber color overlay — reference has this golden tint on the photo */}
                  <div
                    className="absolute inset-0 z-10 pointer-events-none"
                    style={{
                      background: 'rgba(245,166,35,0.22)',
                      mixBlendMode: 'color',
                    }}
                  />

                  {!imgError ? (
                    <img
                      src="./profile.png"
                      alt="AV_ESWAR — Forex Trader"
                      className="w-full h-full object-cover object-top"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div
                      className="w-full h-full flex flex-col items-center justify-center gap-4"
                      style={{ background: 'linear-gradient(135deg,#1a1a1a,#2a1500)' }}
                    >
                      <div
                        className="w-24 h-24 rounded-full flex items-center justify-center text-white text-4xl font-bold"
                        style={{ background: '#FF6500' }}
                      >A</div>
                      <span className="font-display text-white text-2xl tracking-widest">AV_ESWAR</span>
                    </div>
                  )}

                  {/* Bottom name overlay */}
                  <div
                    className="absolute bottom-0 inset-x-0 z-20 p-5"
                    style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)' }}
                  >
                    <p className="font-display text-white text-2xl tracking-widest">{WEBINAR.host}</p>
                    <p className="text-sm" style={{ color: '#FF6500' }}>Professional Forex Trader</p>
                  </div>
                </div>

                {/* Floating "Limited Seats" badge */}
                <div
                  className="absolute -bottom-3 right-0 sm:-right-3 z-30 text-white text-xs font-bold px-4 py-2 rounded-full shadow-xl"
                  style={{
                    background: '#FF6500',
                    animation: 'float-up 0.7s ease forwards 1s, dot-pulse 2.5s ease-in-out infinite 1.5s',
                    opacity: 0,
                  }}
                >
                  🔥 Limited Seats
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Bottom wave transition into amber section */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, transparent, #F5A623)',
            opacity: 0,
          }}
        />
      </section>

      {/* ── AMBER STRIP (like the reference's golden section) ── */}
      <div
        className="w-full py-4 flex items-center justify-center gap-4 sm:gap-8 flex-wrap px-4"
        style={{ background: '#F5A623' }}
      >
        {[
          { label: '📅 Date',     value: WEBINAR.date     },
          { label: '⏰ Time',     value: WEBINAR.time     },
          { label: '⏱ Duration', value: WEBINAR.duration },
          { label: '💻 Mode',    value: WEBINAR.mode     },
        ].map(({ label, value }) => (
          <div key={label} className="flex items-center gap-2">
            <span className="text-xs font-semibold text-amber-900 opacity-70 uppercase tracking-widest">{label}</span>
            <span className="text-sm font-bold text-amber-950">{value}</span>
          </div>
        ))}
      </div>
    </>
  )
}
