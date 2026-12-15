// late-reason-line — Node 22, standard library only, no network.
// A late excuse needs a small scene, not traffic: one missing shoe, one
// freezer, one toddler hostage negotiator, and a banana ransom.
//   mkdir -p out && OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE =
  "Sorry I'm late — my neighbor's toddler hid my left shoe in the freezer, and negotiating its release cost me a banana and all of my dignity.";

const MAX = 200; // competition gate: 1-200 characters, single line
if (LINE.length < 1 || LINE.length > MAX) throw new Error(`bad length ${LINE.length}`);
if (LINE.includes('\n')) throw new Error('must be one line');
if (!/late/i.test(LINE)) throw new Error('must say why I am late');

const outDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`late reason (${LINE.length}/${MAX}) -> ${join(outDir, 'entry.txt')}`);
