export type Plan = 'basic' | 'premium'

export type FormStep = 1 | 2 | 3 | 4

export interface BookingFormData {
  name: string
  email: string
  phone: string
  city: string
  plan: Plan | null
}

export interface RazorpaySuccessResponse {
  razorpay_payment_id: string
  razorpay_order_id?: string
  razorpay_signature?: string
}

export interface RazorpayOptions {
  key: string
  amount: number
  currency: string
  name: string
  description: string
  image?: string
  handler: (response: RazorpaySuccessResponse) => void
  prefill: {
    name: string
    email: string
    contact: string
  }
  theme: { color: string }
  modal?: { ondismiss?: () => void }
}

export interface RazorpayInstance {
  open: () => void
}

// Extend Window to include Razorpay
declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance
  }
}
