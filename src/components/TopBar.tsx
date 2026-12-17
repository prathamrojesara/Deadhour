import React from 'react'
import type { DemoRole } from '../types'

interface Props {
  role: DemoRole
  setRole: (r: DemoRole) => void
  fastTick: boolean
  setFastTick: (v: boolean) => void
}

export function TopBar({ role, setRole, fastTick, setFastTick }: Props) {
  const roleButtons: { key: DemoRole; label: string }[] = [
    { key: 'player', label: '🎮 Player' },
    { key: 'venue-owner', label: '🏟️ Venue Owner' },
  ]

  return (
    <header className="glass-panel" style={{
      position: 'sticky', top: 0, zIndex: 50,
      padding: '12px 20px',
      display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12,
    }}>
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, userSelect: 'none' }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'linear-gradient(135deg, #0ea5e9, #06b6d4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '1.1rem', boxShadow: '0 0 16px rgba(14,165,233,0.5)',
        }}>⏱️</div>
        <div>
          <span style={{ fontSize: '1.15rem', fontWeight: 900, color: '#fff', letterSpacing: '-0.5px' }}>
            Dead<span style={{ color: '#38bdf8', textShadow: '0 0 12px rgba(56,189,248,0.5)' }}>Hour</span>
          </span>
          <span style={{ display: 'block', fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.05em' }}>
            reverse-clock marketplace
          </span>
        </div>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <button
          onClick={() => setFastTick(!fastTick)}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 14px', borderRadius: 10, fontSize: '0.75rem', fontWeight: 700,
            cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'inherit',
            background: fastTick ? 'rgba(234,179,8,0.15)' : 'rgba(255,255,255,0.05)',
            border: fastTick ? '1px solid rgba(234,179,8,0.5)' : '1px solid rgba(255,255,255,0.1)',
            color: fastTick ? '#fbbf24' : 'rgba(255,255,255,0.5)',
          }}
        >
          ⚡ {fastTick ? 'Fast-Tick ON (10s)' : 'Fast-Tick OFF'}
        </button>

        <div style={{ display: 'flex', borderRadius: 10, overflow: 'hidden', border: '1px solid rgba(14,165,233,0.2)' }}>
          {roleButtons.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setRole(key)}
              style={{
                padding: '7px 16px', fontSize: '0.75rem', fontWeight: 700,
                cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'inherit', border: 'none',
                background: role === key ? 'linear-gradient(135deg, #0ea5e9, #06b6d4)' : 'rgba(255,255,255,0.03)',
                color: role === key ? '#fff' : 'rgba(255,255,255,0.4)',
                boxShadow: role === key ? '0 0 16px rgba(14,165,233,0.4)' : 'none',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <span style={{ fontSize: '0.68rem', color: 'rgba(255,255,255,0.2)' }}>Demo Mode</span>
      </div>
    </header>
  )
}
