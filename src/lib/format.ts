import type { SelectedSlot } from '@/types'

/**
 * Formats a booking slot for display.
 * @param slot - The selected slot or null
 * @returns Formatted string e.g. "Ada (10) – 4 mars 08:00–09:00"
 */
export function formatBookingSlot(slot: Pick<SelectedSlot, 'roomName' | 'capacity' | 'dateLabel' | 'startTime' | 'endTime'> | null): string {
  if (!slot) return ''
  return `${slot.roomName} (${slot.capacity}) – ${slot.dateLabel} ${slot.startTime}–${slot.endTime}`
}
