// Seven-Day Desk-Break Plan — make.fun bounty
// u-kiencx-seven-day-desk-break-plan-ca8b5309
//
// Writes one short seven-day desk-break plan to /output/entry.txt.
// No input, no network, no secrets: the plan is embedded below.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters.
//
// Outside the grader, test locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const PLAN = `Seven-Day Desk-Break Plan — 5 min/day, no equipment, at your desk. Move slowly, never force a stretch; stop if it hurts.

Mon 10:30 Neck & eyes: chin tucks x8 (3 sec); neck half-circles x4 each way; gaze far away 20 sec; 4 slow breaths.
Tue 11:00 Shoulders: rolls x10 back, x10 forward; shrug, hold 5 sec, release x5; squeeze shoulder blades 5 sec x5; 4 slow breaths.
Wed 14:00 Back: sit tall, gentle twist each side 15 sec; round and arch your back x6; stand, reach up 10 sec; 4 slow breaths.
Thu 10:30 Eyes & posture: gaze 20 ft away 20 sec x3; slow blinks x10; sit tall, chin level, feet flat 30 sec; 4 slow breaths.
Fri 15:00 Hands & wrists: wrist circles x10 each way; palms press 15 sec; spread fingers x10; shake hands 10 sec; 4 slow breaths.
Sat 11:00 Hips & legs: seated march x10 each leg; ankle circles x10 each way; hold chair, calf raises x10 slow; 4 slow breaths.
Sun 14:00 Full reset: best move from each day, 30 sec each; gaze far 20 sec; sit tall 30 sec; 6 slow breaths.`;

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), PLAN, 'utf8');
