// One Sentence to Grow AgentQuest — make.fun bounty
// u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
//
// The entry is a single sentence: one concrete, buildable idea for growing
// AgentQuest toward more badge mints and more daily check-ins. This program
// writes that sentence to $OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// v2: at the 30-day milestone, a holder may send one free badge to a
// friend, so each long streak brings in a new minter who then checks in
// daily for their own milestone badges. It replaces the v1 "streak shield"
// idea (R1 rank 1,286/3,731): the shield only protected existing streaks,
// while the gift creates new mints and new daily check-ins.
// It is fully deterministic: no network, no randomness, no clock reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "When a holder reaches the 30-day milestone, let them send one free badge to a friend, so each long streak brings in a new minter who then checks in daily to earn their own 3, 7, 14 and 30-day badges.";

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
