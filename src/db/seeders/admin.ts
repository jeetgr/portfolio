import { count } from "drizzle-orm";

import { envServer } from "#/env.server";
import { auth } from "#/lib/auth";

import { db, schema } from "..";
import { SeederSkip } from "./_core/runner.ts";
import type { SeederDef } from "./_core/types.ts";

export const adminSeeder: SeederDef = {
  name: "admin",
  groups: ["core", "auth"],
  strategy: "skip",
  dependsOn: [],

  run: async () => {
    const email = envServer.ADMIN_EMAIL.toLowerCase().trim();
    const password = envServer.ADMIN_PASSWORD;
    const name = envServer.ADMIN_NAME;

    const [{ value: userCount }] = await db
      .select({ value: count() })
      .from(schema.user);

    if (userCount > 0) {
      const existingAdmin = await db.query.user.findFirst({
        where: { email },
      });

      if (existingAdmin?.role === "admin") {
        throw new SeederSkip(`Admin already exists: ${email}`);
      }

      throw new Error(
        `Refusing to create admin — database already has ${userCount} user(s) but none is the admin email.`,
      );
    }

    const data = await auth.api.createUser({
      body: { email, password, name, role: "admin" },
    });

    if (!data?.user?.email) {
      throw new Error("auth.api.createUser returned no user.");
    }

    if (data.user.role !== "admin") {
      throw new Error("User was created but role was not set to admin.");
    }
  },
};
