import React, { useState, useEffect } from 'react'
import type { Slot } from '../types'
import { RipplePrice, DrainBar, fmtPrice } from './PriceTicker'
import { CategoryBadge } from './CategoryBadge'

function fmtCountdown(ms: number): string {
  if (ms <= 0) return '00:00:00'
  const s = Math.floor(ms / 1000)
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60]
    .map(v => String(v).padStart(2, '0'))
    .join(':')
}

interface Props {
  slot: Slot
  onLock: (id: string) => void
}

export function SlotCard({ slot, onLock }: Props) {
  const [remaining, setRemaining] = useState(() => Math.max(0, slot.expiresAt - Date.now()))

  useEffect(() => {
    const id = window.setInterval(
      () => setRemaining(Math.max(0, slot.expiresAt - Date.now())),
      500
    )
    return () => window.clearInterval(id)
  }, [slot.expiresAt])

  const isLive = slot.status === 'live'
  const isLocked = slot.status === 'locked'
  const pct =
    slot.basePrice > slot.minFloorPrice
      ? Math.round(((slot.basePrice - slot.currentPrice) / (slot.basePrice - slot.minFloorPrice)) * 100)
      : 0

  const radius = 22
  const circ = 2 * Math.PI * radius
  const totalMs = slot.expiresAt - slot.createdAt
  const ringPct = totalMs > 0 ? Math.max(0, remaining / totalMs) : 0

  return (
    <div
      className={`glass-card${isLive ? ' live' : ''}`}
      style={{ opacity: slot.status === 'expired' ? 0.45 : 1 }}
    >
      {slot.photo && (
        <div style={{ height: 140, overflow: 'hidden', position: 'relative', borderRadius: '20px 20px 0 0' }}>
          <img
            src={slot.photo}
            alt={slot.venueName}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            loading="lazy"
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(6,14,26,0.85) 100%)',
          }} />
          <div style={{
            position: 'absolute', top: 12, left: 12,
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '4px 12px', borderRadius: 999,
            background: isLive ? 'rgba(14,165,233,0.2)' : 'rgba(0,0,0,0.5)',
            border: `1px solid ${isLive ? 'rgba(14,165,233,0.5)' : 'rgba(255,255,255,0.1)'}`,
            backdropFilter: 'blur(8px)',
            fontSize: '0.7rem', fontWeight: 700,
            color: isLive ? '#38bdf8' : '#64748b',
          }}>
            {isLive && <span className="live-dot" style={{ width: 7, height: 7, background: '#38bdf8' }} />}
            {isLocked ? '🧊 FROZEN' : isLive ? 'LIVE — DROPPING' : 'EXPIRED'}
          </div>
          <div style={{ position: 'absolute', top: 12, right: 12 }}>
            <CategoryBadge category={slot.category} emoji={slot.emoji} label={slot.label} />
          </div>
        </div>
      )}

      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div>
          <h3 style={{ fontWeight: 800, fontSize: '1rem', color: '#fff', lineHeight: 1.3, margin: 0 }}>
            {slot.venueName}
          </h3>
          <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', marginTop: 3 }}>
            📅 {slot.date} &nbsp;·&nbsp; 🕐 {slot.timeWindow}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <RipplePrice price={slot.currentPrice} isLive={isLive} />
            {isLive && (
              <div style={{ display: 'flex', gap: 8, fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)' }}>
                <span style={{ textDecoration: 'line-through' }}>{fmtPrice(slot.basePrice)}</span>
                <span style={{ color: '#22d3ee' }}>Floor {fmtPrice(slot.minFloorPrice)}</span>
              </div>
            )}
            {isLocked && (
              <span style={{ fontSize: '0.72rem', color: '#38bdf8', fontWeight: 700 }}>🧊 Price frozen</span>
            )}
          </div>

          {isLive && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <svg width="56" height="56" style={{ transform: 'rotate(-90deg)' }}>
                <circle cx="28" cy="28" r={radius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="3.5" />
                <circle
                  cx="28" cy="28" r={radius} fill="none"
                  stroke="#0ea5e9" strokeWidth="3.5"
                  strokeDasharray={circ}
                  strokeDashoffset={circ * (1 - ringPct)}
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 6px rgba(14,165,233,0.8))', transition: 'stroke-dashoffset 0.5s linear' }}
                />
              </svg>
              <span style={{
                position: 'relative', top: -44, marginBottom: -40,
                fontFamily: '"JetBrains Mono",monospace', fontSize: '0.6rem',
                fontWeight: 700, color: '#38bdf8', textAlign: 'center', letterSpacing: '-0.5px',
              }}>
                {fmtCountdown(remaining)}
              </span>
            </div>
          )}

          {isLocked && slot.lockedByPassCode && (
            <span style={{
              fontFamily: '"JetBrains Mono",monospace', fontSize: '0.72rem',
              color: 'rgba(255,255,255,0.3)', letterSpacing: 1,
            }}>
              #{slot.lockedByPassCode}
            </span>
          )}
        </div>

        {isLive && <DrainBar pct={pct} />}

        {isLive && (
          <button
            className="freeze-btn"
            onClick={() => onLock(slot.id)}
            style={{ width: '100%', textAlign: 'center', fontSize: '0.9rem' }}
          >
            🧊 Freeze This Price
          </button>
        )}

        {isLive && (
          <p style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.25)', textAlign: 'center', margin: 0 }}>
            Drops {fmtPrice(slot.dropAmount)} per interval · Floor {fmtPrice(slot.minFloorPrice)}
          </p>
        )}
      </div>
    </div>
  )
}
