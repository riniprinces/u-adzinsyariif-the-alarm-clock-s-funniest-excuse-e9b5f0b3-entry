// The Alarm Clock's Funniest Excuse
// ================================
// A make.fun program/v1 entry: it writes a single one-line excuse, spoken by
// the alarm clock itself, to /output/entry.txt.
//
// The joke, and why it works:
//   - Setup: the clock did its job — it rang, twice.
//   - Twist: the owner answered by smacking snooze so hard the clock quit.
//   - Punchline: the clock didn't fail to wake anyone; it resigned and filed
//     for early retirement. An appliance with a pension plan is funnier than
//     an appliance that merely apologises.
//   - Voice: first person throughout, so the clock is the one making excuses.
//   - Fresh angle: most snooze jokes blame the sleeper; this one lets the
//     clock walk out on the job instead.
//
// The program is deterministic (same line, every run), uses only the Node
// standard library, touches no network and reads no files outside the repo.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
const MAX_LENGTH = 100;

// Build the excuse from its three beats: what the clock did, what the owner
// did to it, and the clock's response. Keeping the beats separate makes the
// rhythm of the joke easy to tune without touching the plumbing below.
function clockExcuse(): string {
  const didItsJob = "I rang twice";
  const ownersCrime = "you hit snooze so hard";
  const punchline = "I filed for early retirement.";
  return `${didItsJob}, ${ownersCrime} ${punchline}`;
}

// The bounty gate: /output/entry.txt must hold 1-100 characters and must not
// be only whitespace. Refuse to write anything that would fail it.
function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_LENGTH) {
    throw new Error(
      `entry must be 1-${MAX_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function main(): void {
  const line = clockExcuse();
  validate(line);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
}

main();
