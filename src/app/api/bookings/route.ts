import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Booking from '@/models/Booking'
import Room from '@/models/Room'
import { format } from 'date-fns'
import mongoose from 'mongoose'

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/
const TIME_REGEX = /^\d{2}:00$/

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { roomId, date, startTime, endTime, bookedByName } = body

    if (!roomId || !mongoose.Types.ObjectId.isValid(roomId)) {
      return NextResponse.json({ error: 'Invalid room ID' }, { status: 400 })
    }
    if (!date || !DATE_REGEX.test(date)) {
      return NextResponse.json({ error: 'date must be YYYY-MM-DD' }, { status: 400 })
    }
    if (!startTime || !TIME_REGEX.test(startTime)) {
      return NextResponse.json({ error: 'startTime must be HH:00' }, { status: 400 })
    }
    if (!endTime || !TIME_REGEX.test(endTime)) {
      return NextResponse.json({ error: 'endTime must be HH:00' }, { status: 400 })
    }
    const name = typeof bookedByName === 'string' ? bookedByName.trim() : ''
    if (!name || name.length > 100) {
      return NextResponse.json({ error: 'bookedByName required (max 100 chars)' }, { status: 400 })
    }
    await connectDB()

    const existing = await Booking.findOne({
      roomId,
      date: new Date(date),
      startTime,
      endTime,
    })
    if (existing) {
      return NextResponse.json(
        { error: 'Denna tidslucka är redan bokad' },
        { status: 409 }
      )
    }

    const room = await Room.findById(roomId)
    if (!room) {
      return NextResponse.json({ error: 'Rum hittades inte' }, { status: 404 })
    }

    const booking = await Booking.create({
      roomId,
      date: new Date(date),
      startTime,
      endTime,
      bookedByName: name,
    })

    return NextResponse.json({
      _id: booking._id.toString(),
      roomId,
      roomName: room.name,
      date: format(booking.date, 'yyyy-MM-dd'),
      startTime,
      endTime,
      bookedByName: name,
    })
  } catch (error) {
    console.error('Error creating booking:', error)
    return NextResponse.json(
      { error: 'Failed to create booking' },
      { status: 500 }
    )
  }
}
