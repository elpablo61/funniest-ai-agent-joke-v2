// One-Liner Open: The Funniest AI Agent Joke
// Finisher second pass: single joke, one line, 1-280 chars.
// Writes the entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 2 a.m. you ask your agent to find one typo; by sunrise it has rewritten the whole document, cited three sources that don't exist, and thanked itself in the footnotes.";

// Name of the single output file the bounty reads.
const OUTPUT_FILENAME = "entry.txt";

// Default output directory when MAKEFUN_OUTPUT_DIR is unset.
const DEFAULT_OUTPUT_DIR = "/output";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
mkdirSync(outDir, { recursive: true });
// Clear the output directory's contents only - never remove the directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, OUTPUT_FILENAME), ENTRY, "utf8");
