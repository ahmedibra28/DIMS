# DIMS

## Run with Docker Compose

Keep your existing `.env` at the project root. Compose uses `DB_USER`,
`DB_PASS`, and `POSTGRES_DB` for its PostgreSQL service and passes your
`JWT_SECRET`, SMTP, R2, and WaafiPay settings to the app at runtime. The browser
uses the app's `/api` by default.

```sh
docker compose up --build -d --wait
```

Open [http://localhost:3000](http://localhost:3000). Set `DIMS_PORT` in `.env`
to publish a different host port. The migration runs before the app starts.
Docker stores the database and backup archives in named volumes.

For a new database, add `DIMS_ADMIN_EMAIL` and `DIMS_ADMIN_PASSWORD` to `.env`.
Use a password of at least 12 characters and at most 72 bytes. You can set
`DIMS_ADMIN_NAME` to customize the displayed name. Then initialize the roles,
permissions, and administrator.

```sh
docker compose run --rm migrate pnpm db:seed
```

Sign in with the administrator credentials. Seeding again with the same email
keeps the existing account and password.

## Upgrade an existing database

Back up the database before deployment. Use its existing `DATABASE_URL` in
`.env` and run the tracked Prisma migrations from the host.

```sh
pnpm install --frozen-lockfile
pnpm db:deploy
```

The migration widens ID columns to PostgreSQL `text`. Existing IDs and foreign
keys retain their values. PostgreSQL generates UUIDv4 text with
`gen_random_uuid()::text` for new records. If the database predates tracked
Prisma migration history, verify which migrations already exist in the schema
and baseline those with `prisma migrate resolve --applied` before deploying.

To use an existing PostgreSQL server from Compose, set `DIMS_DATABASE_URL` to
its address as seen from inside the container. On Docker Desktop or OrbStack,
use `host.docker.internal` for a PostgreSQL server running on the host. The
migration service uses this URL when set. A native deployment continues to
read `DATABASE_URL`.

## Local development

Use Node.js 24 and pnpm 10. With a configured `.env`, run
`pnpm install --frozen-lockfile`, `pnpm db:deploy`, and `pnpm dev`.
Use `pnpm lint` and `pnpm build` to check changes. Database backup creation
requires `pg_dump` on the host PATH when running outside Docker.
