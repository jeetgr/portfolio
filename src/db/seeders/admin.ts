// oxlint-disable no-console
import { count } from "drizzle-orm";

import { envServer } from "#/env.server";
import { auth } from "#/lib/auth";

import { db, schema } from "..";

async function run() {
  console.log("Creating admin user...");

  const email = envServer.ADMIN_EMAIL;
  const password = envServer.ADMIN_PASSWORD;
  const name = envServer.ADMIN_NAME;

  const normalizedEmail = email.toLowerCase().trim();

  const [{ value: userCount }] = await db
    .select({ value: count() })
    .from(schema.user);

  if (userCount > 0) {
    const existingAdmin = await db.query.user.findFirst({
      where: { email: normalizedEmail },
    });

    if (existingAdmin?.role === "admin") {
      console.log("✅ Admin user already exists:", normalizedEmail);
      return;
    }

    throw new Error(
      `Refusing to create admin. Database already has ${userCount} user(s).`,
    );
  }

  const data = await auth.api.createUser({
    body: {
      email: normalizedEmail,
      password,
      name,
      role: "admin",
    },
  });

  if (!data?.user?.email) {
    throw new Error("No user returned from createUser");
  }

  if (data.user.role !== "admin") {
    throw new Error("User was created, but role was not set to admin");
  }

  console.log("✅ Admin user created:", data.user.email);
  console.log("🎉 Done! You can now login at /admin/login");
}

run()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error("❌ Error:", e);
    process.exit(1);
  });
