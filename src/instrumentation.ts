export async function register() {
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    const { runSeed } = await import('@/lib/seed')
    runSeed(true)
      .then((result) => {
        if (result.skipped) {
          console.log('[Bokningssystem] Database already seeded, skipping.')
        } else {
          console.log(`[Bokningssystem] Seeded ${result.rooms} rooms and ${result.bookings} bookings.`)
        }
      })
      .catch((err) => console.error('[Bokningssystem] Seed on boot failed:', err))
  }
}
