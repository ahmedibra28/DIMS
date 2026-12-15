import { PrismaClient, Prisma } from '../prisma/generated/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { getDatabaseUrl } from './databaseUrl'

export const prisma =
  global.prisma ??
  new PrismaClient({
    adapter: new PrismaPg({ connectionString: getDatabaseUrl() }),
  })

if (process.env.NODE_ENV !== 'production') {
  global.prisma = prisma
}

export const { QueryMode } = Prisma
