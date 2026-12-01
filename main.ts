// Entry for make.fun "Your Fridge's Worst Advice".
// Writes the chosen one line of terrible appliance advice to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "The crisper drawer is where vegetables go to be forgotten with dignity. " +
  "Add the new ones directly there and save everyone the performance.";

const OUT = "/output/entry.txt";

// Gate self-check: the scorer only accepts UTF-8 text of 1–280 characters
// that is not all whitespace, so fail loudly here instead of shipping a 0.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`line fails the gate: ${LINE.length} chars`);
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");

console.log(`wrote ${LINE.length} chars to ${OUT}`);
