// Ember Ex Word — One Word From Your Ex (make.fun)
// The word an ex would use to describe the entrant. Exactly one word,
// written to /output/entry.txt (UTF-8, 1-24 chars, not whitespace-only).
//
// Three drafts weighed against the judge's brief (funniest + most
// painfully honest, lands instantly, relatable, no near-synonym keeps
// the edge):
//   A "Roommate"    — strong: the relationship decayed into cohabiting
//                       strangers. Relatable, but a familiar punchline.
//   B "Placeholder" — PICK: "he was just a placeholder." Funny because
//                       it is a job title nobody wants; it stings because
//                       it is true and the entrant plainly knows it; it
//                       lands instantly and no synonym ("temporary",
//                       "stand-in", "rebound") keeps the same edge.
//   C "Almost"      — sharp ("almost the one") but reads as a verdict,
//                       not a word an ex would use to describe a person;
//                       weaker on the judge's first criterion.
// Entry: "Placeholder" (11 chars).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const WORD = "Placeholder";
const OUT_DIR = "/output";
const OUT_PATH = `${OUT_DIR}/entry.txt`;

// Pre-write guards: exactly one word, 1-24 chars, never whitespace-only.
// These run before anything touches the disk, so a bad word fails
// loudly instead of writing an entry the gate would refuse.
if (WORD.length < 1 || WORD.length > 24) {
  throw new Error(`entry length ${WORD.length} is outside 1-24 chars`);
}
if (WORD.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (/\s/.test(WORD)) {
  throw new Error("entry must be exactly one word (no whitespace inside)");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, WORD, "utf8");

// Read-back self-check: the file must hold exactly the chosen word,
// 1-24 chars, and not whitespace-only.
const back = readFileSync(OUT_PATH, "utf8");
if (back !== WORD) {
  throw new Error(`read-back mismatch: ${JSON.stringify(back)}`);
}
if (back.length < 1 || back.length > 24 || back.trim().length === 0) {
  throw new Error("entry fails the 1-24 char gate");
}
console.log(`wrote ${back.length}-char entry: ${back}`);
