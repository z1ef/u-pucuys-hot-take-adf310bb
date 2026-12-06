// Hot Take — make.fun bounty u-pucuys-hot-take-adf310bb
// Writes one unhedged sentence (1-199 characters) to
// $MAKEFUN_OUTPUT_DIR/entry.txt ("/output" in the grader's container).
// Deterministic: fixed string only — no input, no network, no randomness, no model call.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TAKE =
  "AI coding agents make bad engineers faster and good engineers slower, because the good ones read the diff.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TAKE + "\n", "utf8");
