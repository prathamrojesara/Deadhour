import { v4 as uuidv4 } from 'uuid'
import type { Slot } from '../types'

const STORAGE_KEY = 'dh_slots'

interface SeedSpec {
  venueName: string
  category: Slot['category']
  emoji: string
  label: string
  timeWindow: string
  basePrice: number
  minFloorPrice: number
  dropAmount: number
  photo: string
}

const SEED_SPECS: SeedSpec[] = [
  {
    venueName: 'Skyline Box Cricket Turf',
    category: 'box-cricket',
    emoji: '🏏',
    label: 'Box Cricket',
    timeWindow: '8:00 PM – 10:00 PM',
    basePrice: 1800,
    minFloorPrice: 600,
    dropAmount: 50,
    photo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&q=75',
  },
  {
    venueName: 'Pulse Acoustic Jam Studio',
    category: 'music-studio',
    emoji: '🎸',
    label: 'Music Studio',
    timeWindow: '7:00 PM – 9:00 PM',
    basePrice: 1200,
    minFloorPrice: 400,
    dropAmount: 30,
    photo: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=75',
  },
  {
    venueName: 'Apex PS5 Gaming Lounge',
    category: 'gaming-cafe',
    emoji: '🕹️',
    label: 'Gaming Café',
    timeWindow: '9:00 PM – 11:00 PM',
    basePrice: 900,
    minFloorPrice: 300,
    dropAmount: 20,
    photo: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=600&q=75',
  },
]

/** Always builds a slot with a FRESH future expiry so judges never see stale seeds. */
function buildSlotFromSpec(spec: SeedSpec): Slot {
  const now = Date.now()
  const today = new Date().toLocaleDateString('en-IN', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  })
  return {
    id: uuidv4(),
    venueName: spec.venueName,
    category: spec.category,
    emoji: spec.emoji,
    label: spec.label,
    timeWindow: spec.timeWindow,
    date: today,
    basePrice: spec.basePrice,
    minFloorPrice: spec.minFloorPrice,
    dropAmount: spec.dropAmount,
    currentPrice: spec.basePrice,
    status: 'live',
    expiresAt: now + 2 * 60 * 60 * 1000,
    createdAt: now,
    lastDropAt: now,
    photo: spec.photo,
  }
}

export function buildSeedSlots(): Slot[] {
  return SEED_SPECS.map(buildSlotFromSpec)
}

export function loadSlots(): Slot[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    return JSON.parse(raw) as Slot[]
  } catch {
    return []
  }
}

export function saveSlots(slots: Slot[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slots))
}

/**
 * Load persisted slots and guarantee fresh, live demo seeds:
 * - Drop any persisted slot whose expiry is already in the past (never show EXPIRED seeds).
 * - Keep locked bookings and user-listed slots that are still live.
 * - Re-seed any of the three demo venues that has no live slot right now,
 *   always with fresh future timestamps.
 */
export function loadOrSeedSlots(): Slot[] {
  const now = Date.now()
  const stored = loadSlots()

  // Keep only slots that are still meaningfully alive.
  const kept = stored.filter(
    s => s.status === 'locked' || (s.status === 'live' && s.expiresAt > now)
  )

  const result = [...kept]
  let changed = kept.length !== stored.length

  for (const spec of SEED_SPECS) {
    const hasLiveSeed = result.some(
      s => s.venueName === spec.venueName && s.status === 'live'
    )
    if (!hasLiveSeed) {
      result.push(buildSlotFromSpec(spec))
      changed = true
    }
  }

  if (changed) saveSlots(result)
  return result
}
