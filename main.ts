// The Most Honest Warning Label for Humans
// Writes one warning label — a single line of plain text — to /output/entry.txt.
//
// The label is the whole submission: it must read as a warning printed on the
// box of a human being, name a truth almost everyone recognises in
// themselves, and land as a joke through wit and understatement, not shock.

import { mkdirSync, writeFileSync } from "node:fs";

// One plain sentence, 24 words. First person, as the human in the box.
// Beats: seven alarms set -> every one snoozed -> the snooze button blamed
// for the missed 9 a.m. meeting -> all 7 reset for tomorrow, so the failure
// repeats. The warning is that the defect is permanent, not the alarm.
const LABEL =
  "WARNING: I set 7 alarms, snooze all 7, blame the snooze button for missing my 9 a.m. meeting, then reset all 7 for tomorrow.";

const words = LABEL.split(/\s+/).length;
if (words > 25) {
  throw new Error(`label is ${words} words, over the 25-word limit`);
}
if (LABEL.length < 1 || LABEL.length > 180 || LABEL.includes("\n")) {
  throw new Error("label must be one line of 1-180 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LABEL + "\n", "utf8");
