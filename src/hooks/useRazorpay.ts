import { RAZORPAY_KEY_ID } from '../config/razorpay'
import { WEBINAR } from '../config/webinar'
import type { BookingFormData, Plan, RazorpaySuccessResponse } from '../types'

export function useRazorpay() {
  const openCheckout = (
    formData: BookingFormData,
    plan: Plan,
    onSuccess: (response: RazorpaySuccessResponse) => void,
    onFailure: (msg: string) => void,
  ) => {
    if (!window.Razorpay) {
      onFailure('Payment gateway not loaded. Please refresh and try again.')
      return
    }

    const planConfig = WEBINAR.plans[plan]

    const options = {
      key:         RAZORPAY_KEY_ID,
      amount:      planConfig.amountPaise,
      currency:    'INR',
      name:        'AV_ESWAR Forex Webinar',
      description: `${planConfig.label} Plan — ${WEBINAR.date}`,
      handler:     onSuccess,
      prefill: {
        name:    formData.name,
        email:   formData.email,
        contact: formData.phone,
      },
      theme: { color: '#FF6500' },
      modal: { ondismiss: () => onFailure('Payment cancelled') },
    }

    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  return { openCheckout }
}
