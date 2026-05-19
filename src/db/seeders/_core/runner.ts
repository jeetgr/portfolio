import type { DB } from "#/db";

import { log } from "./logger.ts";
import type { RunOptions, SeederDef, SeederResult } from "./types.ts";

// ─── Topological Sort (Kahn's Algorithm) ────────────────────────────────────

export function topologicalSort(defs: SeederDef[]): SeederDef[] {
  const nameToIdx = new Map<string, number>(defs.map((d, i) => [d.name, i]));

  // Validate all dependsOn references exist
  for (const def of defs) {
    for (const dep of def.dependsOn ?? []) {
      if (!nameToIdx.has(dep)) {
        throw new Error(
          `Seeder "${def.name}" depends on unknown seeder "${dep}". ` +
            `Make sure "${dep}" is registered in the seeders array.`,
        );
      }
    }
  }

  // Build in-degree map and adjacency list
  const inDegree: number[] = Array.from({ length: defs.length }, () => 0);
  const adj: number[][] = Array.from({ length: defs.length }, () => []);

  for (const def of defs) {
    const toIdx = nameToIdx.get(def.name)!;
    for (const dep of def.dependsOn ?? []) {
      const fromIdx = nameToIdx.get(dep)!;
      adj[fromIdx].push(toIdx);
      inDegree[toIdx]++;
    }
  }

  // Kahn's BFS
  const queue: number[] = [];
  for (let i = 0; i < defs.length; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  const sorted: SeederDef[] = [];
  while (queue.length > 0) {
    const idx = queue.shift()!;
    sorted.push(defs[idx]);
    for (const next of adj[idx]) {
      inDegree[next]--;
      if (inDegree[next] === 0) queue.push(next);
    }
  }

  if (sorted.length !== defs.length) {
    const unsorted = defs
      .filter((d) => !sorted.includes(d))
      .map((d) => d.name)
      .join(", ");
    throw new Error(
      `Cyclic dependency detected among seeders: [${unsorted}]. ` +
        "Check your dependsOn arrays for circular references.",
    );
  }

  return sorted;
}

// ─── Filter ──────────────────────────────────────────────────────────────────

export function filterSeeders(
  defs: SeederDef[],
  opts: RunOptions,
): SeederDef[] {
  const hasOnly = (opts.only?.length ?? 0) > 0;
  const hasGroup = (opts.group?.length ?? 0) > 0;

  if (!hasOnly && !hasGroup) return defs;

  return defs.filter((def) => {
    const matchesOnly = hasOnly && opts.only!.includes(def.name);
    const matchesGroup =
      hasGroup && (def.groups ?? []).some((g) => opts.group!.includes(g));
    return matchesOnly || matchesGroup;
  });
}

// ─── Runner ──────────────────────────────────────────────────────────────────

export async function runSeeders(
  defs: SeederDef[],
  db: DB,
  opts: RunOptions = {},
): Promise<SeederResult[]> {
  const sorted = topologicalSort(defs);
  const filtered = filterSeeders(sorted, opts);

  if (filtered.length === 0) {
    log.warn("No seeders matched the given filters. Nothing to run.");
    return [];
  }

  log.info(
    `Running ${filtered.length} seeder(s) in order: ${filtered.map((d) => d.name).join(" → ")}`,
  );

  const results: SeederResult[] = [];

  for (const def of filtered) {
    log.group(def.name);
    const start = Date.now();
    try {
      await def.run(db);
      const durationMs = Date.now() - start;
      results.push({ name: def.name, status: "seeded", durationMs });
    } catch (err) {
      const durationMs = Date.now() - start;
      // If the seeder explicitly signalled a skip, treat it as such
      if (err instanceof SeederSkip) {
        log.skip(err.message);
        results.push({ name: def.name, status: "skipped", durationMs });
      } else {
        log.error(`Seeder "${def.name}" failed`, err);
        results.push({
          name: def.name,
          status: "failed",
          durationMs,
          error: err,
        });
      }
    }
  }

  log.summary(results);

  const anyFailed = results.some((r) => r.status === "failed");
  if (anyFailed) {
    throw new Error("One or more seeders failed. See output above.");
  }

  return results;
}

// ─── SeederSkip Signal ───────────────────────────────────────────────────────

/**
 * Throw this inside a seeder's `run()` to signal that this seeder
 * intentionally did nothing (data already exists, skip strategy).
 *
 * @example
 *   if (existing) throw new SeederSkip('Admin already exists');
 */
export class SeederSkip extends Error {
  constructor(reason: string) {
    super(reason);
    this.name = "SeederSkip";
  }
}

// ─── CLI Arg Parser ───────────────────────────────────────────────────────────

/**
 * Parses process.argv into RunOptions.
 *
 * Supported forms:
 *   --only admin
 *   --only admin,profile
 *   --only admin --only profile
 *   --group core
 *   --group core,auth
 */
export function parseArgs(argv: string[]): RunOptions {
  const opts: RunOptions = {};

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];

    if (arg === "--only" && argv[i + 1]) {
      opts.only = [
        ...(opts.only ?? []),
        ...argv[i + 1]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      ];
      i++;
    } else if (arg?.startsWith("--only=")) {
      const val = arg.slice("--only=".length);
      opts.only = [
        ...(opts.only ?? []),
        ...val
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      ];
    } else if (arg === "--group" && argv[i + 1]) {
      opts.group = [
        ...(opts.group ?? []),
        ...argv[i + 1]
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      ];
      i++;
    } else if (arg?.startsWith("--group=")) {
      const val = arg.slice("--group=".length);
      opts.group = [
        ...(opts.group ?? []),
        ...val
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      ];
    }
  }

  return opts;
}
