import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Booking from '@/models/Booking'
import Room from '@/models/Room'
import { format, addDays, startOfDay } from 'date-fns'
import { sv } from 'date-fns/locale'
import { AVAILABILITY_HOURS_COUNT, AVAILABILITY_START_HOUR } from '@/lib/constants'
import type { SlotResponse } from '@/types'

const HOURS = Array.from(
  { length: AVAILABILITY_HOURS_COUNT },
  (_, i) => i + AVAILABILITY_START_HOUR
)

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams
  const roomIdsParam = searchParams.get('roomIds')
  const startDateParam = searchParams.get('startDate')
  const endDateParam = searchParams.get('endDate')

  if (!roomIdsParam || !roomIdsParam.trim()) {
    return NextResponse.json({ error: 'roomIds required' }, { status: 400 })
  }
  if (!startDateParam || !DATE_REGEX.test(startDateParam)) {
    return NextResponse.json({ error: 'startDate must be YYYY-MM-DD' }, { status: 400 })
  }
  if (!endDateParam || !DATE_REGEX.test(endDateParam)) {
    return NextResponse.json({ error: 'endDate must be YYYY-MM-DD' }, { status: 400 })
  }

  const roomIds = roomIdsParam.split(',').map((id) => id.trim()).filter(Boolean)
  const startDate = new Date(startDateParam)
  const endDate = new Date(endDateParam)

  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || startDate > endDate) {
    return NextResponse.json({ error: 'Invalid date range' }, { status: 400 })
  }

  try {
    await connectDB()

    const rooms = await Room.find({ _id: { $in: roomIds } }).lean()

    const bookings = await Booking.find({
      roomId: { $in: roomIds },
      date: { $gte: startDate, $lte: endDate },
    }).lean()

    const bookedMap = new Map<string, string>()
    for (const b of bookings) {
      const key = `${b.roomId}_${format(b.date, 'yyyy-MM-dd')}_${b.startTime}-${b.endTime}`
      bookedMap.set(key, b.bookedByName)
    }

    const slots: SlotResponse[] = []

    let current = startOfDay(startDate)
    const end = startOfDay(addDays(endDate, 1))

    while (current < end) {
      const dateStr = format(current, 'yyyy-MM-dd')
      const dateLabel = format(current, 'd MMM', { locale: sv })

      for (const room of rooms) {
        const rid = String(room._id)
        const roomName = room.name
        const capacity = room.capacity

        for (const h of HOURS) {
          const startTime = `${h.toString().padStart(2, '0')}:00`
          const endTime = `${(h + 1).toString().padStart(2, '0')}:00`
          const key = `${rid}_${dateStr}_${startTime}-${endTime}`
          const bookedByName = bookedMap.get(key)
          const available = !bookedByName

          slots.push({
            roomId: rid,
            roomName,
            capacity,
            date: dateStr,
            dateLabel,
            startTime,
            endTime,
            available,
            ...(bookedByName && { bookedByName }),
          })
        }
      }
      current = addDays(current, 1)
    }

    return NextResponse.json(slots)
  } catch (error) {
    console.error('Error fetching availability:', error)
    return NextResponse.json(
      { error: 'Failed to fetch availability' },
      { status: 500 }
    )
  }
}
