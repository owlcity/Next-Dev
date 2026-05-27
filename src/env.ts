import { createEnv } from "@t3-oss/env-nextjs";
import { config } from "dotenv";
import { z } from "zod";
 
// Load .env first, then .env.local to allow local overrides (and keep compatibility with README)
config();
config({ path: ".env.local" });

export const env = createEnv({
  server: {
    // BetterAuth
    BETTER_AUTH_URL: z.string().min(1),
    BETTER_AUTH_SECRET: z.string().min(1),
    // Database
    DATABASE_URL: z.string().min(1),
    // Github
    // Optional: allow running migrations / local dev without enabling GitHub OAuth
    GITHUB_CLIENT_ID: z.string().optional(),
    GITHUB_CLIENT_SECRET: z.string().optional(),
    // Google
    // Optional: allow running migrations / local dev without enabling Google OAuth
    GOOGLE_CLIENT_ID: z.string().optional(),
    GOOGLE_CLIENT_SECRET: z.string().optional(),
    // Discord
    // Optional: allow running migrations / local dev without enabling Discord OAuth
    DISCORD_CLIENT_ID: z.string().optional(),
    DISCORD_CLIENT_SECRET: z.string().optional(),
  },
  client: {},
  experimental__runtimeEnv: {},
});
