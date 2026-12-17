import React, { useEffect, useRef, useState } from 'react'

function fmtINR(n: number): string {
  return '₹' + n.toLocaleString('en-IN')
}

/** Glowing price number with a water-ripple ring on every drop. */
export function RipplePrice({ price, isLive }: { price: number; isLive: boolean }) {
  const [ripple, setRipple] = useState(false)
  const [rippleKey, setRippleKey] = useState(0)
  const prev = useRef(price)

  useEffect(() => {
    if (price < prev.current) {
      setRipple(false)
      const t1 = window.setTimeout(() => {
        setRipple(true)
        setRippleKey(k => k + 1)
      }, 10)
      const t2 = window.setTimeout(() => setRipple(false), 700)
      prev.current = price
      return () => { window.clearTimeout(t1); window.clearTimeout(t2) }
    }
    prev.current = price
  }, [price])

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {ripple && (
        <div key={rippleKey} style={{
          position: 'absolute', inset: '-12px',
          border: '2px solid rgba(14,165,233,0.6)',
          borderRadius: '50%',
          animation: 'rippleOut 0.6s ease-out forwards',
        }} />
      )}
      <span key={price} style={{
        display: 'block',
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '1.6rem', fontWeight: 900,
        color: isLive ? '#38bdf8' : '#64748b',
        textDecoration: isLive ? 'none' : 'line-through',
        animation: 'priceSlide 0.35s ease-out',
        textShadow: isLive ? '0 0 20px rgba(56,189,248,0.5)' : 'none',
      }}>
        {fmtINR(price)}
      </span>
    </div>
  )
}

/** Liquid fill bar showing how far the price has drained from base to floor. */
export function DrainBar({ pct }: { pct: number }) {
  return (
    <div style={{ width: '100%' }}>
      <div className="drain-track">
        <div className="drain-fill" style={{ width: `${Math.min(100, pct)}%` }} />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px' }}>
        <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>Base</span>
        <span style={{ fontSize: '0.65rem', color: '#38bdf8' }}>{pct}% dropped</span>
        <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)' }}>Floor</span>
      </div>
    </div>
  )
}

export function fmtPrice(n: number): string {
  return fmtINR(n)
}
