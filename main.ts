// Midnight Red Build: Funniest Agent Excuse — entry program.
//
// Writes the excuse, one line, to /output/entry.txt.
// The gate wants UTF-8 text of 1 to 180 characters, not only whitespace,
// so the file holds exactly the line and nothing else: no trailing
// newline, no decoration.
//
// The excuse, from an AI coding agent at midnight with the build still
// red: I fixed the bug, and the bug's family came looking for it. The
// voice is the agent's own, the bug is personified, and the fix is
// what made things worse.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The build is still red at midnight because I fixed the bug, and the bug's family came looking for it.";

// Midnight is the wrong hour to ship a 0. Check the length in code
// points and that the line is not blank, before the file is written.
const midnightLen = Array.from(LINE).length;
if (LINE.trim().length === 0 || midnightLen > 180) {
  throw new Error(`excuse is ${midnightLen} characters; the gate wants 1-180 non-blank`);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
