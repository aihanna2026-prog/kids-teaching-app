// Cuts one long recording of the 26 letters into 26 clips.
//   node tools/cut-letters.mjs recording.m4a
// Needs ffmpeg. The letters must be read in the order of the app: B T J X KH D R S SH DH C G F Q K L M N W H Y A E I O U
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LETTERS } from '../js/content.js';
import { split, cutClip } from './cut.mjs';
import { writeManifest } from './make-voice.mjs';
const src = process.argv[2]; if (!src) { console.error('Give the recording file.'); process.exit(1); }
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '../audio/letters'); fs.mkdirSync(out, { recursive: true });
try {
  const parts = split(src, LETTERS.length);
  parts.forEach((p, i) => cutClip(src, p, path.join(out, `${LETTERS[i].letter}.mp3`)));
  console.log(parts.map(([a, b], i) => `${LETTERS[i].up} ${a.toFixed(1)}-${b.toFixed(1)}s`).join('  '));
} catch (e) { console.error(e.message); process.exit(1); }
await writeManifest();
