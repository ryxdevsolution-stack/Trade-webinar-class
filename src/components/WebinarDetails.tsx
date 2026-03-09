import { Calendar, Clock, Timer, Monitor } from 'lucide-react'
import { WEBINAR } from '../config/webinar'

const DETAILS = [
  { icon: Calendar, label: 'Date',     value: WEBINAR.date     },
  { icon: Clock,    label: 'Time',     value: WEBINAR.time     },
  { icon: Timer,    label: 'Duration', value: WEBINAR.duration },
  { icon: Monitor,  label: 'Mode',     value: WEBINAR.mode     },
] as const

export default function WebinarDetails() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {DETAILS.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center bg-white border border-brand-border rounded-xl p-6 gap-3 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-brand-orange/10 border border-brand-orange/20 rounded-full flex items-center justify-center">
                <Icon className="w-5 h-5 text-brand-orange" />
              </div>
              <div>
                <p className="text-brand-muted text-xs uppercase tracking-widest mb-1">{label}</p>
                <p className="text-brand-text font-semibold text-sm">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
