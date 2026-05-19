// oxlint-disable no-console
import { db } from "..";
import { parseArgs, runSeeders } from "./_core/runner.ts";
import { adminSeeder } from "./admin.ts";
import { profileSeeder } from "./profile.ts";

// ─── Registry ─────────────────────────────────────────────────────────────────
// Add new SeederDefs here. Order does not matter — the runner resolves
// execution order automatically via the `dependsOn` DAG.

export const seeders = [adminSeeder, profileSeeder];

// ─── CLI Entry ────────────────────────────────────────────────────────────────

const opts = parseArgs(process.argv.slice(2));

runSeeders(seeders, db, opts)
  .then(() => process.exit(0))
  .catch((err: unknown) => {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  });
