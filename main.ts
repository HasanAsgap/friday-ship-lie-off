// The Friday Ship Lie-Off — make.fun entry program.
// Writes the one-line entry to /output/entry.txt, deterministically.
// Node 22 erasable syntax only; no dependencies, no clock, no randomness.
//
// Revision: the entry is now validated against the contest gate before
// writing (exactly one line, 1-140 UTF-8 characters, no trailing newline),
// and the written file is read back and compared byte-for-byte so a
// truncated or altered write can never slip through silently.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Nobody deploys on Friday, so technically this doesn't count as deploying on Friday.";

// Contest gate: one line, 1-140 characters, no newline anywhere.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry must be 1-140 characters, got ${charCount}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip check: what landed on disk must equal the entry exactly.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("round-trip mismatch: entry.txt does not match ENTRY");
}
