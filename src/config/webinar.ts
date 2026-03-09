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
      label:       'Basic',
      price:       299,
      amountPaise: 29900,
      features: [
        'Live webinar access',
        'Session recording',
        'Certificate of participation',
        'Telegram group access',
      ],
    },
    premium: {
      label:       'Premium',
      price:       499,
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
    { icon: 'TrendingUp', text: 'Forex market structure & how it moves' },
    { icon: 'BarChart2',  text: 'High-probability entry & exit strategies' },
    { icon: 'Shield',     text: 'Risk management & capital protection' },
    { icon: 'Zap',        text: 'Reading price action & candlestick patterns' },
    { icon: 'Target',     text: 'Setting realistic profit targets' },
    { icon: 'Globe',      text: 'Trading sessions & best times to trade' },
  ],
} as const
