import { useState, useEffect } from 'react'
import { Check, AlertCircle, Loader2 } from 'lucide-react'
import { WEBINAR } from '../config/webinar'
import { useRazorpay } from '../hooks/useRazorpay'
import type { BookingFormData, Plan, RazorpaySuccessResponse } from '../types'

interface Props {
  initialPlan?: Plan | null
  onSuccess: (paymentId: string, plan: Plan) => void
}

const EMPTY_FORM: BookingFormData = {
  name: '', email: '', phone: '', city: '', plan: null,
}

export default function BookingForm({ initialPlan, onSuccess }: Props) {
  const [form, setForm]         = useState<BookingFormData>({ ...EMPTY_FORM, plan: initialPlan ?? null })
  const [errors, setErrors]     = useState<Partial<Record<keyof BookingFormData, string>>>({})
  const [payError, setPayError] = useState('')
  const [loading, setLoading]   = useState(false)
  const { openCheckout }        = useRazorpay()

  // Sync whenever user picks a plan from the PricingCards above
  useEffect(() => {
    if (initialPlan) {
      setForm(prev => ({ ...prev, plan: initialPlan }))
      setErrors(prev => ({ ...prev, plan: '' }))
    }
  }, [initialPlan])

  const update = (field: keyof BookingFormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validate = () => {
    const e: Partial<Record<keyof BookingFormData, string>> = {}
    if (!form.name.trim())                               e.name  = 'Name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required'
    if (!/^[6-9]\d{9}$/.test(form.phone))               e.phone = 'Valid 10-digit Indian mobile required'
    if (!form.city.trim())                               e.city  = 'City is required'
    if (!form.plan)                                      e.plan  = 'Please select a plan'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = () => {
    if (!validate() || !form.plan) return
    setPayError('')
    setLoading(true)
    openCheckout(
      form,
      form.plan,
      (response: RazorpaySuccessResponse) => {
        setLoading(false)
        onSuccess(response.razorpay_payment_id, form.plan!)
      },
      (msg: string) => {
        setLoading(false)
        setPayError(msg)
      },
    )
  }

  const fields = [
    { field: 'name'  as const, label: 'Full Name',     type: 'text',  placeholder: 'Your full name'  },
    { field: 'email' as const, label: 'Email Address', type: 'email', placeholder: 'you@email.com'   },
    { field: 'phone' as const, label: 'Mobile Number', type: 'tel',   placeholder: '10-digit mobile' },
    { field: 'city'  as const, label: 'City',          type: 'text',  placeholder: 'Your city'       },
  ]

  return (
    <section id="booking-form" className="py-16 sm:py-20 bg-white">
      <div className="max-w-xl mx-auto px-4 sm:px-6">

        <div className="text-center mb-10">
          <p className="text-brand-orange text-sm font-semibold tracking-widest uppercase mb-3">
            Register Now
          </p>
          <h2 className="font-display text-5xl text-brand-text">BOOK YOUR SEAT</h2>
          <p className="text-brand-muted mt-2 text-sm">Fill in your details and choose a plan to register</p>
        </div>

        <div className="bg-white border border-brand-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">

          {/* Personal Details */}
          <div>
            <h3 className="text-brand-text font-semibold text-base mb-4">Your Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fields.map(({ field, label, type, placeholder }) => (
                <div key={field} className={field === 'email' ? 'sm:col-span-2' : ''}>
                  <label className="block text-sm text-gray-600 mb-1.5 font-medium">{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={form[field] as string}
                    onChange={e => update(field, e.target.value)}
                    className={[
                      'w-full bg-gray-50 border rounded-xl px-4 py-3 text-brand-text placeholder-brand-muted text-sm outline-none focus:border-brand-orange focus:bg-white transition-colors',
                      errors[field] ? 'border-red-400' : 'border-brand-border',
                    ].join(' ')}
                  />
                  {errors[field] && (
                    <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors[field]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Plan Selection */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-brand-text font-semibold text-base">Choose Your Plan</h3>
              {form.plan && (
                <button
                  type="button"
                  onClick={() => setForm(prev => ({ ...prev, plan: null }))}
                  className="text-xs text-brand-orange hover:underline font-medium"
                >
                  Change
                </button>
              )}
            </div>

            {errors.plan && (
              <p className="text-red-500 text-xs mb-3 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> {errors.plan}
              </p>
            )}

            {/* No plan selected — show both option cards */}
            {!form.plan && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(['basic', 'premium'] as Plan[]).map((plan) => {
                  const p = WEBINAR.plans[plan]
                  return (
                    <button
                      key={plan}
                      type="button"
                      onClick={() => {
                        setForm(prev => ({ ...prev, plan }))
                        setErrors(prev => ({ ...prev, plan: '' }))
                      }}
                      className="relative text-left border border-brand-border bg-gray-50 hover:border-brand-orange hover:bg-orange-50 rounded-xl p-4 transition-all duration-200 group"
                    >
                      {plan === 'premium' && (
                        <span className="absolute top-3 right-3 bg-brand-orange text-white text-xs font-bold px-2 py-0.5 rounded-full">
                          Popular
                        </span>
                      )}
                      <p className="font-semibold text-brand-text text-sm mb-1 pr-14">{p.label}</p>
                      <p className="font-display text-2xl text-brand-orange">₹{p.price}</p>
                      <p className="text-xs text-gray-400 mt-1">one-time · no hidden fees</p>
                    </button>
                  )
                })}
              </div>
            )}

            {/* Plan selected — compact indicator */}
            {form.plan && (() => {
              const p = WEBINAR.plans[form.plan]
              return (
                <div className="flex items-center justify-between bg-orange-50 border border-brand-orange rounded-xl px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-brand-orange rounded-lg flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-brand-text text-sm">{p.label} Plan selected</p>
                      <p className="text-xs text-gray-500">One-time · No hidden fees</p>
                    </div>
                  </div>
                  <p className="font-display text-2xl text-brand-orange">₹{p.price}</p>
                </div>
              )
            })()}
          </div>

          {/* Pay Error */}
          {payError && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg p-3">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <p className="text-red-600 text-sm">{payError}</p>
            </div>
          )}

          {/* Submit */}
          <div>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="w-full bg-brand-orange hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-md shadow-brand-orange/20 text-base"
            >
              {loading
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing…</>
                : <>
                    {form.plan
                      ? `Pay ₹${WEBINAR.plans[form.plan].price} · Razorpay`
                      : 'Select a Plan to Continue'
                    }
                  </>
              }
            </button>
            <p className="text-center text-brand-muted text-xs mt-3">🔒 100% secure · Powered by Razorpay</p>
          </div>

        </div>
      </div>
    </section>
  )
}
