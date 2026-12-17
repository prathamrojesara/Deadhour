import React from 'react'
import type { Booking } from '../types'
import { fmtPrice } from './PriceTicker'

interface Props {
  booking: Booking
  onClose: () => void
}

export function BookingPassModal({ booking, onClose }: Props) {
  const frozenAt = new Date(booking.lockedAt).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 16, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(12px)',
      }}
    >
      <div
        className="pass-modal-inner"
        onClick={e => e.stopPropagation()}
        style={{
          background: 'rgba(6,14,26,0.92)',
          border: '1px solid rgba(14,165,233,0.4)',
          borderRadius: 24, maxWidth: 360, width: '100%', overflow: 'hidden',
          boxShadow: '0 0 60px rgba(14,165,233,0.2), 0 30px 80px rgba(0,0,0,0.6)',
        }}
      >
        <div style={{
          background: 'linear-gradient(135deg, rgba(14,165,233,0.25) 0%, rgba(6,182,212,0.15) 100%)',
          borderBottom: '1px solid rgba(14,165,233,0.2)',
          padding: '20px 24px',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{
            width: 48, height: 48, borderRadius: '50%',
            background: 'rgba(14,165,233,0.2)',
            border: '1px solid rgba(14,165,233,0.4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.5rem', boxShadow: '0 0 20px rgba(14,165,233,0.3)',
          }}>🧊</div>
          <div>
            <p style={{ fontSize: '0.65rem', color: '#38bdf8', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', margin: 0 }}>
              Price frozen!
            </p>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#fff', margin: 0 }}>Your Booking Pass</h2>
          </div>
          <button onClick={onClose} style={{
            marginLeft: 'auto', background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50%',
            width: 32, height: 32, cursor: 'pointer',
            color: 'rgba(255,255,255,0.6)', fontSize: '1rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>✕</button>
        </div>

        <div style={{ padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          {booking.photo && (
            <img
              src={booking.photo}
              alt={booking.venueName}
              style={{ width: '100%', height: 110, objectFit: 'cover', borderRadius: 14 }}
            />
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <h3 style={{ fontWeight: 800, color: '#fff', fontSize: '1rem', margin: 0 }}>{booking.venueName}</h3>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, margin: 0 }}>
              📅 {booking.date}<br />
              🕐 {booking.timeWindow}<br />
              ⏱️ Frozen at {frozenAt}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ flex: 1, borderTop: '1px dashed rgba(14,165,233,0.25)' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'rgba(14,165,233,0.2)', border: '1px solid rgba(14,165,233,0.4)' }} />
            <div style={{ flex: 1, borderTop: '1px dashed rgba(14,165,233,0.25)' }} />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>
                Frozen price
              </p>
              <p style={{
                fontFamily: '"JetBrains Mono",monospace', fontSize: '2rem', fontWeight: 900,
                color: '#38bdf8', textShadow: '0 0 20px rgba(56,189,248,0.5)', margin: 0,
              }}>
                {fmtPrice(booking.lockedPrice)}
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0 }}>
                Pass code
              </p>
              <p style={{
                fontFamily: '"JetBrains Mono",monospace', fontSize: '1.1rem', fontWeight: 900,
                color: '#fff', letterSpacing: '0.1em', textShadow: '0 0 10px rgba(14,165,233,0.4)', margin: 0,
              }}>
                {booking.passCode}
              </p>
            </div>
          </div>

          <button
            className="freeze-btn"
            onClick={onClose}
            style={{ width: '100%', textAlign: 'center', fontSize: '0.9rem', padding: 13 }}
          >
            💾 Save &amp; Continue
          </button>
          <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.25)', textAlign: 'center', margin: 0 }}>
            Show this pass code at the venue. No payment taken yet.
          </p>
        </div>
      </div>
    </div>
  )
}
