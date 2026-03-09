# AV_ESWAR Forex Webinar Landing Page — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a single-page Forex webinar booking landing page for AV_ESWAR with Razorpay payment, hosted on GitHub Pages.

**Architecture:** Vite + React 18 + TypeScript + Tailwind CSS. Single `App.tsx` that holds multi-step booking form state. Seven focused sub-components. Razorpay loads via CDN script tag injected at runtime — no backend needed.

**Tech Stack:** Vite 5, React 18, TypeScript 5, Tailwind CSS v3, Lucide React, Razorpay Checkout.js (CDN), GitHub Actions (gh-pages deploy)

---

## Task 1: Scaffold Vite + React + TypeScript project

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`
- Create: `src/main.tsx`, `src/App.tsx`, `src/index.css`

**Step 1: Initialise project**

```bash
cd /home/development1/Desktop/Trade-webinar-class
npm create vite@latest . -- --template react-ts
```
When prompted "Current directory is not empty" → select **Ignore files and continue**.
Select: **React** → **TypeScript**

**Step 2: Install dependencies**

```bash
npm install
npm install -D tailwindcss@3 postcss autoprefixer
npm install lucide-react
npx tailwindcss init -p
```

**Step 3: Configure Tailwind**

Replace contents of `tailwind.config.js`:

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          orange: '#FF6500',
          dark:   '#0A0A0A',
          card:   '#111111',
          border: '#1F1F1F',
          muted:  '#6B7280',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'cursive'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
```

**Step 4: Replace `src/index.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@400;500;600;700&display=swap');

* { box-sizing: border-box; }

body {
  background-color: #0A0A0A;
  color: #FFFFFF;
  font-family: 'DM Sans', sans-serif;
  margin: 0;
}

html { scroll-behavior: smooth; }
```

**Step 5: Configure Vite for GitHub Pages**

Replace `vite.config.ts`:

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/Trade-webinar-class/',
})
```

**Step 6: Update `index.html` head**

Add inside `<head>` after `<title>`:
```html
<title>AV_ESWAR Forex Webinar — March 22, 2026</title>
<meta name="description" content="Join AV_ESWAR for a live Forex trading webinar. Learn proven strategies from a professional trader. Register now." />
<script src="https://checkout.razorpay.com/v1/checkout.js"></script>
```

**Step 7: Clear `src/App.tsx`** to:

```tsx
export default function App() {
  return <div className="min-h-screen bg-brand-dark text-white">Hello</div>
}
```

**Step 8: Run dev server to verify**

```bash
npm run dev
```

Expected: Browser shows dark page with "Hello". No console errors.

**Step 9: Commit**

```bash
git add .
git commit -m "feat: scaffold vite react ts tailwind project"
```

---

## Task 2: Create types and config

**Files:**
- Create: `src/types/index.ts`
- Create: `src/config/webinar.ts`
- Create: `src/config/razorpay.ts`

**Step 1: Create `src/types/index.ts`**

```ts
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

// Extend Window to include Razorpay
declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance
  }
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
```

**Step 2: Create `src/config/webinar.ts`**

```ts
export const WEBINAR = {
  host:     'AV_ESWAR',
  topic:    'FOREX TRADING',
  tagline:  'POV: Trader',
  date:     'March 22, 2026',
  time:     '7:30 PM IST',
  duration: '90 Minutes',
  mode:     'Online · Zoom',
  plans: {
    basic: {
      label:    'Basic',
      price:    299,
      amountPaise: 29900,          // Razorpay uses paise (1 INR = 100 paise)
      features: [
        'Live webinar access',
        'Session recording',
        'Certificate of participation',
        'Telegram group access',
      ],
    },
    premium: {
      label:    'Premium',
      price:    499,
      amountPaise: 49900,
      features: [
        'Live webinar access',
        'Session recording',
        'Certificate of participation',
        'Telegram group access',
        'Priority Q&A session',
        'PDF strategy notes',
        '30-day community access',
      ],
    },
  },
  learnings: [
    { icon: 'TrendingUp',   text: 'Forex market structure & how it moves' },
    { icon: 'BarChart2',    text: 'High-probability entry & exit strategies' },
    { icon: 'Shield',       text: 'Risk management & capital protection' },
    { icon: 'Zap',          text: 'Reading price action & candlestick patterns' },
    { icon: 'Target',       text: 'Setting realistic profit targets' },
    { icon: 'Globe',        text: 'Trading sessions & best times to trade' },
  ],
} as const
```

**Step 3: Create `src/config/razorpay.ts`**

```ts
// ⚠️  Replace with your actual Razorpay Key ID from dashboard.razorpay.com
// Use rzp_test_XXXX for testing, rzp_live_XXXX for production
export const RAZORPAY_KEY_ID = 'rzp_test_REPLACE_WITH_YOUR_KEY'
```

**Step 4: Commit**

```bash
git add src/types src/config
git commit -m "feat: add webinar config and typescript types"
```

---

## Task 3: ProgressBar component

**Files:**
- Create: `src/components/ProgressBar.tsx`

**Step 1: Create `src/components/ProgressBar.tsx`**

```tsx
import type { FormStep } from '../types'

const STEPS = [
  { id: 1, label: 'Details'   },
  { id: 2, label: 'Plan'      },
  { id: 3, label: 'Payment'   },
  { id: 4, label: 'Confirmed' },
]

interface Props {
  currentStep: FormStep
}

export default function ProgressBar({ currentStep }: Props) {
  return (
    <div className="sticky top-0 z-50 bg-brand-dark/95 backdrop-blur border-b border-brand-border">
      <div className="max-w-4xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between relative">
          {/* connector line */}
          <div className="absolute top-4 left-0 right-0 h-px bg-brand-border" />

          {STEPS.map((step, i) => {
            const done    = currentStep > step.id
            const active  = currentStep === step.id
            return (
              <div key={step.id} className="relative flex flex-col items-center gap-1 z-10">
                <div
                  className={`
                    w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                    transition-all duration-300
                    ${done   ? 'bg-brand-orange text-white'                         : ''}
                    ${active ? 'bg-brand-orange text-white ring-4 ring-brand-orange/30' : ''}
                    ${!done && !active ? 'bg-brand-card border border-brand-border text-brand-muted' : ''}
                  `}
                >
                  {done ? '✓' : step.id}
                </div>
                <span
                  className={`text-xs font-medium hidden sm:block
                    ${active || done ? 'text-brand-orange' : 'text-brand-muted'}
                  `}
                >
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
```

**Step 2: Wire into App.tsx temporarily to verify**

```tsx
import ProgressBar from './components/ProgressBar'

export default function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-white">
      <ProgressBar currentStep={2} />
    </div>
  )
}
```

**Step 3: Run dev and verify**

```bash
npm run dev
```

Expected: Dark page with a sticky top bar showing 4 steps. Step 2 "Plan" is orange and has a ring. Steps 1 is orange (done). Steps 3–4 are grey.

**Step 4: Commit**

```bash
git add src/components/ProgressBar.tsx src/App.tsx
git commit -m "feat: add sticky progress bar component"
```

---

## Task 4: Hero section

**Files:**
- Create: `src/components/Hero.tsx`
- Add: `public/av-eswar.jpg` — user must add their own photo file here

**Step 1: Create `src/components/Hero.tsx`**

```tsx
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { WEBINAR } from '../config/webinar'

interface Props {
  onRegister: () => void
}

export default function Hero({ onRegister }: Props) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(#FF6500 1px, transparent 1px), linear-gradient(90deg, #FF6500 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Orange glow top-right */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-orange/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left — Text content */}
          <div className="order-2 lg:order-1">
            {/* Verified badge */}
            <div className="inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/30 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 bg-brand-orange rounded-full animate-pulse" />
              <span className="text-brand-orange text-sm font-medium">✓ {WEBINAR.host}</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-7xl sm:text-8xl leading-none tracking-wide text-white mb-2">
              {WEBINAR.topic}
            </h1>
            <p className="font-display text-3xl sm:text-4xl text-brand-orange tracking-widest mb-6">
              {WEBINAR.tagline}
            </p>

            <p className="text-gray-400 text-lg mb-8 max-w-md">
              Learn proven Forex strategies from a professional trader in this
              live, interactive webinar. Limited seats available.
            </p>

            {/* Date / Time badges */}
            <div className="flex flex-wrap gap-3 mb-10">
              <div className="flex items-center gap-2 bg-brand-card border border-brand-border rounded-lg px-4 py-2">
                <Calendar className="w-4 h-4 text-brand-orange" />
                <span className="text-sm text-gray-300">{WEBINAR.date}</span>
              </div>
              <div className="flex items-center gap-2 bg-brand-card border border-brand-border rounded-lg px-4 py-2">
                <Clock className="w-4 h-4 text-brand-orange" />
                <span className="text-sm text-gray-300">{WEBINAR.time} · {WEBINAR.duration}</span>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={onRegister}
              className="
                group inline-flex items-center gap-3
                bg-brand-orange hover:bg-orange-600
                text-white font-semibold text-lg
                px-8 py-4 rounded-xl
                transition-all duration-200
                shadow-lg shadow-brand-orange/25
                hover:shadow-brand-orange/40 hover:scale-105
              "
            >
              Reserve My Seat
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-brand-muted text-sm mt-4">
              🔒 Secure payment · Instant confirmation
            </p>
          </div>

          {/* Right — Photo */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-orange/30 to-transparent blur-2xl scale-110" />

              {/* Photo or placeholder */}
              <div className="relative w-72 sm:w-96 aspect-[3/4] rounded-2xl overflow-hidden border border-brand-orange/20">
                <img
                  src="./av-eswar.jpg"
                  alt="AV_ESWAR — Forex Trader"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback if photo not added yet
                    const el = e.currentTarget
                    el.style.display = 'none'
                    const parent = el.parentElement!
                    parent.style.background = 'linear-gradient(135deg, #1a1a1a, #0d0d0d)'
                    parent.innerHTML += `
                      <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;">
                        <div style="width:80px;height:80px;border-radius:50%;background:#FF6500;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:bold;">A</div>
                        <span style="color:#FF6500;font-size:18px;font-weight:700;letter-spacing:2px;">AV_ESWAR</span>
                        <span style="color:#6b7280;font-size:13px;">Add photo: public/av-eswar.jpg</span>
                      </div>
                    `
                  }}
                />

                {/* Bottom overlay */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <p className="font-display text-2xl text-white tracking-wider">{WEBINAR.host}</p>
                  <p className="text-brand-orange text-sm">Professional Forex Trader</p>
                </div>
              </div>

              {/* Floating seats badge */}
              <div className="absolute -bottom-4 -right-4 bg-brand-orange text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg animate-bounce">
                🔥 Limited Seats
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
```

**Step 2: Wire Hero into App.tsx**

```tsx
import ProgressBar from './components/ProgressBar'
import Hero from './components/Hero'
import { useState } from 'react'
import type { FormStep } from './types'

export default function App() {
  const [step, setStep] = useState<FormStep>(1)

  const scrollToForm = () => {
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-brand-dark text-white font-body">
      <ProgressBar currentStep={step} />
      <Hero onRegister={scrollToForm} />
    </div>
  )
}
```

**Step 3: Add photo placeholder**

```bash
# User should add their own photo as public/av-eswar.jpg
# The component has a fallback if the file is missing
touch public/.gitkeep
```

**Step 4: Run dev and verify**

Expected: Dark hero with grid background, orange glow, left text with headline "FOREX TRADING", right side shows photo or fallback. "Reserve My Seat" button is orange.

**Step 5: Commit**

```bash
git add src/components/Hero.tsx src/App.tsx public/.gitkeep
git commit -m "feat: add hero section with photo, CTA, and date badges"
```

---

## Task 5: WhatYouLearn section

**Files:**
- Create: `src/components/WhatYouLearn.tsx`

**Step 1: Create `src/components/WhatYouLearn.tsx`**

```tsx
import {
  TrendingUp, BarChart2, Shield, Zap, Target, Globe, LucideIcon
} from 'lucide-react'
import { WEBINAR } from '../config/webinar'

const ICON_MAP: Record<string, LucideIcon> = {
  TrendingUp, BarChart2, Shield, Zap, Target, Globe,
}

export default function WhatYouLearn() {
  return (
    <section className="py-20 border-t border-brand-border">
      <div className="max-w-5xl mx-auto px-4">

        <div className="text-center mb-12">
          <p className="text-brand-orange text-sm font-semibold tracking-widest uppercase mb-3">
            What You'll Learn
          </p>
          <h2 className="font-display text-5xl text-white">
            MASTER THE FOREX MARKET
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WEBINAR.learnings.map((item, i) => {
            const Icon = ICON_MAP[item.icon]
            return (
              <div
                key={i}
                className="
                  group flex items-start gap-4
                  bg-brand-card border border-brand-border
                  hover:border-brand-orange/40
                  rounded-xl p-5
                  transition-all duration-200
                  hover:bg-brand-orange/5
                "
              >
                <div className="flex-shrink-0 w-10 h-10 bg-brand-orange/10 border border-brand-orange/20 rounded-lg flex items-center justify-center group-hover:bg-brand-orange/20 transition-colors">
                  {Icon && <Icon className="w-5 h-5 text-brand-orange" />}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed pt-1.5">{item.text}</p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
```

**Step 2: Add to App.tsx**

```tsx
import WhatYouLearn from './components/WhatYouLearn'
// ... after <Hero>
<WhatYouLearn />
```

**Step 3: Commit**

```bash
git add src/components/WhatYouLearn.tsx src/App.tsx
git commit -m "feat: add what you'll learn section with icon cards"
```

---

## Task 6: WebinarDetails strip

**Files:**
- Create: `src/components/WebinarDetails.tsx`

**Step 1: Create `src/components/WebinarDetails.tsx`**

```tsx
import { Calendar, Clock, Timer, Monitor } from 'lucide-react'
import { WEBINAR } from '../config/webinar'

const DETAILS = [
  { icon: Calendar, label: 'Date',     value: WEBINAR.date     },
  { icon: Clock,    label: 'Time',     value: WEBINAR.time     },
  { icon: Timer,    label: 'Duration', value: WEBINAR.duration },
  { icon: Monitor,  label: 'Mode',     value: WEBINAR.mode     },
]

export default function WebinarDetails() {
  return (
    <section className="py-12 border-t border-brand-border">
      <div className="max-w-5xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {DETAILS.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex flex-col items-center text-center bg-brand-card border border-brand-border rounded-xl p-6 gap-3"
            >
              <div className="w-12 h-12 bg-brand-orange/10 border border-brand-orange/20 rounded-full flex items-center justify-center">
                <Icon className="w-5 h-5 text-brand-orange" />
              </div>
              <div>
                <p className="text-brand-muted text-xs uppercase tracking-widest mb-1">{label}</p>
                <p className="text-white font-semibold text-sm">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

**Step 2: Add to App.tsx after `<WhatYouLearn />`**

```tsx
import WebinarDetails from './components/WebinarDetails'
// ...
<WebinarDetails />
```

**Step 3: Commit**

```bash
git add src/components/WebinarDetails.tsx src/App.tsx
git commit -m "feat: add webinar details strip with date/time/mode"
```

---

## Task 7: PricingCards component

**Files:**
- Create: `src/components/PricingCards.tsx`

**Step 1: Create `src/components/PricingCards.tsx`**

```tsx
import { Check, Star } from 'lucide-react'
import { WEBINAR } from '../config/webinar'
import type { Plan } from '../types'

interface Props {
  onSelect: (plan: Plan) => void
}

export default function PricingCards({ onSelect }: Props) {
  return (
    <section className="py-20 border-t border-brand-border">
      <div className="max-w-5xl mx-auto px-4">

        <div className="text-center mb-12">
          <p className="text-brand-orange text-sm font-semibold tracking-widest uppercase mb-3">
            Choose Your Seat
          </p>
          <h2 className="font-display text-5xl text-white">
            PICK YOUR PLAN
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">

          {/* Basic */}
          <div className="bg-brand-card border border-brand-border rounded-2xl p-8 flex flex-col">
            <div className="mb-6">
              <p className="text-brand-muted text-sm uppercase tracking-widest mb-2">Basic</p>
              <div className="flex items-end gap-1">
                <span className="font-display text-6xl text-white">₹{WEBINAR.plans.basic.price}</span>
                <span className="text-brand-muted mb-2">/ seat</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {WEBINAR.plans.basic.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-gray-300 text-sm">
                  <Check className="w-4 h-4 text-brand-orange flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={() => onSelect('basic')}
              className="w-full border border-brand-orange text-brand-orange hover:bg-brand-orange hover:text-white font-semibold py-3 rounded-xl transition-all duration-200"
            >
              Get Basic
            </button>
          </div>

          {/* Premium — highlighted */}
          <div className="bg-brand-card border-2 border-brand-orange rounded-2xl p-8 flex flex-col relative overflow-hidden">
            {/* Popular badge */}
            <div className="absolute top-4 right-4 bg-brand-orange text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Star className="w-3 h-3" />
              Popular
            </div>

            <div className="mb-6">
              <p className="text-brand-orange text-sm uppercase tracking-widest mb-2">Premium</p>
              <div className="flex items-end gap-1">
                <span className="font-display text-6xl text-white">₹{WEBINAR.plans.premium.price}</span>
                <span className="text-brand-muted mb-2">/ seat</span>
              </div>
            </div>

            <ul className="space-y-3 mb-8 flex-1">
              {WEBINAR.plans.premium.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-gray-300 text-sm">
                  <Check className="w-4 h-4 text-brand-orange flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={() => onSelect('premium')}
              className="w-full bg-brand-orange hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-brand-orange/25"
            >
              Get Premium
            </button>
          </div>

        </div>
      </div>
    </section>
  )
}
```

**Step 2: Add to App.tsx after `<WebinarDetails />`**

```tsx
import PricingCards from './components/PricingCards'
// placeholder handler for now:
<PricingCards onSelect={(plan) => console.log(plan)} />
```

**Step 3: Commit**

```bash
git add src/components/PricingCards.tsx src/App.tsx
git commit -m "feat: add pricing cards with basic/premium comparison"
```

---

## Task 8: BookingForm — 3-step form

**Files:**
- Create: `src/components/BookingForm.tsx`
- Create: `src/hooks/useRazorpay.ts`

**Step 1: Create `src/hooks/useRazorpay.ts`**

```ts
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
      theme:  { color: '#FF6500' },
      modal:  { ondismiss: () => onFailure('Payment cancelled') },
    }

    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  return { openCheckout }
}
```

**Step 2: Create `src/components/BookingForm.tsx`**

```tsx
import { useState } from 'react'
import { Check, AlertCircle, ChevronRight, ChevronLeft, Loader2 } from 'lucide-react'
import { WEBINAR } from '../config/webinar'
import { useRazorpay } from '../hooks/useRazorpay'
import type { BookingFormData, FormStep, Plan, RazorpaySuccessResponse } from '../types'

interface Props {
  initialPlan?: Plan | null
  currentStep: FormStep
  onStepChange: (step: FormStep) => void
  onSuccess: (paymentId: string, plan: Plan) => void
}

const EMPTY_FORM: BookingFormData = {
  name: '', email: '', phone: '', city: '', plan: null,
}

export default function BookingForm({ initialPlan, currentStep, onStepChange, onSuccess }: Props) {
  const [form, setForm] = useState<BookingFormData>({ ...EMPTY_FORM, plan: initialPlan ?? null })
  const [errors, setErrors] = useState<Partial<BookingFormData>>({})
  const [payError, setPayError] = useState('')
  const [loading, setLoading] = useState(false)
  const { openCheckout } = useRazorpay()

  const update = (field: keyof BookingFormData, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: '' }))
  }

  const validateStep1 = () => {
    const e: Partial<BookingFormData> = {}
    if (!form.name.trim())                        e.name  = 'Name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email required'
    if (!/^[6-9]\d{9}$/.test(form.phone))         e.phone = 'Valid 10-digit Indian mobile required'
    if (!form.city.trim())                         e.city  = 'City is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleNextFromStep1 = () => {
    if (validateStep1()) onStepChange(2)
  }

  const handlePlanSelect = (plan: Plan) => {
    setForm(prev => ({ ...prev, plan }))
    onStepChange(3)
  }

  const handlePayment = () => {
    if (!form.plan) return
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

  return (
    <section id="booking-form" className="py-20 border-t border-brand-border">
      <div className="max-w-xl mx-auto px-4">

        <div className="text-center mb-10">
          <p className="text-brand-orange text-sm font-semibold tracking-widest uppercase mb-3">
            Register Now
          </p>
          <h2 className="font-display text-5xl text-white">
            BOOK YOUR SEAT
          </h2>
        </div>

        <div className="bg-brand-card border border-brand-border rounded-2xl p-6 sm:p-8">

          {/* STEP 1 — Personal Details */}
          {currentStep === 1 && (
            <div>
              <h3 className="text-white font-semibold text-lg mb-6">Your Details</h3>
              <div className="space-y-4">
                {(
                  [
                    { field: 'name',  label: 'Full Name',    type: 'text',  placeholder: 'Your full name'       },
                    { field: 'email', label: 'Email Address', type: 'email', placeholder: 'you@email.com'        },
                    { field: 'phone', label: 'Mobile Number', type: 'tel',   placeholder: '10-digit mobile'      },
                    { field: 'city',  label: 'City',          type: 'text',  placeholder: 'Your city'            },
                  ] as const
                ).map(({ field, label, type, placeholder }) => (
                  <div key={field}>
                    <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
                    <input
                      type={type}
                      placeholder={placeholder}
                      value={form[field]}
                      onChange={e => update(field, e.target.value)}
                      className={`
                        w-full bg-brand-dark border rounded-xl px-4 py-3 text-white
                        placeholder-brand-muted text-sm outline-none
                        focus:border-brand-orange transition-colors
                        ${errors[field] ? 'border-red-500' : 'border-brand-border'}
                      `}
                    />
                    {errors[field] && (
                      <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors[field]}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <button
                onClick={handleNextFromStep1}
                className="w-full mt-6 bg-brand-orange hover:bg-orange-600 text-white font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2"
              >
                Continue <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 2 — Choose Plan */}
          {currentStep === 2 && (
            <div>
              <button onClick={() => onStepChange(1)} className="flex items-center gap-1 text-brand-muted text-sm hover:text-white mb-6 transition-colors">
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <h3 className="text-white font-semibold text-lg mb-6">Choose Your Plan</h3>
              <div className="space-y-4">
                {(['basic', 'premium'] as Plan[]).map((plan) => {
                  const p = WEBINAR.plans[plan]
                  const selected = form.plan === plan
                  return (
                    <button
                      key={plan}
                      onClick={() => handlePlanSelect(plan)}
                      className={`
                        w-full text-left border rounded-xl p-5 transition-all duration-200
                        ${selected
                          ? 'border-brand-orange bg-brand-orange/10'
                          : 'border-brand-border hover:border-brand-orange/50'}
                      `}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold text-white">{p.label}</span>
                        <span className="font-display text-2xl text-brand-orange">₹{p.price}</span>
                      </div>
                      <ul className="space-y-1.5">
                        {p.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-gray-400 text-xs">
                            <Check className="w-3.5 h-3.5 text-brand-orange flex-shrink-0" /> {f}
                          </li>
                        ))}
                      </ul>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* STEP 3 — Payment */}
          {currentStep === 3 && form.plan && (
            <div>
              <button onClick={() => onStepChange(2)} className="flex items-center gap-1 text-brand-muted text-sm hover:text-white mb-6 transition-colors">
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
              <h3 className="text-white font-semibold text-lg mb-6">Order Summary</h3>

              {/* Summary */}
              <div className="bg-brand-dark border border-brand-border rounded-xl p-4 mb-6 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Name</span>
                  <span className="text-white">{form.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Email</span>
                  <span className="text-white">{form.email}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Plan</span>
                  <span className="text-brand-orange font-semibold capitalize">{form.plan}</span>
                </div>
                <div className="border-t border-brand-border pt-2 flex justify-between font-semibold">
                  <span className="text-gray-300">Total</span>
                  <span className="text-white font-display text-xl">
                    ₹{WEBINAR.plans[form.plan].price}
                  </span>
                </div>
              </div>

              {payError && (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-lg p-3 mb-4">
                  <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0" />
                  <p className="text-red-400 text-sm">{payError}</p>
                </div>
              )}

              <button
                onClick={handlePayment}
                disabled={loading}
                className="w-full bg-brand-orange hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-orange/25"
              >
                {loading
                  ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing…</>
                  : <>Pay ₹{WEBINAR.plans[form.plan].price} · Razorpay</>
                }
              </button>

              <p className="text-center text-brand-muted text-xs mt-3">🔒 100% secure · Powered by Razorpay</p>
            </div>
          )}

        </div>
      </div>
    </section>
  )
}
```

**Step 3: Commit**

```bash
git add src/hooks/useRazorpay.ts src/components/BookingForm.tsx
git commit -m "feat: add 3-step booking form with razorpay integration"
```

---

## Task 9: Confirmation component

**Files:**
- Create: `src/components/Confirmation.tsx`

**Step 1: Create `src/components/Confirmation.tsx`**

```tsx
import { CheckCircle, Calendar, Clock, Copy } from 'lucide-react'
import { useState } from 'react'
import { WEBINAR } from '../config/webinar'
import type { Plan } from '../types'

interface Props {
  paymentId: string
  plan: Plan
}

export default function Confirmation({ paymentId, plan }: Props) {
  const [copied, setCopied] = useState(false)

  const copyId = () => {
    navigator.clipboard.writeText(paymentId)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-md w-full text-center">

        {/* Success icon */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-green-500/10 border-2 border-green-500/30 rounded-full flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
        </div>

        <h1 className="font-display text-5xl text-white mb-2">YOU'RE IN!</h1>
        <p className="text-gray-400 mb-8">
          Your seat for the <span className="text-brand-orange font-semibold">{WEBINAR.plans[plan].label} Plan</span> is confirmed.
          Check your email for the Zoom link.
        </p>

        {/* Booking card */}
        <div className="bg-brand-card border border-brand-border rounded-2xl p-6 mb-6 text-left space-y-3">
          <div className="flex items-center gap-3 pb-3 border-b border-brand-border">
            <div className="w-10 h-10 bg-brand-orange/10 border border-brand-orange/20 rounded-lg flex items-center justify-center">
              <span className="font-display text-brand-orange text-lg">A</span>
            </div>
            <div>
              <p className="text-white font-semibold">{WEBINAR.host} — {WEBINAR.topic}</p>
              <p className="text-brand-muted text-xs">{WEBINAR.plans[plan].label} Plan</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Calendar className="w-4 h-4 text-brand-orange" />
            {WEBINAR.date}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Clock className="w-4 h-4 text-brand-orange" />
            {WEBINAR.time} · {WEBINAR.duration}
          </div>

          {/* Payment ID */}
          <div className="pt-3 border-t border-brand-border">
            <p className="text-brand-muted text-xs mb-1">Payment ID</p>
            <div className="flex items-center gap-2">
              <code className="text-green-400 text-xs font-mono flex-1 truncate">{paymentId}</code>
              <button onClick={copyId} className="text-brand-muted hover:text-white transition-colors">
                {copied ? <CheckCircle className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        <p className="text-brand-muted text-sm">
          Questions? Reach out on Telegram or Instagram{' '}
          <span className="text-brand-orange">@AV_ESWAR</span>
        </p>
      </div>
    </section>
  )
}
```

**Step 2: Commit**

```bash
git add src/components/Confirmation.tsx
git commit -m "feat: add confirmation screen with payment ID and booking details"
```

---

## Task 10: Wire everything in App.tsx

**Files:**
- Modify: `src/App.tsx`

**Step 1: Replace `src/App.tsx` with final version**

```tsx
import { useState, useRef } from 'react'
import ProgressBar    from './components/ProgressBar'
import Hero           from './components/Hero'
import WhatYouLearn   from './components/WhatYouLearn'
import WebinarDetails from './components/WebinarDetails'
import PricingCards   from './components/PricingCards'
import BookingForm    from './components/BookingForm'
import Confirmation   from './components/Confirmation'
import type { FormStep, Plan } from './types'

export default function App() {
  const [step, setStep]         = useState<FormStep>(1)
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null)
  const [paymentId, setPaymentId]       = useState('')
  const [confirmed, setConfirmed]       = useState(false)

  const formRef = useRef<HTMLDivElement>(null)

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  const handlePlanFromCard = (plan: Plan) => {
    setSelectedPlan(plan)
    setStep(2)
    scrollToForm()
  }

  const handleSuccess = (pid: string, plan: Plan) => {
    setPaymentId(pid)
    setSelectedPlan(plan)
    setStep(4)
    setConfirmed(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (confirmed) {
    return (
      <div className="min-h-screen bg-brand-dark text-white font-body">
        <ProgressBar currentStep={4} />
        <Confirmation paymentId={paymentId} plan={selectedPlan!} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-brand-dark text-white font-body">
      <ProgressBar currentStep={step} />
      <Hero onRegister={scrollToForm} />
      <WhatYouLearn />
      <WebinarDetails />
      <PricingCards onSelect={handlePlanFromCard} />
      <div ref={formRef}>
        <BookingForm
          initialPlan={selectedPlan}
          currentStep={step}
          onStepChange={setStep}
          onSuccess={handleSuccess}
        />
      </div>
    </div>
  )
}
```

**Step 2: Run full dev check**

```bash
npm run dev
```

Expected: Full page renders — hero, learnings, details, pricing, form. Clicking "Get Basic" or "Get Premium" scrolls to form with plan pre-selected at Step 2.

**Step 3: Commit**

```bash
git add src/App.tsx
git commit -m "feat: wire all components together in App.tsx with full state flow"
```

---

## Task 11: GitHub Actions deploy workflow

**Files:**
- Create: `.github/workflows/deploy.yml`

**Step 1: Create `.github/workflows/deploy.yml`**

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Setup Pages
        uses: actions/configure-pages@v4

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: dist

      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

**Step 2: Enable GitHub Pages in repo settings**

After pushing, go to:
`GitHub repo → Settings → Pages → Source → GitHub Actions`

**Step 3: Add `.gitignore` entries**

Make sure `node_modules` and `dist` are in `.gitignore`:
```
node_modules
dist
```

**Step 4: Commit and push**

```bash
git add .github/workflows/deploy.yml .gitignore
git commit -m "feat: add github actions deploy workflow for github pages"
git push origin main
```

Expected: GitHub Actions runs, site deploys to `https://<username>.github.io/Trade-webinar-class/`

---

## Task 12: Add Razorpay key and final check

**Step 1: Get your Razorpay Key ID**

1. Log in at dashboard.razorpay.com
2. Go to Settings → API Keys
3. Generate Test Key (for testing) or Live Key (for real payments)
4. Copy the Key ID (starts with `rzp_test_` or `rzp_live_`)

**Step 2: Update `src/config/razorpay.ts`**

```ts
export const RAZORPAY_KEY_ID = 'rzp_test_YOUR_ACTUAL_KEY_HERE'
```

**Step 3: Test payment flow**

With test key, use Razorpay test card:
- Card: `4111 1111 1111 1111`
- Expiry: Any future date
- CVV: Any 3 digits
- OTP: `1234 1234`

**Step 4: Add your photo**

```bash
# Copy your AV_ESWAR photo to:
# public/av-eswar.jpg
# (JPG, portrait orientation recommended)
```

**Step 5: Final build check**

```bash
npm run build
```

Expected: `dist/` folder created, no TypeScript errors.

**Step 6: Final commit and push**

```bash
git add src/config/razorpay.ts public/av-eswar.jpg
git commit -m "feat: add razorpay key config and hero photo"
git push origin main
```

---

## Summary

| Task | Component | Commit |
|---|---|---|
| 1 | Project scaffold | `feat: scaffold vite react ts tailwind project` |
| 2 | Types + config | `feat: add webinar config and typescript types` |
| 3 | ProgressBar | `feat: add sticky progress bar component` |
| 4 | Hero | `feat: add hero section with photo, CTA, and date badges` |
| 5 | WhatYouLearn | `feat: add what you'll learn section with icon cards` |
| 6 | WebinarDetails | `feat: add webinar details strip with date/time/mode` |
| 7 | PricingCards | `feat: add pricing cards with basic/premium comparison` |
| 8 | BookingForm + Razorpay | `feat: add 3-step booking form with razorpay integration` |
| 9 | Confirmation | `feat: add confirmation screen with payment ID and booking details` |
| 10 | App.tsx wiring | `feat: wire all components together in App.tsx with full state flow` |
| 11 | GitHub Actions | `feat: add github actions deploy workflow for github pages` |
| 12 | Key + photo | `feat: add razorpay key config and hero photo` |
