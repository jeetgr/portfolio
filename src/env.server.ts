import dotenv from "dotenv";
dotenv.config({ path: ".env" });

import { createEnv } from "@t3-oss/env-core";
import z from "zod";

export const envServer = createEnv({
  server: {
    BETTER_AUTH_URL: z.url(),
    BETTER_AUTH_SECRET: z.string(),
    DB_URL: z.string(),
    // Admin
    ADMIN_EMAIL: z.email(),
    ADMIN_PASSWORD: z.string(),
    ADMIN_NAME: z.string(),
  },
  runtimeEnv: process.env,
  emptyStringAsUndefined: true,
});
