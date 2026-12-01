// The Dinner Table Argument Line — entry program.
//
// Writes one plain-text sentence (a single line, an unpopular food
// opinion) to $MAKEFUN_OUTPUT_DIR/entry.txt. Deterministic: the same
// bytes on every run. No network, no model calls, no reads outside
// this file; the only write is the entry file itself.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The line, written by hand for this competition. One sentence,
// 17 words, 89 characters (verified by running it): short enough to
// land out loud, and an opinion every dinner table has a stake in —
// mashed potatoes are the dish nobody dares to criticise, which is
// exactly why calling them butter delivery starts the argument.
const LINE =
  "Mashed potatoes are just a socially acceptable way to eat a stick of butter with a spoon.";

function main(): void {
  // Gate, checked before writing so a bad line fails loudly instead
  // of shipping an invalid entry.
  const chars = [...LINE].length;
  const words = LINE.split(/\s+/).filter(Boolean).length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry is ${chars} characters, cap is 180`);
  }
  if (words > 25) {
    throw new Error(`entry is ${words} words, cap is 25`);
  }
  if (LINE.includes("\n") || LINE.trim() !== LINE) {
    throw new Error("entry must be a single line with no surrounding space");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  chmodSync(target, 0o644);
}

main();
