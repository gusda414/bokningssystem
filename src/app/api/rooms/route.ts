import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Room from '@/models/Room'

export async function GET() {
  try {
    await connectDB()
    const rooms = await Room.find({}).sort({ name: 1 }).lean()
    const serialized = rooms.map((r) => ({
      _id: String(r._id),
      name: r.name,
      capacity: r.capacity,
    }))
    return NextResponse.json(serialized)
  } catch (error) {
    console.error('Error fetching rooms:', error)
    return NextResponse.json({ error: 'Failed to fetch rooms' }, { status: 500 })
  }
}
