import React, { useState } from 'react'
import type { Slot, VenueCategory } from '../types'
import { loadBookings } from '../lib/bookings'
import { fmtPrice } from './PriceTicker'

interface Props {
  slots: Slot[]
  onAddSlot: (slot: Omit<Slot, 'id' | 'currentPrice' | 'status' | 'createdAt' | 'lastDropAt'>) => void
}

const CATEGORIES: { value: VenueCategory; label: string; emoji: string }[] = [
  { value: 'box-cricket',  label: 'Box Cricket',  emoji: '🏏' },
  { value: 'music-studio', label: 'Music Studio', emoji: '🎸' },
  { value: 'gaming-cafe',  label: 'Gaming Café',  emoji: '🕹️' },
  { value: 'sports',       label: 'Sports',       emoji: '⚽' },
  { value: 'other',        label: 'Other',        emoji: '📍' },
]

type FormState = {
  venueName: string
  category: VenueCategory
  timeWindow: string
  date: string
  basePrice: string
  minFloorPrice: string
  dropAmount: string
  expiresInMinutes: string
  photoUrl: string
}

const EMPTY_FORM: FormState = {
  venueName: '',
  category: 'box-cricket',
  timeWindow: '',
  date: '',
  basePrice: '',
  minFloorPrice: '',
  dropAmount: '',
  expiresInMinutes: '120',
  photoUrl: '',
}

export function VenueOwnerView({ slots, onAddSlot }: Props) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const bookings = loadBookings()
  const active = slots.filter(s => s.status === 'live')
  const locked = slots.filter(s => s.status === 'locked')
  const revenue = locked.reduce((sum, s) => sum + s.currentPrice, 0)

  const set =
    (key: keyof FormState) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setForm(f => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    const base = parseInt(form.basePrice)
    const floor = parseInt(form.minFloorPrice)
    const drop = parseInt(form.dropAmount)
    const mins = parseInt(form.expiresInMinutes)

    if (!form.venueName.trim()) return setError('Venue name is required')
    if (!form.timeWindow.trim()) return setError('Time window is required')
    if (!form.date.trim()) return setError('Date is required')
    if (isNaN(base) || base <= 0) return setError('Base price must be a positive number')
    if (isNaN(floor) || floor <= 0) return setError('Floor price must be a positive number')
    if (floor >= base) return setError('Floor price must be less than base price')
    if (isNaN(drop) || drop <= 0) return setError('Drop amount must be a positive number')
    if (isNaN(mins) || mins <= 0) return setError('Expiry minutes must be a positive number')

    const cat = CATEGORIES.find(c => c.value === form.category)!
    onAddSlot({
      venueName: form.venueName.trim(),
      category: form.category,
      emoji: cat.emoji,
      label: cat.label,
      timeWindow: form.timeWindow.trim(),
      date: form.date.trim(),
      basePrice: base,
      minFloorPrice: floor,
      dropAmount: drop,
      expiresAt: Date.now() + mins * 60_000,
      photo: form.photoUrl.trim() || undefined,
    })

    setForm(EMPTY_FORM)
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 3500)
  }

  const statCards = [
    { label: 'Active Slots', value: String(active.length), icon: '🟢', glow: 'rgba(34,197,94,0.2)', border: 'rgba(34,197,94,0.25)', color: '#86efac' },
    { label: 'Frozen Bookings', value: String(bookings.length), icon: '🧊', glow: 'rgba(14,165,233,0.2)', border: 'rgba(14,165,233,0.25)', color: '#38bdf8' },
    { label: 'Recovered Revenue', value: fmtPrice(revenue), icon: '💰', glow: 'rgba(234,179,8,0.2)', border: 'rgba(234,179,8,0.25)', color: '#fbbf24' },
  ]

  const fields: { label: string; key: keyof FormState; type: string; ph: string; span?: boolean }[] = [
    { label: 'Venue Name *', key: 'venueName', type: 'text', ph: 'e.g. Skyline Box Cricket Turf' },
    { label: 'Time Window *', key: 'timeWindow', type: 'text', ph: 'e.g. 7:00 PM – 9:00 PM' },
    { label: 'Date *', key: 'date', type: 'text', ph: 'e.g. Sat, Jun 14' },
    { label: 'Base Price ₹ *', key: 'basePrice', type: 'number', ph: '1800' },
    { label: 'Minimum Floor Price ₹ *', key: 'minFloorPrice', type: 'number', ph: '600' },
    { label: 'Drop Amount per Interval ₹ *', key: 'dropAmount', type: 'number', ph: '50' },
    { label: 'Expiry (minutes from now)', key: 'expiresInMinutes', type: 'number', ph: '120' },
    { label: 'Photo URL (optional)', key: 'photoUrl', type: 'url', ph: 'https://…', span: true },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28, paddingTop: 32 }}>
      {/* Stats */}
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(180px,1fr))' }}>
        {statCards.map(({ label, value, icon, glow, border, color }) => (
          <div key={label} className="glass-card" style={{ padding: 20, border: `1px solid ${border}`, boxShadow: `0 0 30px ${glow}` }}>
            <p style={{ fontSize: '0.68rem', fontWeight: 700, color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8, margin: 0 }}>
              {icon} {label}
            </p>
            <p style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: '1.9rem', fontWeight: 900, color, textShadow: `0 0 20px ${glow}`, margin: 0 }}>
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Form */}
      <div className="glass-card" style={{ border: '1px solid rgba(14,165,233,0.2)' }}>
        <div style={{
          padding: '16px 24px', borderBottom: '1px solid rgba(14,165,233,0.12)',
          display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <span style={{ fontSize: '1.1rem' }}>➕</span>
          <h2 style={{ fontWeight: 800, color: '#fff', fontSize: '1rem', margin: 0 }}>List a New Unsold Slot</h2>
        </div>
        <form onSubmit={handleSubmit} style={{ padding: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px,1fr))', gap: 18 }}>
          {fields.map(({ label, key, type, ph, span }) => (
            <div key={key} style={{ gridColumn: span ? '1 / -1' : undefined }}>
              <label style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
                {label}
              </label>
              <input type={type} placeholder={ph} value={form[key]} onChange={set(key)} className="glass-input" />
            </div>
          ))}

          <div style={{ gridColumn: '1 / -1' }}>
            <label style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 6 }}>
              Category *
            </label>
            <select value={form.category} onChange={set('category')} className="glass-input">
              {CATEGORIES.map(c => (
                <option key={c.value} value={c.value}>{c.emoji} {c.label}</option>
              ))}
            </select>
          </div>

          {error && (
            <div style={{ gridColumn: '1 / -1', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 10, padding: '10px 14px', fontSize: '0.82rem', color: '#fca5a5' }}>
              {error}
            </div>
          )}

          <div style={{ gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: 14 }}>
            <button type="submit" className="freeze-btn" style={{ padding: '11px 28px', fontSize: '0.9rem' }}>
              ➕ List Slot Live
            </button>
            {submitted && (
              <span style={{ fontSize: '0.85rem', color: '#38bdf8', fontWeight: 600 }}>
                ✅ Slot is now live on the marketplace!
              </span>
            )}
          </div>
        </form>
      </div>

      {/* Bookings */}
      {bookings.length > 0 && (
        <div className="glass-card" style={{ border: '1px solid rgba(14,165,233,0.15)' }}>
          <div style={{ padding: '16px 24px', borderBottom: '1px solid rgba(14,165,233,0.1)' }}>
            <h2 style={{ fontWeight: 800, color: '#fff', fontSize: '1rem', margin: 0 }}>📊 Frozen Bookings</h2>
          </div>
          {bookings.map((b, i) => (
            <div key={b.id} style={{
              padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
              borderBottom: i < bookings.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
            }}>
              <div>
                <p style={{ fontWeight: 700, color: '#fff', fontSize: '0.88rem', margin: 0 }}>{b.venueName}</p>
                <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.35)', marginTop: 2, marginBottom: 0 }}>{b.date} · {b.timeWindow}</p>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <p style={{ fontFamily: '"JetBrains Mono",monospace', fontWeight: 900, color: '#38bdf8', fontSize: '0.95rem', margin: 0 }}>{fmtPrice(b.lockedPrice)}</p>
                <p style={{ fontFamily: '"JetBrains Mono",monospace', fontSize: '0.68rem', color: 'rgba(255,255,255,0.25)', marginTop: 2, marginBottom: 0 }}>{b.passCode}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
