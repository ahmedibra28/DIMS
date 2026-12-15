import { prisma } from '../lib/prisma.db'
import { seedDatabase } from '../lib/seedDatabase'

async function main() {
  const email = process.env.DIMS_ADMIN_EMAIL?.trim()
  const password = process.env.DIMS_ADMIN_PASSWORD
  const name = process.env.DIMS_ADMIN_NAME?.trim() || 'Administrator'

  if (!email || !password || password.length < 12 || Buffer.byteLength(password) > 72) {
    throw new Error('Set DIMS_ADMIN_EMAIL and DIMS_ADMIN_PASSWORD (at least 12 characters and at most 72 bytes).')
  }

  const result = await seedDatabase({ email, name, password })
  console.log('DIMS seed complete.', result)
}

main()
  .catch(error => {
    console.error(error.message)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
