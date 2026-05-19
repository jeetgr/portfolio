import { defineConfig } from "drizzle-kit";

import { envServer } from "#/env.server";

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./src/db/migrations",
  dialect: "sqlite",
  dbCredentials: { url: envServer.DB_URL },
  casing: "snake_case",
});
