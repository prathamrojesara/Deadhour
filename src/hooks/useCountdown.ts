import { useState, useEffect } from 'react'

/** Returns a formatted countdown string "HH:MM:SS" for a future epoch target. */
export function useCountdown(expiresAt: number): string {
  const [remaining, setRemaining] = useState(() => Math.max(0, expiresAt - Date.now()))

  useEffect(() => {
    const id = setInterval(() => {
      setRemaining(Math.max(0, expiresAt - Date.now()))
    }, 500)
    return () => clearInterval(id)
  }, [expiresAt])

  const totalSeconds = Math.floor(remaining / 1000)
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60

  if (remaining === 0) return '00:00:00'
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}
