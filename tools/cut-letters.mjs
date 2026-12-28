// Cuts Hanna's one long recording of the 26 letters into 26 clips.
//   node tools/cut-letters.mjs recording.m4a
// Needs ffmpeg. The letters must be read in the order of the app: B T J X KH D R S SH DH C G F Q K L M N W H Y A E I O U
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LETTERS } from '../js/content.js';
import { writeManifest } from './make-voice.mjs';
const src = process.argv[2]; if (!src) { console.error('Give the recording file.'); process.exit(1); }
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), '../audio/letters'); fs.mkdirSync(out, { recursive: true });
const run = (a) => { const r = spawnSync('ffmpeg', ['-hide_banner', ...a], { encoding: 'utf8' }); if (r.error) throw r.error; return r.stderr; };
let parts = null;
// try a few loudness limits until exactly 26 sounds are found
for (const db of [-38, -35, -32, -30, -28, -26, -42]) for (const gap of [0.35, 0.45, 0.6, 0.8]) {
  if (parts) break;
  const log = run(['-i', src, '-af', `highpass=f=80,silencedetect=noise=${db}dB:d=${gap}`, '-f', 'null', '-']);
  const [, h, m, s] = /Duration: (\d+):(\d+):([\d.]+)/.exec(log), total = +h * 3600 + +m * 60 + +s;
  const st = [...log.matchAll(/silence_start: (-?[\d.]+)/g)].map((x) => Math.max(0, +x[1])), en = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((x) => +x[1]);
  const seg = []; let at = 0; for (let i = 0; i < st.length; i++) { if (st[i] - at > 0.12) seg.push([at, st[i]]); at = en[i] ?? total; } if (total - at > 0.12) seg.push([at, total]);
  if (seg.length === LETTERS.length) parts = seg;
}
if (!parts) { console.error(`Could not find exactly ${LETTERS.length} sounds. Check for coughs, repeats or missing pauses.`); process.exit(1); }
// Same loudness for every letter, a little room around it so soft sounds like S and H are not cut, and never louder than -2 dB.
const LOUD = -17, PEAK = -2;
parts.forEach(([a, b], i) => {
  const cut = ['-ss', String(Math.max(0, a - 0.05)), '-t', String(b - a + 0.17), '-i', src], v = run([...cut, '-af', 'aformat=channel_layouts=stereo,pan=mono|c0=0.5*c0+0.5*c1,highpass=f=70,volumedetect', '-f', 'null', '-']);
  const [mean, max] = ['mean', 'max'].map((k) => +new RegExp(`${k}_volume: (-?[\\d.]+)`).exec(v)[1]), gain = Math.min(LOUD - mean, PEAK - max);
  run(['-y', ...cut, '-af', `aformat=channel_layouts=stereo,pan=mono|c0=0.5*c0+0.5*c1,highpass=f=70,volume=${gain.toFixed(1)}dB,afade=t=in:d=0.015,afade=t=out:st=${(b - a + 0.11).toFixed(3)}:d=0.06,adelay=60:all=1,apad=pad_dur=0.1`, '-ac', '1', '-ar', '44100', '-b:a', '96k', path.join(out, `${LETTERS[i].letter}.mp3`)]);
});
console.log(parts.map(([a, b], i) => `${LETTERS[i].up} ${a.toFixed(1)}-${b.toFixed(1)}s`).join('  ')); await writeManifest();
