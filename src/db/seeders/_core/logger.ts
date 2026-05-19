// oxlint-disable no-console
import type { SeederResult } from "./types.ts";

const PREFIX = "[seed]";

function info(msg: string): void {
  console.log(`ℹ️  ${PREFIX} ${msg}`);
}

function ok(msg: string): void {
  console.log(`✅ ${PREFIX} ${msg}`);
}

function skip(msg: string): void {
  console.log(`⏭️  ${PREFIX} ${msg}`);
}

function warn(msg: string): void {
  console.warn(`⚠️  ${PREFIX} ${msg}`);
}

function error(msg: string, err?: unknown): void {
  console.error(`❌ ${PREFIX} ${msg}`);
  if (err !== undefined) console.error(err);
}

function group(name: string): void {
  console.log(`\n─────────────────────────────────`);
  console.log(`  ${name}`);
  console.log(`─────────────────────────────────`);
}

function summary(results: SeederResult[]): void {
  console.log(`\n════════════════════════════════════`);
  console.log(`  Seed Summary`);
  console.log(`════════════════════════════════════`);

  const maxLen = Math.max(...results.map((r) => r.name.length), 4);

  for (const r of results) {
    const icon =
      r.status === "seeded" ? "✅" : r.status === "skipped" ? "⏭️ " : "❌";
    const namePad = r.name.padEnd(maxLen);
    const dur = `${r.durationMs}ms`;
    console.log(`  ${icon}  ${namePad}  ${r.status.padEnd(7)}  (${dur})`);
  }

  const failed = results.filter((r) => r.status === "failed");
  const seeded = results.filter((r) => r.status === "seeded");
  const skipped = results.filter((r) => r.status === "skipped");

  console.log(
    `\n  Total: ${results.length}  |  Seeded: ${seeded.length}  |  Skipped: ${skipped.length}  |  Failed: ${failed.length}`,
  );
  console.log(`════════════════════════════════════\n`);
}

export const log = { info, ok, skip, warn, error, group, summary };
