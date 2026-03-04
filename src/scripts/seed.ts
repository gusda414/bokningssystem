import { runSeed } from '../lib/seed'

runSeed(false)
  .then((r) => {
    console.log('Seed complete:', r)
    process.exit(0)
  })
  .catch((err) => {
    console.error('Seed failed:', err)
    process.exit(1)
  })
