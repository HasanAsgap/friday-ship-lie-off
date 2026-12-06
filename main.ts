// The Friday Ship Lie-Off — make.fun entry program.
// Writes the one-line entry to /output/entry.txt, deterministically.
// Node 22 erasable syntax only; no dependencies, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Nobody deploys on Friday, so technically this doesn't count as deploying on Friday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
