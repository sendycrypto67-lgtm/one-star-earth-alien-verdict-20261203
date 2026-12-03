// One-Star Earth: An Alien's Verdict — entry program.
//
// Writes the two-sentence one-star review of Earth, filed by a
// disappointed alien tourist, to /output/entry.txt.
//
// The gate (sealed scorer): /output/entry.txt must be UTF-8 text of
// 1 to 250 characters, not only white space. The program checks the
// review against that gate before writing, so an invalid review can
// never reach the judge. The output is a fixed string, so repeated
// runs write byte-identical files.
//
// Run: node main.ts  (the grader runs Node 22.23.4; main.ts runs as-is)

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: 187 characters, two sentences.
// A tourist arrives, discovers the planet's gravity has no off
// switch, and spends the whole stay flattened to the hotel mattress
// like a piece of checked luggage. The verdict is deadpan: the bed
// itself was comfortable, which is no comfort at all when gravity
// will not let you sit up to enjoy it. The joke treats gravity as
// a hotel amenity that cannot be switched off, and the complaint is
// one specific, physical grievance a traveller would actually log.
const REVIEW =
  "The gravity on this planet never switches off, so I spent my whole stay pinned to the mattress like checked luggage. One star: the bed was comfortable, but I could not get up to enjoy it.";

const MAX_CHARS = 250;

function main(): void {
  const text = REVIEW.trim();

  // Gate: 1 to 250 characters of UTF-8 text, not only white space.
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry is ${text.length} chars, must be 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  // The task allows at most two sentences; count the sentence
  // terminators so a longer review can never slip through.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators > 2) {
    throw new Error(`entry has ${terminators} sentences, at most 2 allowed`);
  }
  // One block of text: a stray newline would split the review the
  // judge reads, so refuse it rather than write a broken entry.
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must not contain a line break");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`${text.length} chars: ${text}`);
}

main();
