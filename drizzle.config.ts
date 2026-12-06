import { existsSync } from "node:fs";
import { defineConfig } from "drizzle-kit";

// Same precedence as Next.js: shell env > .env.local > .env (loadEnvFile never overrides).
for (const file of [".env.local", ".env"]) {
  if (existsSync(file)) process.loadEnvFile(file);
}

export default defineConfig({
  dialect: "postgresql",
  schema: "./db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url: process.env.DATABASE_URL ?? "" },
  strict: true,
  verbose: true,
});
