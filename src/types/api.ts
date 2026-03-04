/**
 * Room as returned from /api/rooms.
 */
export interface RoomResponse {
  _id: string
  name: string
  capacity: number
}

/**
 * Availability slot as returned from /api/availability.
 */
export interface SlotResponse {
  roomId: string
  roomName: string
  capacity: number
  date: string
  dateLabel: string
  startTime: string
  endTime: string
  available: boolean
  bookedByName?: string
}

/**
 * Request body for POST /api/bookings.
 */
export interface CreateBookingRequest {
  roomId: string
  date: string
  startTime: string
  endTime: string
  bookedByName: string
}
