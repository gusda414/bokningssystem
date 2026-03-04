import { useState, useCallback } from 'react'
import type { Step, BookingState } from '@/types'

const INITIAL_BOOKING: BookingState = {
  selectedRoomIds: [],
  selectedSlot: null,
  bookedByName: '',
}

/**
 * Manages booking wizard state and navigation.
 */
export function useBooking() {
  const [step, setStep] = useState<Step>('book')
  const [booking, setBooking] = useState<BookingState>(INITIAL_BOOKING)

  const goBack = useCallback(() => {
    setStep((s) => {
      if (s === 'time') return 'book'
      if (s === 'who') return 'time'
      if (s === 'confirm') return 'who'
      return s
    })
  }, [])

  const goNext = useCallback(() => {
    setStep((s) => {
      if (s === 'book') return 'time'
      if (s === 'time') return 'who'
      if (s === 'who') return 'confirm'
      return s
    })
  }, [])

  const startNewBooking = useCallback(() => {
    setStep('book')
    setBooking(INITIAL_BOOKING)
  }, [])

  return { step, booking, setBooking, goBack, goNext, startNewBooking, showBack: step !== 'book' }
}
