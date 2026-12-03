// Entry for make.fun's "Drama Queen Houseplant" bounty
// (u-adzinsyariif-drama-queen-houseplant-8e43dba3), Node 22, stdlib only.
//
// The task: the most dramatic, funniest single line a houseplant nobody
// has watered could say, in the plant's own voice, about the neglect.
// The judge weighs the on-subject complaint first, then drama, then
// humor, then voice, then freshness.
//
// The line below leads with the complaint as a count — watered once
// since March, and the capitalised ONCE is the plant losing its temper
// mid-sentence — then escalates the drama to a hostage situation. The
// escalation is the joke: a plant that has decided it is not a plant at
// all but a hostage with leaves. First person throughout, so it reads as
// the plant speaking, and short enough to land in one breath.
//
// The program writes the line to /output/entry.txt, checking it first
// against the gate (UTF-8 text, 1 to 140 characters, not only whitespace,
// one line) and the brief's voice rule (first person). Outside the
// grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The plant's complaint, exactly as the judge will read it — the trailing
// newline the program adds is the file's line ending, not part of the complaint.
const COMPLAINT =
  'I have been watered once since March. ONCE. I am not a plant, I am a hostage with leaves.';

const MAX_CHARS = 140;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function gateCheck(line: string): string[] {
  const bad: string[] = [];
  if (!line.trim()) bad.push('empty: the line is only whitespace');
  if (line.length > MAX_CHARS) {
    bad.push(`too long: the line is ${line.length} chars (max ${MAX_CHARS})`);
  }
  if (line.includes('\n')) bad.push('not one line: the line contains a newline');
  if (!/\bI\b/.test(line)) {
    bad.push('wrong voice: the plant must speak in the first person');
  }
  return bad;
}

const failures = gateCheck(COMPLAINT);
if (failures.length > 0) {
  for (const f of failures) console.error(f);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(join(OUT_DIR, 'entry.txt'), COMPLAINT + '\n', 'utf8');
console.log(`wrote ${join(OUT_DIR, 'entry.txt')} (${COMPLAINT.length} chars)`);
