import React from 'react'
import type { Slot, Booking } from '../types'
import { SlotCard } from './SlotCard'

interface Props {
  slots: Slot[]
  onLock: (id: string) => Booking | null
  fastTick: boolean
}

export function PlayerView({ slots, onLock, fastTick }: Props) {
  const live = slots.filter(s => s.status === 'live')
  const locked = slots.filter(s => s.status === 'locked')
  const expired = slots.filter(s => s.status === 'expired')

  const gridStyle: React.CSSProperties = {
    display: 'grid', gap: 16,
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px,1fr))',
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 40 }}>
      {/* Hero */}
      <div style={{ textAlign: 'center', paddingTop: 48 }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.25)',
          borderRadius: 999, padding: '6px 18px',
          fontSize: '0.82rem', fontWeight: 600, color: '#38bdf8',
          marginBottom: 20, backdropFilter: 'blur(8px)',
        }}>
          📉 Prices drop in real time — freeze before it hits the floor
        </div>
        <h1 style={{
          fontSize: 'clamp(2rem,6vw,3.5rem)', fontWeight: 900, lineHeight: 1.15,
          color: '#fff', margin: '0 0 12px 0',
        }}>
          Tonight's Off-Peak<br />
          <span style={{
            backgroundImage: 'linear-gradient(135deg, #38bdf8 0%, #22d3ee 50%, #0ea5e9 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            filter: 'drop-shadow(0 0 20px rgba(56,189,248,0.4))',
          }}>
            Venue Slots
          </span>
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', maxWidth: 520, margin: '0 auto', fontSize: '0.95rem', lineHeight: 1.6 }}>
          Venues list their unsold slots at a live-ticking price.<br />
          The closer to slot time, the cheaper — until someone freezes it.
        </p>
      </div>

      {fastTick && (
        <div style={{
          display: 'flex', alignItems: 'flex-start', gap: 10,
          background: 'rgba(234,179,8,0.08)', border: '1px solid rgba(234,179,8,0.25)',
          borderRadius: 14, padding: '12px 16px',
          color: '#fbbf24', fontSize: '0.85rem',
          backdropFilter: 'blur(8px)',
        }}>
          ⚡ <span><strong>Fast-Tick Demo ON</strong> — prices drop every 10 seconds, so the full drop arc plays out in under a minute.</span>
        </div>
      )}

      {live.length > 0 && (
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <span className="live-dot" style={{ width: 8, height: 8, background: '#38bdf8' }} />
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Live — Dropping ({live.length})
            </span>
          </div>
          <div style={gridStyle}>
            {live.map(s => <SlotCard key={s.id} slot={s} onLock={onLock} />)}
          </div>
        </section>
      )}

      {locked.length > 0 && (
        <section>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
            🧊 Frozen ({locked.length})
          </p>
          <div style={gridStyle}>
            {locked.map(s => <SlotCard key={s.id} slot={s} onLock={onLock} />)}
          </div>
        </section>
      )}

      {expired.length > 0 && (
        <section>
          <p style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255,255,255,0.15)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>
            Expired ({expired.length})
          </p>
          <div style={gridStyle}>
            {expired.map(s => <SlotCard key={s.id} slot={s} onLock={onLock} />)}
          </div>
        </section>
      )}

      {slots.length === 0 && (
        <div style={{ textAlign: 'center', padding: '64px 0', color: 'rgba(255,255,255,0.25)' }}>
          <p style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>No slots available right now</p>
          <p style={{ fontSize: '0.85rem', marginTop: 4, marginBottom: 0 }}>Switch to Venue Owner to list one</p>
        </div>
      )}
    </div>
  )
}
