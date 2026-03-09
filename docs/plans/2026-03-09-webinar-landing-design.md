# AV_ESWAR Forex Webinar — Landing Page Design

**Date**: 2026-03-09
**Status**: Approved

---

## Overview

A single-page webinar booking landing page for **AV_ESWAR** (Forex Trader).
Hosted on **GitHub Pages** (static). Payment via **Razorpay frontend-only checkout**.

---

## Webinar Details

| Field | Value |
|---|---|
| Host | AV_ESWAR |
| Topic | Forex Trading |
| Date | March 22, 2026 |
| Time | 7:30 PM IST |
| Duration | 90 minutes |
| Mode | Online (Zoom) |
| Basic Price | ₹299 |
| Premium Price | ₹499 |

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React 18 + TypeScript (Vite) |
| Styling | Tailwind CSS v3 |
| Payment | Razorpay Checkout.js (CDN, frontend-only) |
| State | useState + useReducer |
| Icons | Lucide React |
| Fonts | Bebas Neue (display) + DM Sans (body) |
| Deployment | GitHub Pages via GitHub Actions |

---

## Design

- **Theme**: Dark charcoal/black (#0A0A0A) background, orange (#FF6500) primary accent
- **Reference style**: Equity site component patterns (dual-card pricing, icon+text features, horizontal info strip)
- **Typography**: Bebas Neue for hero headlines, DM Sans for body/form text

---

## Page Sections (scroll order)

1. **Sticky Progress Bar** — always visible at top: `Details → Plan → Payment → Confirmed`
2. **Hero** — AV_ESWAR photo (right) + headline, date/time badge, CTA (left)
3. **What You'll Learn** — 6 icon+text cards in 2-column grid
4. **Webinar Details Strip** — date · time · duration · mode
5. **Pricing Cards** — Basic ₹299 / Premium ₹499 side-by-side
6. **3-Step Booking Form** — inline, scroll-triggered
7. **Confirmation Screen** — success state post-payment

---

## Form Flow

```
Step 1: Personal Details
  - Full Name, Email, Phone, City

Step 2: Choose Plan
  - Basic ₹299: Live access + Recording
  - Premium ₹499: Live + Recording + PDF Notes + Q&A Priority

Step 3: Payment
  - Razorpay popup (key_id + amount + prefill from Step 1)
  - On success → Step 4 Confirmation
  - On failure → inline error message

Step 4: Confirmation
  - Booking confirmed message + payment ID
```

---

## Razorpay Integration (Static / No Backend)

```typescript
// config/razorpay.ts
export const RAZORPAY_KEY_ID = 'rzp_live_XXXXXXXXXX'; // replace with real key

// Flow: load script → open checkout → handle success/failure
// No order_id needed for static site deployment
// User adds their Key ID in config file
```

---

## GitHub Pages Deployment

```yaml
# .github/workflows/deploy.yml
# Trigger: push to main
# Steps: checkout → setup node → install → build → deploy to gh-pages
# Live URL: https://<username>.github.io/Trade-webinar-class/
```

Vite config needs `base: '/Trade-webinar-class/'` for GitHub Pages path.

---

## File Structure

```
Trade-webinar-class/
├── src/
│   ├── components/
│   │   ├── ProgressBar.tsx
│   │   ├── Hero.tsx
│   │   ├── WhatYouLearn.tsx
│   │   ├── WebinarDetails.tsx
│   │   ├── PricingCards.tsx
│   │   ├── BookingForm.tsx
│   │   └── Confirmation.tsx
│   ├── config/
│   │   └── razorpay.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── av-eswar.jpg  (user adds photo)
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── vite.config.ts
├── tailwind.config.ts
└── package.json
```
