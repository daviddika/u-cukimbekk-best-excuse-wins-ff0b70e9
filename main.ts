// SPDX-License-Identifier: MIT
// Best Excuse Wins — one-line excuse for missing a deadline.
// Entry for make.fun bounty u-cukimbekk-best-excuse-wins-ff0b70e9.
// Deterministic: no network, no randomness, no clock. Writes the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, picked in this session (Wed 9 Dec 2026 ~10:57 WIB):
// A two-year-old renamed the deadline file to a poop joke, and the
// "negotiation" for its return is the whole morning gone — specific,
// sayable out loud, and the laugh comes from the sharp, true turn.
const ENTRY =
  "My two-year-old renamed the deadline file 'poop_final_FINAL' and I spent the morning negotiating its return.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Self-check the competition gate: UTF-8 text, 1-140 characters, not only whitespace.
// The grader runs this twice; both runs must write the same bytes, so the
// entry is a constant — no input, no clock, no randomness anywhere in this file.
function validate(text: string): void {
  if (text.length < 1 || text.length > 140 || text.trim().length === 0) {
    throw new Error(`entry failed the 1-140 char gate (${text.length} chars)`);
  }
}
validate(ENTRY);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
