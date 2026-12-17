import React, { useState } from 'react'
import type { DemoRole } from './types'
import { useSlots } from './hooks/useSlots'
import { TopBar } from './components/TopBar'
import { PlayerView } from './components/PlayerView'
import { VenueOwnerView } from './components/VenueOwnerView'
import { BookingPassModal } from './components/BookingPassModal'
import { Footer } from './components/Footer'

export default function App() {
  // Fast-Tick is ON by default so the live price drop is demoable in seconds.
  const [role, setRole] = useState<DemoRole>('player')
  const [fastTick, setFastTick] = useState(true)

  const { slots, lockSlot, addSlot, lastLocked, dismissBooking } = useSlots(fastTick)

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
      <TopBar role={role} setRole={setRole} fastTick={fastTick} setFastTick={setFastTick} />

      <main style={{ flex: 1, maxWidth: 1100, margin: '0 auto', width: '100%', padding: '0 20px 60px' }}>
        {role === 'player' ? (
          <PlayerView slots={slots} onLock={lockSlot} fastTick={fastTick} />
        ) : (
          <VenueOwnerView slots={slots} onAddSlot={addSlot} />
        )}
      </main>

      <Footer />

      {lastLocked && <BookingPassModal booking={lastLocked} onClose={dismissBooking} />}
    </div>
  )
}
