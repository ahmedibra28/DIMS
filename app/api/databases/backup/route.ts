import { execFile } from 'node:child_process'
import { createReadStream, createWriteStream } from 'node:fs'
import { mkdir, mkdtemp, readdir, rename, rm } from 'node:fs/promises'
import { join } from 'node:path'
import { pipeline } from 'node:stream/promises'
import { promisify } from 'node:util'
import { NextResponse } from 'next/server'
import JSZip from 'jszip'
import { isAuth } from '@/lib/auth'
import { getDatabaseUrl } from '@/lib/databaseUrl'
import { getBackupDirectory, getErrorResponse } from '@/lib/helpers'

const run = promisify(execFile)

export async function POST(req: Request) {
  try {
    await isAuth(req)

    const databaseUrl = getDatabaseUrl()
    if (!databaseUrl) throw new Error('Configure the PostgreSQL connection before backing up.')

    const connection = new URL(databaseUrl)
    const password = decodeURIComponent(connection.password)
    connection.password = ''
    connection.searchParams.delete('schema')

    const backupDirectory = getBackupDirectory()
    await mkdir(backupDirectory, { recursive: true })
    const stagingDirectory = await mkdtemp(join(backupDirectory, '.backup-'))

    const now = new Date()
    const date = now.toISOString().slice(0, 10)
    const hour = String(now.getHours()).padStart(2, '0')
    const archiveName = `${date}_${hour}.zip`

    try {
      const dumpFile = join(stagingDirectory, 'database.dump')
      await run('pg_dump', [
        '--format=custom',
        '--dbname', connection.toString(),
        '--file', dumpFile,
      ], { env: { ...process.env, PGPASSWORD: password } })

      const archive = join(stagingDirectory, archiveName)
      const zip = new JSZip().file('database.dump', createReadStream(dumpFile))
      await pipeline(
        zip.generateNodeStream({ streamFiles: true }),
        createWriteStream(archive)
      )
      await rename(archive, join(backupDirectory, archiveName))
    } finally {
      await rm(stagingDirectory, { recursive: true, force: true })
    }

    const backups = (await readdir(backupDirectory))
      .filter(file => file.endsWith('.zip'))
      .sort()
    await Promise.all(
      backups.slice(0, -24).map(file => rm(join(backupDirectory, file), { force: true }))
    )

    return NextResponse.json({ message: `Database backup successfully created: ${archiveName}` })
  } catch (error: any) {
    if (error.status) return getErrorResponse(error.message, error.status)

    console.error('Backup failed:', error.message)
    return getErrorResponse('Database backup failed')
  }
}
