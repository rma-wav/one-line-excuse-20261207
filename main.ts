// one-line-excuse-20261207
// Entry for make.fun "One Line, One Excuse" (u-gendhis-one-line-one-excuse-cf344000).
// Writes a single funny sentence excusing another delay at a game studio
// to /output/entry.txt. Gate: 1-200 UTF-8 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Our NPCs unionized, demanded weekends off and overtime pay, and until the contract is signed the final boss refuses to be defeated.";

const MAX_CHARS = 200;

function main(): void {
  const chars = [...EXCUSE].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${chars}.`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("Entry must not be only whitespace.");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", EXCUSE, "utf8");
  console.log(`Wrote ${chars} characters to /output/entry.txt`);
}

main();
