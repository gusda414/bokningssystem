'use client'

import { useState } from 'react'
import type { BookingState } from '@/types'
import Button from '@/components/ui/Button'
import StepLayout from '@/components/layout/StepLayout'
import TextInput from '@/components/ui/TextInput'
import { formatBookingSlot } from '@/lib/format'

interface WhoBooksProps {
  booking: BookingState
  setBooking: (b: BookingState | ((prev: BookingState) => BookingState)) => void
  onConfirm: () => void
  fixedLayout?: boolean
}

export default function WhoBooks({
  booking,
  setBooking,
  onConfirm,
  fixedLayout,
}: WhoBooksProps) {
  const [name, setName] = useState(booking.bookedByName)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    if (!booking.selectedSlot) return

    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roomId: booking.selectedSlot.roomId,
          date: booking.selectedSlot.date,
          startTime: booking.selectedSlot.startTime,
          endTime: booking.selectedSlot.endTime,
          bookedByName: name.trim(),
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Något gick fel. Försök igen.')
        return
      }
      setBooking((prev) => ({ ...prev, bookedByName: name.trim() }))
      onConfirm()
    } catch {
      setError('Kunde inte boka. Försök igen.')
    } finally {
      setLoading(false)
    }
  }

  const submitButton = (
    <Button type="submit" disabled={loading}>
      {loading ? 'Bokar...' : 'Boka'}
    </Button>
  )

  const formFields = (
    <>
      <TextInput
        label="Förnamn och efternamn"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Skriv ditt fullständiga namn här"
        required
      />
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
    </>
  )

  const slotSummary = booking.selectedSlot
    ? formatBookingSlot({
        roomName: booking.selectedSlot.roomName,
        capacity: booking.selectedSlot.capacity,
        dateLabel: booking.selectedSlot.dateLabel,
        startTime: booking.selectedSlot.startTime,
        endTime: booking.selectedSlot.endTime,
      })
    : null

  if (fixedLayout) {
    return (
      <form onSubmit={handleSubmit} className="flex min-h-0 min-w-0 flex-1 flex-col">
        <StepLayout
          scrollContent={
            <>
              <h2 className="heading-main mb-8 font-normal leading-[100%] tracking-[-0.03em] text-black">
                Vem bokar?
              </h2>
              {slotSummary && <p className="mb-6 text-sm text-gray-600">{slotSummary}</p>}
              {formFields}
            </>
          }
          footerContent={submitButton}
        />
      </form>
    )
  }

  return (
    <div className="rounded-lg bg-white p-8 shadow-sm">
      <h2 className="heading-main mb-8 font-normal leading-[100%] tracking-[-0.03em] text-black">Vem bokar?</h2>
      {slotSummary && <p className="mb-6 text-sm text-gray-600">{slotSummary}</p>}
      <form onSubmit={handleSubmit}>
        {formFields}
        {submitButton}
      </form>
    </div>
  )
}
