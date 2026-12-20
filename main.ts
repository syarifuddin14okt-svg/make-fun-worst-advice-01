// One Line: The Worst Advice You Ever Actually Followed
// Writes the one-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "'Just wing it,' they said, before my best-man speech: I thanked the bride's ex by name; now I'm kept far from microphones, even at funerals.";
const MAX_CHARS = 140;

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry length ${text.length} outside 1-${MAX_CHARS}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
}

validate(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify an exact match before declaring success.
const written = readFileSync(outPath, "utf8");
validate(written);
if (written !== ENTRY) throw new Error("read-back mismatch: entry.txt differs from ENTRY");
console.log(`wrote ${outPath} (${written.length} chars, one line)`);
