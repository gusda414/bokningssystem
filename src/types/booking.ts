/**
 * Current step in the booking wizard flow.
 */
export type Step = 'book' | 'time' | 'who' | 'confirm'

/**
 * Selected time slot for a booking.
 */
export interface SelectedSlot {
  roomId: string
  roomName: string
  capacity: number
  date: string
  dateLabel: string
  startTime: string
  endTime: string
}

/**
 * Full booking wizard state.
 */
export interface BookingState {
  selectedRoomIds: string[]
  selectedSlot: SelectedSlot | null
  bookedByName: string
}
