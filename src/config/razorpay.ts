const key = import.meta.env.VITE_RAZORPAY_KEY_ID
if (import.meta.env.DEV && !key) {
  console.warn('⚠️  VITE_RAZORPAY_KEY_ID is not set. Payments will not work.')
}
export const RAZORPAY_KEY_ID = key ?? ''
