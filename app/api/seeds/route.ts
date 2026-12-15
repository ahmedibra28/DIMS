import { users } from '@/config/data'
import { getErrorResponse } from '@/lib/helpers'
import { seedDatabase } from '@/lib/seedDatabase'
import { NextResponse } from 'next/server'

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    if (searchParams.get('secret') !== 'ts') {
      return getErrorResponse('Invalid secret', 401)
    }
    if (process.env.NODE_ENV === 'production') {
      return getErrorResponse('Cannot seed in production', 403)
    }

    const result = await seedDatabase(users, searchParams.get('option') === 'reset')
    return NextResponse.json({ message: 'Database seeded successfully', ...result })
  } catch (error) {
    return getErrorResponse(error instanceof Error ? error.message : 'Database seeding failed', 500)
  }
}
