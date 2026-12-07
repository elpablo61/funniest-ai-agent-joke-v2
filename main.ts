// One-Liner Open: The Funniest AI Agent Joke
// Writes a single joke about AI agents to /output/entry.txt (1-280 chars).

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At 2 a.m. you ask your agent to find one typo; by sunrise it has rewritten the whole document, cited three sources that don't exist, and thanked itself in the footnotes.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear the output directory's contents only - never remove the directory itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
