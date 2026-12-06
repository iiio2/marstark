# Huurbaken

Marketing and lead-generation website for Huurbaken, a fictional company that buys rented homes
directly from their owners. Bilingual (Dutch, English). All content is test data.

Built with Next.js 16, React 19, Tailwind CSS v4, PostgreSQL and Drizzle ORM.

## Requirements

- **Node.js 22.18 or newer** (the tests run TypeScript files directly with `node --test`)
- **pnpm 11** (`corepack enable` picks up the version pinned in `package.json`)
- **Docker** for the local Postgres database (or any Postgres 17 you can reach)

## Setup

```bash
# 1. Install dependencies
pnpm install

# 2. Create your local env file
cp .env.example .env.local

# 3. Start Postgres
docker compose up -d

# 4. Create the database tables
pnpm db:migrate

# 5. Start the dev server
pnpm dev
```

Open http://localhost:3000. You'll be redirected to `/nl` or `/en`.

The defaults in `.env.example` match `docker-compose.yml`, so you only need to edit `.env.local`
if you use a different database.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical links, hreflang, sitemap and robots.txt |

The site builds and renders without a database. You only need Postgres to submit the lead form.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server on http://localhost:3000 |
| `pnpm build` | Production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | TypeScript check (`tsc --noEmit`) |
| `pnpm test` | Unit tests (i18n and dictionaries) |
| `pnpm db:generate` | Generate a SQL migration after editing `db/schema.ts` |
| `pnpm db:migrate` | Apply pending migrations |
| `pnpm db:studio` | Browse the database in Drizzle Studio |

Before you push, run:

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm build
```

## Checking submitted leads

Submit the form at `/nl/verkopen` or `/en/sell`, then open `pnpm db:studio` and look at the
`leads` table.

## Project layout

```
app/[lang]/        Pages, one folder per route, under the locale segment
components/        Shared UI and page sections
lib/i18n/          Locales and the localized route map
lib/leads.ts       Saves leads to the database
db/                Drizzle client and schema
drizzle/           Generated SQL migrations (committed)
messages/          Dutch and English copy (nl.json, en.json)
public/brand/      Logo files
```

