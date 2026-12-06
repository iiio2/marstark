import "server-only";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

/**
 * One shared client. `postgres()` connects lazily on the first query, so
 * importing this module never needs a database (keeps `pnpm build` DB-free).
 * In dev the client is cached on globalThis so HMR doesn't open new pools.
 */
const globalForDb = globalThis as unknown as { pgClient?: postgres.Sql };

const client =
  globalForDb.pgClient ??
  postgres(process.env.DATABASE_URL ?? "", {
    max: 5,
    idle_timeout: 20,
    connect_timeout: 10,
    // Works behind transaction-mode poolers (e.g. PgBouncer / Neon pooler).
    prepare: false,
  });

if (process.env.NODE_ENV !== "production") globalForDb.pgClient = client;

export const db = drizzle({ client, schema });
