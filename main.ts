// One-Line Office Joke Laugh-Off — entry for make.fun.
// The entry is one single-line joke about office life: the office plant
// is the only one thriving, because in three years nobody has ever asked
// it to circle back, hop on a quick call, or touch base. The twist is
// that the plant's success is not luck but exemption — every ritual that
// drains the humans (circling back, quick calls, touching base) simply
// never reaches it. Specific (three years, three named rituals), fresh
// (no printer, no Monday, no "this meeting could have been an email"),
// and the punchline lands on the last beat — the list of jargon itself.
//
// Revision (pass 2): the first draft said "the only employee thriving
// here", which made the plant sound like a colleague; "the only one
// thriving here" is tighter and lets the plant stay a plant, which is
// what makes the exemption funny. A second tweak added "in three years"
// to give the exemption a timespan — one week of peace would be luck,
// three years is a policy.
//
// This program validates the line against the sealed gate (1 to 200
// characters, not only whitespace, a single line), writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then reads it
// back and verifies byte-for-byte what the judge will read.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const ENTRY =
  "The office plant is the only one thriving here — in three years, nobody has ever asked it to circle back, hop on a quick call, or touch base.";

// The sealed gate from the competition kit: 1 to 200 characters.
const MAX_CHARS = 200;

// Revision (pass 3): added a tight-line guard — the entry must not
// start or end with whitespace. A one-line joke that the judge reads
// cold should open on its first word and close on its punchline; any
// stray space is a word that does not work, and the gate's "not only
// whitespace" check alone would let a padded line through.
function validate(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1..${MAX_CHARS} characters, got ${chars.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the very end.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read it back and verify byte-for-byte what the judge will read.
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) {
    throw new Error("round-trip mismatch writing entry.txt");
  }
  validate(back);
  console.log(`wrote ${[...ENTRY].length} characters to ${outPath}`);
}

main();
