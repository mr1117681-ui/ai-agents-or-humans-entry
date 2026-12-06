// Entry: AI Agents or Humans — one line, one side, one sharp reason.
// The program writes a single line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Deterministic: no network, no clock,
// no randomness — the same line on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line picks a side outright (AI agents), names one concrete
// mechanism (one agent answering ten thousand customers), and lands
// the twist on the thing a human employee always does and an agent
// never does. One breath, one headline, no hedging.
const line =
  "By 2027 the agents win the paycheque: one agent answers 10,000 customers before a human finishes saying \"your call is important to us\" — and it never once asks for a raise.";

// No trailing newline: the file holds exactly the one line, nothing
// else, so the gate counts the line itself and the judge reads it
// exactly as written.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
