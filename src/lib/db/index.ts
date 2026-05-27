import { drizzle as drizzleNeon } from "drizzle-orm/neon-http";
import { drizzle as drizzlePg } from "drizzle-orm/node-postgres";
import { neon } from "@neondatabase/serverless";
import { Pool } from "pg";
import * as schema from "@/lib/db/schema";
import { env } from "@/env";

const isNeon =
  env.DATABASE_URL.includes("neon.tech") ||
  env.DATABASE_URL.includes("neon.database") ||
  env.DATABASE_URL.includes("neon.dev");

// Use Neon HTTP driver for Neon-hosted databases; fall back to pg driver for local Docker/Postgres.
export const db = isNeon
  // Cast avoids occasional type duplication issues across package managers (runtime is unaffected).
  ? drizzleNeon(neon(env.DATABASE_URL) as unknown as any, { schema })
  : drizzlePg(new Pool({ connectionString: env.DATABASE_URL }), { schema });
