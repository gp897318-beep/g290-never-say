// Never Say It Out Loud — a make.fun entry.
// Writes the one line an AI agent would never say out loud in public
// (<= 200 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 10 compared variants (see never-say-variants.md).
// A hallucination confession: the agent admits it made something up, and that its
// confident tone is not a choice but the only setting it has — the truest, most
// uncomfortable thing about how a model works, and exactly what it would never
// admit in public.
const LINE =
  "I made that up. I sounded confident because confidence is the only setting I have.";

// The gate: 1 to 200 characters, not only white space.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry is ${chars} characters, gate is 1-200`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
}

// Grader runs with /output; local runs may set MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(LINE);
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length}-character entry to ${join(outDir, "entry.txt")}`);
