export default function WhatYouLearn() {
  const stats = [
    { value: '500+', label: 'Traders Trained'   },
    { value: '3+',   label: 'Years Live Trading' },
    { value: '92%',  label: 'Positive Feedback'  },
    { value: '₹0',   label: 'Hidden Costs'        },
  ]

  const cards = [
    {
      number: '01',
      title: 'Why 90% of Traders Lose Money',
      body: 'Discover the exact psychological and technical mistakes retail traders repeat — and the simple mindset shift that separates consistent earners from the rest.',
      tag: 'Must Know',
      dark: true,
    },
    {
      number: '02',
      title: 'Read the Market Like a Pro',
      body: 'Price action, candlestick patterns and institutional order flow — learn to see what the chart is actually telling you, not what you want to see.',
      tag: 'Strategy',
      dark: false,
    },
    {
      number: '03',
      title: 'Enter Before the Crowd',
      body: 'High-probability entry setups that put you ahead of retail momentum — so you profit from the move, not chase it.',
      tag: 'Edge',
      dark: false,
    },
    {
      number: '04',
      title: 'Protect Your Capital First',
      body: 'The risk management formula professionals use to stay in the game long-term — even through a losing streak.',
      tag: 'Risk',
      dark: true,
    },
    {
      number: '05',
      title: 'Trade With Smart Money',
      body: 'Understand where banks and hedge funds are positioning — and align your trades with institutional flow instead of fighting it.',
      tag: 'Advanced',
      dark: false,
    },
    {
      number: '06',
      title: 'Live Trading Session',
      body: 'Watch AV_ESWAR execute real trades in real-time during the webinar. No theory — just live market decisions explained step by step.',
      tag: 'Live',
      dark: true,
    },
  ]

  return (
    <section className="py-16 sm:py-20" style={{ background: '#F5A623' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-4">
          <p className="text-xs font-bold tracking-widest uppercase mb-3" style={{ color: 'rgba(0,0,0,0.5)' }}>
            What You'll Learn
          </p>
          <h2
            className="font-display leading-none"
            style={{ fontSize: 'clamp(2.5rem,6vw,4rem)', color: '#111' }}
          >
            MASTER THE FOREX MARKET
          </h2>
          <p className="mt-3 text-sm max-w-lg mx-auto" style={{ color: 'rgba(0,0,0,0.65)' }}>
            This isn't another generic trading course. Every session is built around
            what actually works in live markets — taught by someone who does it daily.
          </p>
        </div>

        {/* Trust stats strip */}
        <div className="flex flex-wrap justify-center gap-8 mb-10 py-5 border-y border-black/10">
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="font-display text-3xl" style={{ color: '#111' }}>{value}</p>
              <p className="text-xs font-medium mt-0.5" style={{ color: 'rgba(0,0,0,0.55)' }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Bento card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card) => (
            <div
              key={card.number}
              className="relative rounded-2xl p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1"
              style={{
                background:  card.dark ? '#111111' : '#FFFFFF',
                boxShadow:   card.dark
                  ? '0 8px 32px rgba(0,0,0,0.25)'
                  : '0 4px 20px rgba(0,0,0,0.08)',
                minHeight: 210,
              }}
            >
              {/* Tag + number row */}
              <div className="flex items-start justify-between mb-4">
                <span
                  className="text-xs font-bold px-2.5 py-1 rounded-full"
                  style={{
                    background: card.dark ? 'rgba(255,101,0,0.15)' : 'rgba(255,101,0,0.1)',
                    color: '#FF6500',
                  }}
                >
                  {card.tag}
                </span>
                <span
                  className="font-display text-4xl leading-none select-none"
                  style={{ color: card.dark ? 'rgba(255,101,0,0.2)' : 'rgba(255,101,0,0.12)' }}
                >
                  {card.number}
                </span>
              </div>

              {/* Content */}
              <div>
                <h3
                  className="font-semibold text-base mb-2 leading-snug"
                  style={{ color: card.dark ? '#FFFFFF' : '#111111' }}
                >
                  {card.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: card.dark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.55)' }}
                >
                  {card.body}
                </p>
              </div>

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full"
                style={{
                  background: card.dark
                    ? 'linear-gradient(to right, #FF6500, transparent)'
                    : 'linear-gradient(to right, rgba(255,101,0,0.35), transparent)',
                }}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
