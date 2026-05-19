import { createClient } from "@libsql/client";
import { drizzle, type LibSQLDatabase } from "drizzle-orm/libsql";

import { envServer } from "#/env.server";

import { relations } from "./relations";
import * as schema from "./schema";

const client = createClient({
  url: envServer.DB_URL,
});

export type DB = LibSQLDatabase<typeof schema, typeof relations>;
export const db: DB = drizzle({
  client,
  schema,
  relations,
  casing: "snake_case",
});
export { schema };
