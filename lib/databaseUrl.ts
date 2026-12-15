export function getDatabaseUrl(): string | undefined {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL

  const { DB_HOST, DB_PORT = '5432', DB_USER, DB_PASS, POSTGRES_DB } = process.env
  if (!DB_HOST || !DB_USER || !DB_PASS || !POSTGRES_DB) return undefined

  const user = encodeURIComponent(DB_USER)
  const password = encodeURIComponent(DB_PASS)
  const database = encodeURIComponent(POSTGRES_DB)
  return `postgresql://${user}:${password}@${DB_HOST}:${DB_PORT}/${database}`
}
