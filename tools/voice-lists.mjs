// For any voice that gives one long recording: a person reading aloud, or a website that makes speech.
//
//   node tools/voice-lists.mjs write FOLDER [--max 2000]     writes numbered lists of the lines that still need a clip
//   node tools/voice-lists.mjs cut FOLDER/01-lines.json recording.mp3     cuts the recording of that list into clips
//
// Read each list from top to bottom with a pause of about 1.5 seconds after every line.
// The .json beside each list remembers which line is which, so keep the two together. Needs ffmpeg to cut.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { allPhrases } from '../js/content.js';
import { split, cutClip } from './cut.mjs';
import { writeManifest } from './make-voice.mjs';
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../audio/voice'), [, , job, where, rec] = process.argv;
// the short lines come first, so the smaller recording is also the test
const GROUPS = { lines: ['opener', 'line', 'story', 'sentence'], words: ['word'] };

if (job === 'write' && where) {
  const i = process.argv.indexOf('--max'), max = i > 0 ? +process.argv[i + 1] : 2000; if (!(max > 0)) { console.error('--max needs a number.'); process.exit(1); }
  const need = allPhrases().filter((p) => !p.parts && !fs.existsSync(path.join(dir, `${p.file}.mp3`)));
  fs.mkdirSync(where, { recursive: true }); let n = 0, total = 0;
  for (const [group, kinds] of Object.entries(GROUPS)) {
    const lists = []; let size = Infinity;
    for (const p of need.filter((x) => kinds.includes(x.kind))) { if (size + p.text.length + 2 > max) { lists.push([]); size = 0; } lists.at(-1).push(p); size += p.text.length + 2; }
    for (const list of lists) {
      const base = path.join(where, `${String(++n).padStart(2, '0')}-${group}`), text = list.map((p) => (/[.!?]$/.test(p.text) ? p.text : `${p.text}.`)).join('\n\n');
      fs.writeFileSync(`${base}.txt`, `${text}\n`); fs.writeFileSync(`${base}.json`, JSON.stringify(list.map(({ text, file }) => ({ text, file })), null, 1)); total += text.length;
      console.log(`${path.basename(base)}: ${list.length} lines, ${text.length} characters`);
    }
  }
  console.log(`${n} lists, ${need.length} lines, ${total} characters with the line breaks.`);
} else if (job === 'cut' && where && rec) {
  const list = JSON.parse(fs.readFileSync(where, 'utf8')), current = new Set(allPhrases().map((p) => p.file)), old = list.filter((p) => !current.has(p.file));
  if (old.length) console.log(`No longer in the app, so not saved: ${old.map((p) => p.text).join(' | ')}`);
  try {
    const parts = split(rec, list.length); fs.mkdirSync(dir, { recursive: true });
    parts.forEach((p, i) => { if (current.has(list[i].file)) cutClip(rec, p, path.join(dir, `${list[i].file}.mp3`)); });
    console.log(parts.map(([a, b], i) => `${a.toFixed(1)}-${b.toFixed(1)}s  ${list[i].text}`).join('\n'));
  } catch (e) { console.error(e.message); process.exit(1); }
  await writeManifest();
} else { console.error('Use: write FOLDER [--max 2000]   or   cut LIST.json RECORDING'); process.exit(1); }
