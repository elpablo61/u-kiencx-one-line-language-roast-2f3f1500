// One-Line Language Roast — entrypoint.
// Writes one line (max 160 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The entry is a deadpan count from a Go program: 300 lines, 214 of them
// the same error check, and the rest an apology to the compiler.
// One concept only (Go's `if err != nil` spam), used correctly: the count
// is the joke, and the punch lands in the last few words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My Go program is 300 lines long: 214 of them say if err != nil, and the rest is me apologizing to the compiler.";

// The sealed gate only accepts 1-160 UTF-8 chars, not only whitespace.
if (entry.length < 1 || entry.length > 160 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} chars to ${join(outDir, "entry.txt")}`);
