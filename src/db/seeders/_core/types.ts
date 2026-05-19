import type { DB } from "#/db";

export type SeederStrategy = "skip" | "upsert";

export type SeederDef = {
  /**
   * Unique machine-readable name.
   * Used in --only flag and dependsOn arrays.
   */
  name: string;

  /**
   * One or more group tags.
   * Used in --group flag to run subsets of seeders.
   * @example ['core', 'auth']
   */
  groups?: string[];

  /**
   * Names of other SeederDefs that must complete before this one runs.
   * The runner topologically sorts all seeders based on this.
   * @example ['admin']
   */
  dependsOn?: string[];

  /**
   * 'skip'   — Check if data exists first; do nothing if it does.
   *            Best for seeders that must only ever run once (e.g. admin user).
   * 'upsert' — Insert or update on re-run.
   *            Best for seeders with data that may change (e.g. site profile).
   */
  strategy: SeederStrategy;

  /** The actual seeding logic. Receives the shared db instance. */
  run: (db: DB) => Promise<void>;
};

export type RunOptions = {
  /** Run only seeders matching these names. */
  only?: string[];
  /** Run only seeders matching at least one of these group tags. */
  group?: string[];
};

export type SeederResult = {
  name: string;
  status: "seeded" | "skipped" | "failed";
  durationMs: number;
  error?: unknown;
};
