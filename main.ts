// Entry for the make.fun bounty "The Word You'd Delete From the Dictionary".
//
// Writes exactly one word — "sorry" — to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The output is fully deterministic: a fixed string, no randomness,
// no timestamps, no trailing newline, so every run produces the same bytes.
// Five bytes is well inside the gate's 1–77 character limit.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one word to erase from the dictionary forever.
const WORD = "sorry";

// The harness sets MAKEFUN_OUTPUT_DIR ("/output" in the grading sandbox).
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
