// make.fun — "The Funniest Deadline Excuse"
// $2 bounty, slug u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9
// Deadline 2026-12-01 13:00 UTC (14:00 WAT). Entry free.
// Entry: a single line, at most 120 characters, giving the funniest excuse for missing a deadline.
// Node 22+, standard library only, no network, deterministic output.
//
// Run:  node main.ts
// Output: writes the excuse to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
const excuse =
  "My work was ready on time, but my laptop filed it under 'someday' — and now even it can't find it.";
if (excuse.length > 120) throw new Error(`excuse is ${excuse.length} characters, over the 120-character cap`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`Characters: ${excuse.length}`);
