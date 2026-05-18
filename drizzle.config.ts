import dotenv from "dotenv";
dotenv.config({ path: ".env" });

import { defineConfig } from "drizzle-kit";

const DB_URL = process.env.DB_URL;

if (!DB_URL) {
  throw new Error("DB_URL is not defined");
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./src/db/migrations",
  dialect: "sqlite",
  dbCredentials: { url: DB_URL },
  casing: "snake_case",
});
