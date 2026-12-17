// THE PILLOW — 1 drool treaty, binding at 7:40.
// Writes the entry text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Mock-judge winner E of 5; courtroom address + 7:40 timestamp added.
const text =
  "Your Honor, I tried to wake you, but you drooled a treaty at 7:40 and I'm bound by the damp clause.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`wrote ${text.length} chars to entry.txt`);
