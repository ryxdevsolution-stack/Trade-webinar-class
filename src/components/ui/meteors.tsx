import { useEffect, useState } from 'react'

interface MeteorsProps {
  number?: number
}

export function Meteors({ number = 30 }: MeteorsProps) {
  const [items, setItems] = useState<React.CSSProperties[]>([])

  useEffect(() => {
    const generated = Array.from({ length: number }, () => {
      const dur = (Math.random() * 6 + 3).toFixed(2)
      return {
        top:              '-5px',
        left:             Math.floor(Math.random() * window.innerWidth) + 'px',
        animationName:    'meteor-fall',
        animationDuration: `${dur}s`,
        // Negative delay = start mid-flight immediately
        animationDelay:   `-${(Math.random() * parseFloat(dur)).toFixed(2)}s`,
        animationTimingFunction: 'linear',
        animationIterationCount: 'infinite',
      } satisfies React.CSSProperties
    })
    setItems(generated)
  }, [number])

  return (
    <>
      {items.map((style, i) => (
        <span
          key={i}
          className="pointer-events-none absolute h-0.5 w-0.5 rotate-[215deg] rounded-full bg-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)]"
          style={style}
        >
          {/* Tail */}
          <span
            className="absolute top-1/2 -translate-y-1/2 h-px w-[60px] rounded-full"
            style={{ background: 'linear-gradient(to right, rgba(255,255,255,0.9), transparent)' }}
          />
        </span>
      ))}
    </>
  )
}
