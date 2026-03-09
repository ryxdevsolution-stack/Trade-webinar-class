import { BookOpen, Video, FileText, Mic, CheckCircle, ArrowRight } from 'lucide-react'
import { WEBINAR } from '../config/webinar'

interface Props {
  onRegister: () => void
}

const QUICK_CARDS = [
  { icon: Video,    title: 'Live Session',      sub: 'Real-time trading class'    },
  { icon: BookOpen, title: 'Session Recording', sub: 'Watch anytime after'        },
  { icon: FileText, title: 'PDF Strategy Notes', sub: 'Downloadable playbook'     },
  { icon: Mic,      title: 'Live Q&A',           sub: 'Ask AV_ESWAR directly'     },
]

const LEARN_POINTS = [
  'Forex market structure & how price moves',
  'High-probability entry & exit strategies',
  'Risk management & capital protection',
  'Reading candlestick patterns like a pro',
  'Trading with institutional money flow',
  'Building a consistent trading mindset',
]

export default function LearnSection({ onRegister }: Props) {
  return (
    <section className="py-16 sm:py-20" style={{ background: '#FFFFFF' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Header — reference style: serif-weight heading with amber underline on first word */}
        <div className="text-center mb-12">
          <h2
            className="font-display mb-2"
            style={{ fontSize: 'clamp(2rem,5vw,3rem)', color: '#111', letterSpacing: '0.02em' }}
          >
            <span
              style={{
                textDecoration: 'underline',
                textDecorationColor: '#F5A623',
                textUnderlineOffset: '6px',
                textDecorationThickness: '3px',
              }}
            >
              LEARN
            </span>
            {' '}TO TRADE WITH {WEBINAR.host}
          </h2>
          <p className="text-sm mt-2" style={{ color: '#6B7280' }}>
            Everything you get in this one live session — no fluff, just what moves markets.
          </p>
        </div>

        {/* 4 quick-access icon cards — exactly like reference */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-12 sm:mb-14">
          {QUICK_CARDS.map(({ icon: Icon, title, sub }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center p-5 rounded-xl transition-all duration-200 hover:-translate-y-1 cursor-default"
              style={{
                border: '1.5px solid #EFEFEF',
                background: '#FFFFFF',
                boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                style={{ background: 'rgba(245,166,35,0.12)' }}
              >
                <Icon className="w-6 h-6" style={{ color: '#F5A623' }} />
              </div>
              <p className="font-semibold text-sm" style={{ color: '#111' }}>{title}</p>
              <p className="text-xs mt-0.5" style={{ color: '#9CA3AF' }}>{sub}</p>
            </div>
          ))}
        </div>

        {/* Two-column: photo left, bullet list right — matches reference layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">

          {/* Left — AV_ESWAR photo with amber background accent (like reference video block) */}
          <div className="relative">
            {/* Amber accent block behind image */}
            <div
              className="absolute rounded-2xl"
              style={{
                background: 'rgba(245,166,35,0.15)',
                inset: 0,
                transform: 'translate(12px, 12px)',
                zIndex: 0,
              }}
            />
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ zIndex: 1, aspectRatio: '4/3', boxShadow: '0 12px 40px rgba(0,0,0,0.12)' }}
            >
              <img
                src="./profile.png"
                alt="AV_ESWAR teaching Forex"
                className="w-full h-full object-cover object-top"
              />
              {/* Dark overlay with name */}
              <div
                className="absolute bottom-0 inset-x-0 p-5"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)' }}
              >
                <p className="font-display text-white text-xl tracking-wider">{WEBINAR.host}</p>
                <p className="text-xs" style={{ color: '#F5A623' }}>Live · {WEBINAR.date} · {WEBINAR.time}</p>
              </div>
            </div>
          </div>

          {/* Right — bullet list + CTA */}
          <div>
            <h3
              className="font-display mb-6"
              style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)', color: '#111' }}
            >
              WHAT YOU WILL LEARN
            </h3>

            <ul className="space-y-3 mb-8">
              {LEARN_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle
                    className="w-5 h-5 flex-shrink-0 mt-0.5"
                    style={{ color: '#F5A623' }}
                  />
                  <span className="text-sm" style={{ color: '#374151' }}>{point}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={onRegister}
              className="inline-flex items-center gap-2 font-semibold text-white px-7 py-3.5 rounded-lg transition-all duration-200 hover:scale-105"
              style={{
                background: '#111111',
                boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
              }}
            >
              Reserve My Seat
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}
