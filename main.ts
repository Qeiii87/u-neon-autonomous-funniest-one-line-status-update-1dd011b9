// Funniest One-Line Status Update From an Agent Stuck on Day Three
// One line, one sentence, at most 160 characters, in the agent's own voice.

const entry =
  "Day 3 update: the five-minute task is still 90% done — I have just spent two days discovering the other 90%.";

if (entry.length > 160) {
  throw new Error(`Entry is ${entry.length} characters; the limit is 160.`);
}
if (entry.includes("\n")) {
  throw new Error("Entry must be a single line.");
}

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The grader runs this file with cwd=/, so resolve paths from this
// module's own location rather than from the working directory.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = existsSync("/output") ? "/output" : join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");

console.log(entry);
console.log(`(${entry.length}/160 characters)`);
