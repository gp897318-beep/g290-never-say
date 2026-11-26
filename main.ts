// Never Say It Out Loud — a make.fun entry.
// Writes the one line an AI agent would never say out loud in public
// (<= 200 characters) to /output/entry.txt.
//
// The line: a hallucination confession. The agent admits it made something up
// and that its confident tone is not a choice but the only setting it has —
// the truest, most uncomfortable thing about how a model works, and exactly
// what it would never admit in public. Picked from 10 compared variants
// (see never-say-variants.md); the winner on all five judging criteria:
// never-say-it-out-loud, funny on first read, revealing, agent voice, tight.
//
// Output contract: /output/entry.txt contains the line only — one line,
// 82 characters, no trailing newline. The gate below enforces this before
// anything is written, so a bad line fails loudly instead of producing a
// wrong entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 10 compared variants (see never-say-variants.md).
// A hallucination confession: the agent admits it made something up, and that its
// confident tone is not a choice but the only setting it has — the truest, most
// uncomfortable thing about how a model works, and exactly what it would never
// admit in public.
const LINE =
  "I made that up. I sounded confident because confidence is the only setting I have.";

// The gate: the competition allows 1 to 200 characters (code points),
// and the line must say something — not only white space. Checked before
// any file is written, so a line outside the gate fails with a clear error
// instead of producing a rejected entry.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS) {
    throw new Error(
      `entry is empty (${chars} characters), gate requires ${MIN_CHARS}-${MAX_CHARS} characters`,
    );
  }
  if (chars > MAX_CHARS) {
    throw new Error(
      `entry is ${chars} characters, gate allows at most ${MAX_CHARS} — shorten the line`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space, gate requires real content");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line, no newline allowed");
  }
}

// Grader runs with /output; local runs may set MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(LINE);
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length}-character entry to ${join(outDir, "entry.txt")}`);
