import { useState, useRef } from 'react'
import Hero           from './components/Hero'
import WhatYouLearn   from './components/WhatYouLearn'
import LearnSection   from './components/LearnSection'
import PricingCards   from './components/PricingCards'
import BookingForm    from './components/BookingForm'
import Confirmation   from './components/Confirmation'
import Footer         from './components/Footer'
import type { Plan } from './types'

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null)
  const [paymentId, setPaymentId]       = useState('')
  const [confirmed, setConfirmed]       = useState(false)

  const formRef = useRef<HTMLDivElement>(null)

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handlePlanFromCard = (plan: Plan) => {
    setSelectedPlan(plan)
    scrollToForm()
  }

  const handleSuccess = (pid: string, plan: Plan) => {
    setPaymentId(pid)
    setSelectedPlan(plan)
    setConfirmed(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (confirmed && selectedPlan) {
    return (
      <div className="min-h-screen bg-white text-brand-text font-body">
        <Confirmation paymentId={paymentId} plan={selectedPlan} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white text-brand-text font-body">
      <Hero onRegister={scrollToForm} />
      <WhatYouLearn />
      <LearnSection onRegister={scrollToForm} />
      <PricingCards onSelect={handlePlanFromCard} />
      <div ref={formRef}>
        <BookingForm
          initialPlan={selectedPlan}
          onSuccess={handleSuccess}
        />
      </div>
      <Footer />
    </div>
  )
}
