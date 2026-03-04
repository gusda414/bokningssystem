import connectDB from '@/lib/mongodb'
import Room from '@/models/Room'
import Booking from '@/models/Booking'
import { addDays, startOfDay } from 'date-fns'

const ROOMS = [
  { name: 'Margret', capacity: 4 },
  { name: 'Steve', capacity: 6 },
  { name: 'Ada', capacity: 10 },
  { name: 'Edmund', capacity: 10 },
  { name: 'Grace', capacity: 20 },
]

export async function runSeed(onlyIfEmpty = false) {
  await connectDB()

  if (onlyIfEmpty) {
    const count = await Room.countDocuments()
    if (count > 0) return { rooms: 0, bookings: 0, skipped: true }
  }

  await Room.deleteMany({})
  const inserted = await Room.insertMany(ROOMS)

  const today = startOfDay(new Date())
  const sampleBookings = [
    { roomName: 'Steve', date: addDays(today, 2), startTime: '08:00', endTime: '09:00', bookedByName: 'Anna Andersson' },
    { roomName: 'Ada', date: addDays(today, 2), startTime: '08:00', endTime: '09:00', bookedByName: 'Erik Eriksson' },
    { roomName: 'Margret', date: addDays(today, 2), startTime: '10:00', endTime: '11:00', bookedByName: 'Maria Karlsson' },
    { roomName: 'Grace', date: addDays(today, 2), startTime: '11:00', endTime: '12:00', bookedByName: 'Johan Nilsson' },
    { roomName: 'Margret', date: addDays(today, 3), startTime: '08:00', endTime: '09:00', bookedByName: 'Lisa Lindberg' },
    { roomName: 'Steve', date: addDays(today, 3), startTime: '10:00', endTime: '11:00', bookedByName: 'Peter Pettersson' },
  ]

  const roomByName = new Map(inserted.map((r) => [r.name, r._id]))
  await Booking.deleteMany({})
  for (const b of sampleBookings) {
    const roomId = roomByName.get(b.roomName)
    if (roomId) {
      await Booking.create({
        roomId,
        date: b.date,
        startTime: b.startTime,
        endTime: b.endTime,
        bookedByName: b.bookedByName,
      })
    }
  }

  return { rooms: inserted.length, bookings: sampleBookings.length }
}
