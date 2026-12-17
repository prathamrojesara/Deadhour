import React from 'react'
import type { VenueCategory } from '../types'

const CAT_COLOR: Record<VenueCategory, string> = {
  'box-cricket':  'rgba(34,197,94,0.15)',
  'music-studio': 'rgba(168,85,247,0.15)',
  'gaming-cafe':  'rgba(59,130,246,0.15)',
  'sports':       'rgba(249,115,22,0.15)',
  'other':        'rgba(255,255,255,0.08)',
}
const CAT_BORDER: Record<VenueCategory, string> = {
  'box-cricket':  'rgba(34,197,94,0.4)',
  'music-studio': 'rgba(168,85,247,0.4)',
  'gaming-cafe':  'rgba(59,130,246,0.4)',
  'sports':       'rgba(249,115,22,0.4)',
  'other':        'rgba(255,255,255,0.15)',
}
const CAT_TEXT: Record<VenueCategory, string> = {
  'box-cricket':  '#86efac',
  'music-studio': '#d8b4fe',
  'gaming-cafe':  '#93c5fd',
  'sports':       '#fdba74',
  'other':        '#d1d5db',
}

interface Props {
  category: VenueCategory
  emoji: string
  label: string
}

export function CategoryBadge({ category, emoji, label }: Props) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '4px',
      fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px',
      borderRadius: '999px',
      border: `1px solid ${CAT_BORDER[category]}`,
      background: CAT_COLOR[category],
      color: CAT_TEXT[category],
      backdropFilter: 'blur(8px)',
    }}>
      {emoji} {label}
    </span>
  )
}
