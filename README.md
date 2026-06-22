# storage-box

Track what's inside your physical storage boxes. Each box gets a QR code glued
to it; scanning the code opens that box's page to add/remove items. A shared
password (coming in follow-up work) gates access.

> **Status:** project skeleton. This sets up the stack and a one-command Docker
> deploy. Box/item CRUD, QR generation, and the shared-password auth are
> deferred to follow-up PRs.

## Stack

- **web/** — [TanStack Start](https://tanstack.com/start) app (React 19, Vite,
  Nitro `node-server` output). UI + backend live here as server functions.
  Styled with Tailwind v4 + shadcn/ui. Data access via
  [Drizzle ORM](https://orm.drizzle.team) (`postgres-js`).
- **db** — PostgreSQL 16 (the `db` service in `docker-compose.yml`). The Drizzle
  schema and SQL migrations live in `web/src/db` and `web/drizzle`.

## Quick start (Docker)

Prerequisites: Docker + Docker Compose.

```bash
# optional — customize ports / credentials / password
cp .env.example .env

docker compose up --build
```

Then open http://localhost:3000.

Compose has built-in defaults, so it runs with zero config. Startup order:
`db` (waits until healthy) → `migrate` (applies Drizzle migrations, then exits)
→ `web`.

To stop and wipe the database volume:

```bash
docker compose down -v
```

## Local development

```bash
cd web
pnpm install
# point at any Postgres instance
export DATABASE_URL=postgres://storagebox:storagebox@localhost:5432/storagebox
pnpm db:migrate   # apply migrations
pnpm dev          # http://localhost:3000
```

### Working with the schema

```bash
cd web
# edit src/db/schema.ts, then:
pnpm db:generate   # generate a new SQL migration under web/drizzle
pnpm db:migrate    # apply pending migrations
```

## Configuration

All variables have defaults (see `.env.example` / `docker-compose.yml`):

| Variable | Default | Purpose |
| --- | --- | --- |
| `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_DB` | `storagebox` | Database credentials |
| `DATABASE_URL` | `postgres://storagebox:storagebox@db:5432/storagebox` | Connection string for web + migrations |
| `WEB_PORT` | `3000` | Host port for the web app |
| `ADMIN_PASSWORD` | `changeme` | Shared password (reserved; not enforced yet) |
| `SESSION_SECRET` | `dev-insecure-change-me` | Session signing secret (reserved) |
