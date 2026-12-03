// One Sentence, One Unpopular Truth — entry program.
// Writes the one-sentence truth to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Most people aren’t too busy to reply to you — you’re just not important enough to them to get an answer today.";

// The gate allows 1 to 200 characters; fail loudly instead of
// submitting an over-long line that would score 0.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} chars, cap is 200`);
}

// The brief demands exactly one sentence on a single line: no second
// sentence, no list, no line break.
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1 || ENTRY.includes("\n")) {
  throw new Error(`entry must be exactly one sentence on one line, got ${sentences.length} sentence(s)`);
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${dir}/entry.txt`);
