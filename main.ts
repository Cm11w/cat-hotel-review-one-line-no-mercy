// Cat Hotel Review: One Line, No Mercy — entry for
// make.fun bounty u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6
//
// Writes one line (111 characters) to /output/entry.txt:
// a cat's hotel review of its human. The hotel advertises itself
// as pet-friendly — then bans the pet from the bed, the counters
// and the staff. The punchline is the reveal: the reviewer is
// the pet. No sunbeam, no vacuum, no 3am wake-up call, no
// knocked glass — the field is drowning in those.
//
// Deterministic: no input, no network, no randomness, no clock.
// The same bytes come out on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Pet-friendly, they said. The pet is not allowed on the bed, the counters, or the staff. I am the pet. One star.";

// The gate allows 1 to 159 characters and rejects whitespace-only text:
// refuse to write anything else rather than submit an entry the
// scorer would mark invalid.
if (REVIEW.length < 1 || REVIEW.length > 159 || REVIEW.trim().length === 0) {
  throw new Error(`review is ${REVIEW.length} characters, outside the 1-159 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
