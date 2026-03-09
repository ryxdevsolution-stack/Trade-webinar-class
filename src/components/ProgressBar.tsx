const STEPS = [
  { id: 1, label: 'Details'   },
  { id: 2, label: 'Plan'      },
  { id: 3, label: 'Payment'   },
  { id: 4, label: 'Confirmed' },
]

interface Props {
  currentStep: 1 | 2 | 3 | 4
}

export default function ProgressBar({ currentStep }: Props) {
  return (
    <div className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-brand-border shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between relative">
          <div className="absolute top-4 left-0 right-0 h-px bg-brand-border" />
          {STEPS.map((step) => {
            const done   = currentStep > step.id
            const active = currentStep === step.id
            return (
              <div key={step.id} className="relative flex flex-col items-center gap-1 z-10">
                <div className={[
                  'w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300',
                  done   ? 'bg-brand-orange text-white' : '',
                  active ? 'bg-brand-orange text-white ring-4 ring-brand-orange/30' : '',
                  !done && !active ? 'bg-gray-100 border border-brand-border text-brand-muted' : '',
                ].join(' ')}>
                  {done ? '✓' : step.id}
                </div>
                <span className={[
                  'text-xs font-medium hidden sm:block',
                  active || done ? 'text-brand-orange' : 'text-brand-muted',
                ].join(' ')}>
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
