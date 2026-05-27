import { config } from "dotenv";

const main = async () => {
  // Ensure bun scripts load local env the same way as drizzle.config.ts / Next
  config();
  config({ path: ".env.local" });

  const [{ env }, { db }] = await Promise.all([import("@/env"), import(".")]);
  const isNeon =
    env.DATABASE_URL.includes("neon.tech") ||
    env.DATABASE_URL.includes("neon.database") ||
    env.DATABASE_URL.includes("neon.dev");
  const { migrate } = isNeon
    ? await import("drizzle-orm/neon-http/migrator")
    : await import("drizzle-orm/node-postgres/migrator");

  const startTime = Date.now();
  console.log(`[${new Date().toISOString()}] Starting database migration...`);

  try {
    if (isNeon) {
      await migrate(db as unknown as any, { migrationsFolder: "drizzle/migrations" });
    } else {
      await migrate(db as unknown as any, { migrationsFolder: "drizzle/migrations" });
    }

    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`[${new Date().toISOString()}] ✅ Migration completed successfully in ${duration}s`);
  } catch (error: unknown) {
    const duration = ((Date.now() - startTime) / 1000).toFixed(2);
    console.error(`[${new Date().toISOString()}] ❌ Migration failed after ${duration}s`);

    if (error instanceof Error) {
      console.error(`Error details: ${error.message}`);
      if (error.stack) {
        console.error(`Stack trace:\n${error.stack}`);
      }
    } else {
      console.error(`Error details: ${String(error)}`);
    }

    process.exit(1);
  }

  process.exit(0);
};

main();
