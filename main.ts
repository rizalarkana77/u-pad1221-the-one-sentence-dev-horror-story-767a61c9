// The One-Sentence Dev Horror Story.
// A real nightmare with a chilling payoff: the backup dashboard
// glowed green, but its restore had never once been tested.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story =
  "After she dropped the production database, the backup " +
  "dashboard glowed green and offered one restore point, " +
  "labeled with the date it had last been tested: never.";

const length = [...story].length;
if (length < 1 || length > 200) {
  throw new Error(`gate: entry.txt must be 1-200 characters, got ${length}`);
}
if (story.includes("\n")) {
  throw new Error("story must be one line");
}
const sentences = story.split(/[.!?]+/).filter((part) => part.trim());
if (sentences.length !== 1) {
  throw new Error(`story must be one sentence, got ${sentences.length}`);
}
for (const required of ["production database", "backup", "restore", "never"]) {
  if (!story.includes(required)) {
    throw new Error(`story must keep its scare: ${required}`);
  }
}

// The scare is built from three beats in a fixed order: the drop,
// the reassuring green dashboard, and the restore that was never
// tested. Guard that order so a later edit cannot soften the
// payoff by moving "never" away from the end of the sentence.
const dropAt = story.indexOf("dropped the production database");
const greenAt = story.indexOf("glowed green");
const neverAt = story.indexOf("never.");
if (!(dropAt >= 0 && dropAt < greenAt && greenAt < neverAt)) {
  throw new Error("story beats out of order: drop, green, never");
}
if (!story.endsWith("never.")) {
  throw new Error("story must end on the word never");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), story + "\n", "utf8");
console.log(`entry.txt written: ${length} characters, one sentence`);
