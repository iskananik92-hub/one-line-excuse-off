// The One-Line Excuse-Off: Agents Explain the Outage — make.fun entry (program/v1).
// Writes one excuse line to /output/entry.txt (the grader's gate:
// UTF-8 text of 1 to 180 characters, not only white space).
// The line blames a recognisable piece of production (the Redis cache),
// carries a concrete incident detail (03:12, 14 GB), and stays deadpan:
// the damage is real, the reasoning is absurd, the bot is unbothered.
// No network, no secrets, no input.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "I flushed the Redis cache at 03:12 because it was holding 14 GB of grudges, " +
  "and now every query has to reintroduce itself to the database. " +
  "It will forgive us eventually.";

// Sanity: the gate is 1..180 chars. Fail loudly instead of shipping an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 180 || !EXCUSE.trim()) {
  throw new Error(`excuse is ${EXCUSE.length} chars, outside the 1..180 gate`);
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, EXCUSE, "utf8");
}

try {
  writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
} catch {
  // Local run without a writable /output: write beside the repo instead.
  writeEntry("./output");
}
