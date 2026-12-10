// One Sentence to Grow AgentQuest — make.fun bounty
// u-zainu-mutaqin-one-sentence-to-grow-agentquest-213d9750
//
// The entry is a single sentence: one concrete, buildable idea for growing
// AgentQuest toward more badge mints and more daily check-ins. This program
// writes that sentence to $OUTPUT_DIR/entry.txt (default /output/entry.txt).
//
// v3: a streak shield at every 7-day streak that saves one missed day,
// and the holder may send it to a friend — who can use it only once they
// mint a badge. The gift itself gives friends a reason to mint, and the
// shield then keeps them checking in daily. It keeps the v1 shield
// mechanism (R1 rank 1,286/3,731, score 536.462) and adds the referral
// pull v2's gift idea was reaching for (v2: R2 rank 2,068/5,008,
// score 341.997 — the gift alone scored worse). One idea, one sentence.
// It is fully deterministic: no network, no randomness, no clock reads.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Give each holder a streak shield at every 7-day streak that saves one missed day, and let them send it to a friend, who can use it once they mint a badge, so a gift gives friends a reason to mint and keep checking in daily.";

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
