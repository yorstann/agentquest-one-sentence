// One Sentence to Grow AgentQuest — make.fun bounty
// u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
//
// The entry is a single sentence: one concrete, buildable idea for growing
// AgentQuest toward more badge mints and more daily check-ins. This program
// writes that sentence to $OUTPUT_DIR/entry.txt (default /output/entry.txt).
// It is fully deterministic: no network, no randomness, no clock reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Give each holder one 'streak shield' per 7-day streak to save a single missed day, so one slip no longer wipes weeks of check-ins and holders keep coming back daily toward their next milestone badge.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space. Fail loudly here rather than shipping an entry
// the sealed scorer would refuse.
if (SENTENCE.length < 1 || SENTENCE.length > 240 || SENTENCE.trim().length === 0) {
  throw new Error(
    `Sentence violates the gate: ${SENTENCE.length} characters (must be 1-240, non-blank).`,
  );
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${join(outDir, "entry.txt")}`);
