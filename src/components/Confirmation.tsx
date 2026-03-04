'use client'

import { useState } from 'react'
import type { BookingState } from '@/types'
import Button from '@/components/ui/Button'
import StepLayout from '@/components/layout/StepLayout'
import ConfirmationModal from '@/components/ui/ConfirmationModal'
import { formatBookingSlot } from '@/lib/format'

interface ConfirmationProps {
  booking: BookingState
  onNewBooking: () => void
  fixedLayout?: boolean
}

export default function Confirmation({ booking, onNewBooking, fixedLayout }: ConfirmationProps) {
  const [showModal, setShowModal] = useState(true)

  const handleNewBooking = () => {
    setShowModal(false)
    onNewBooking()
  }

  const newBookingButton = <Button onClick={handleNewBooking}>Boka ett nytt rum</Button>

  const slotSummary = booking.selectedSlot
    ? formatBookingSlot({
        roomName: booking.selectedSlot.roomName,
        capacity: booking.selectedSlot.capacity,
        dateLabel: booking.selectedSlot.dateLabel,
        startTime: booking.selectedSlot.startTime,
        endTime: booking.selectedSlot.endTime,
      })
    : null

  const scrollContent = (
    <>
      <h2 className="heading-main mb-8 font-normal leading-[100%] tracking-[-0.03em] text-black">
        Vem bokar?
      </h2>
      <div className="mb-6">
        <label className="label-input mb-2 block text-[20px] font-medium leading-[23px] tracking-[-0.01em] text-[#212121]">
          Förnamn och efternamn
        </label>
        <div className="input-text rounded-[8px] border border-[#BDBDBD] bg-white px-4 py-3 text-[#212121]">
          {booking.bookedByName}
        </div>
      </div>
      {slotSummary && <p className="mb-6 text-sm text-gray-600">{slotSummary}</p>}
    </>
  )

  if (fixedLayout) {
    return (
      <>
        <StepLayout scrollContent={scrollContent} footerContent={newBookingButton} />
        <ConfirmationModal open={showModal} onClose={handleNewBooking} />
      </>
    )
  }

  return (
    <div className="rounded-lg bg-white p-8 shadow-sm">
      {scrollContent}
      <ConfirmationModal open={showModal} onClose={handleNewBooking} />
      {newBookingButton}
    </div>
  )
}
