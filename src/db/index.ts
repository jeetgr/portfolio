import { createClient } from "@libsql/client";
import { drizzle, type LibSQLDatabase } from "drizzle-orm/libsql";

import { envServer } from "#/env.server";

import * as schema from "./schema";

const client = createClient({
  url: envServer.DB_URL,
});

export type DB = LibSQLDatabase<typeof schema>;
export const db: DB = drizzle({ client, schema, casing: "snake_case" });
export { schema };
