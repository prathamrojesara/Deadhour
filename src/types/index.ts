export type VenueCategory = 'box-cricket' | 'music-studio' | 'gaming-cafe' | 'sports' | 'other'

export type SlotStatus = 'live' | 'locked' | 'expired'

export interface Slot {
  id: string
  venueName: string
  category: VenueCategory
  emoji: string
  label: string
  timeWindow: string
  date: string
  basePrice: number
  minFloorPrice: number
  dropAmount: number
  currentPrice: number
  status: SlotStatus
  lockedAt?: number
  lockedByPassCode?: string
  photo?: string
  createdAt: number
  expiresAt: number
  lastDropAt: number
}

export interface Booking {
  id: string
  slotId: string
  venueName: string
  category: VenueCategory
  timeWindow: string
  date: string
  lockedPrice: number
  passCode: string
  lockedAt: number
  photo?: string
}

export type DemoRole = 'player' | 'venue-owner'
