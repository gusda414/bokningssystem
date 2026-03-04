import { NextResponse } from 'next/server'
import { runSeed } from '@/lib/seed'

/** Seed is disabled in production to prevent accidental data loss. */
function isSeedAllowed(): boolean {
  return process.env.NODE_ENV !== 'production'
}

export async function GET() {
  if (!isSeedAllowed()) {
    return NextResponse.json({ error: 'Seed disabled in production' }, { status: 403 })
  }
  try {
    const result = await runSeed(false)
    return NextResponse.json({ success: true, ...result })
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json({ error: 'Seed failed' }, { status: 500 })
  }
}

export async function POST() {
  if (!isSeedAllowed()) {
    return NextResponse.json({ error: 'Seed disabled in production' }, { status: 403 })
  }
  try {
    const result = await runSeed(false)
    return NextResponse.json({ success: true, ...result })
  } catch (error) {
    console.error('Seed error:', error)
    return NextResponse.json({ error: 'Seed failed' }, { status: 500 })
  }
}
