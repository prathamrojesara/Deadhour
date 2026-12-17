import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Slot, Booking } from '../types'
import { loadOrSeedSlots, saveSlots, loadSlots } from '../lib/seedSlots'
import { loadBookings, saveBookings } from '../lib/bookings'

/** Normal drop interval: 60 seconds. Fast-tick demo: 10 seconds. */
const NORMAL_INTERVAL_MS = 60_000
const FAST_INTERVAL_MS = 10_000

export function useSlots(fastTick: boolean) {
  const [slots, setSlots] = useState<Slot[]>(() => loadOrSeedSlots())
  const [lastLocked, setLastLocked] = useState<Booking | null>(null)

  const intervalMs = fastTick ? FAST_INTERVAL_MS : NORMAL_INTERVAL_MS

  // Price-drop engine: check every second, drop when the interval has elapsed.
  useEffect(() => {
    const id = setInterval(() => {
      const now = Date.now()
      setSlots(prev => {
        let changed = false
        const next = prev.map(s => {
          if (s.status !== 'live') return s
          if (now >= s.expiresAt) {
            changed = true
            return { ...s, status: 'expired' as const }
          }
          if (now - s.lastDropAt < intervalMs) return s
          changed = true
          return {
            ...s,
            currentPrice: Math.max(s.minFloorPrice, s.currentPrice - s.dropAmount),
            lastDropAt: now,
          }
        })
        if (changed) saveSlots(next)
        return changed ? next : prev
      })
    }, 1000)
    return () => clearInterval(id)
  }, [intervalMs])

  // Cross-tab sync via the storage event.
  useEffect(() => {
    const onStorage = () => {
      const fresh = loadSlots()
      if (fresh.length) setSlots(fresh)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  /** Freeze a slot at its current price; storage re-read prevents double-booking across tabs. */
  const lockSlot = useCallback((slotId: string): Booking | null => {
    const freshSlots = loadSlots()
    const target = freshSlots.find(s => s.id === slotId)
    if (!target || target.status !== 'live') return null

    const passCode = `DH-${uuidv4().slice(0, 8).toUpperCase()}`
    const now = Date.now()

    const booking: Booking = {
      id: uuidv4(),
      slotId: target.id,
      venueName: target.venueName,
      category: target.category,
      timeWindow: target.timeWindow,
      date: target.date,
      lockedPrice: target.currentPrice,
      passCode,
      lockedAt: now,
      photo: target.photo,
    }

    const updatedSlots = freshSlots.map(s =>
      s.id === slotId
        ? { ...s, status: 'locked' as const, lockedAt: now, lockedByPassCode: passCode }
        : s
    )

    saveSlots(updatedSlots)
    saveBookings([...loadBookings(), booking])
    setSlots(updatedSlots)
    setLastLocked(booking)
    return booking
  }, [])

  const addSlot = useCallback(
    (newSlot: Omit<Slot, 'id' | 'currentPrice' | 'status' | 'createdAt' | 'lastDropAt'>) => {
      const now = Date.now()
      const slot: Slot = {
        ...newSlot,
        id: uuidv4(),
        currentPrice: newSlot.basePrice,
        status: 'live',
        createdAt: now,
        lastDropAt: now,
      }
      setSlots(prev => {
        const next = [...prev, slot]
        saveSlots(next)
        return next
      })
    },
    []
  )

  const dismissBooking = useCallback(() => setLastLocked(null), [])

  return { slots, lockSlot, addSlot, lastLocked, dismissBooking }
}
