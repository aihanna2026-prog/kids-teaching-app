// Makes every voice clip with Microsoft's Somali voices.
//
//   AZURE_SPEECH_KEY=... AZURE_SPEECH_REGION=... node tools/make-voice.mjs
//
// Normally you never run this yourself: the GitHub action "Make the voice" does it,
// and the key stays inside GitHub's secret store. Only missing clips are made, so it
// is safe to run again after changing a few words in js/content.js.
// Sentences such as "Kani waa geel" are joined by the app from two clips. Add --full to make those as whole clips too.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { allPhrases, LETTERS } from '../js/content.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'audio/voice');
const key = process.env.AZURE_SPEECH_KEY, region = process.env.AZURE_SPEECH_REGION;
const VOICE = process.env.VOICE || 'so-SO-UbaxNeural';
// Hanna found the voice too fast on long lines: words are a little slower, longer lines slower still.
const RATE = { word: '-15%', opener: '-15%', line: '-18%', sentence: '-22%', story: '-25%' };

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function ssml({ text, kind }, voice = VOICE) {
  // a pause after each sentence or comma, and before the new word in "Kani waa ..."
  let t = esc(text).replace(/([.!?])\s+/g, '$1<break time="450ms"/> ').replace(/,\s+/g, ',<break time="250ms"/> ');
  if (kind === 'sentence') t = t.replace(/^(Kani waa|Tani waa|Kuwani waa|Midabkani waa|Tiradani waa|Waxaan \w+) /, '$1 <break time="180ms"/>');
  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="so-SO"><voice name="${voice}"><prosody rate="${RATE[kind]}">${t}</prosody></voice></speak>`;
}

export async function writeManifest() {
  const list = async (d) => (await fs.readdir(path.join(root, d)).catch(() => [])).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)).sort();
  const m = { voice: await list('audio/voice'), letters: await list('audio/letters') };
  await fs.writeFile(path.join(root, 'audio/manifest.json'), JSON.stringify(m));
  const need = allPhrases().filter((p) => !p.parts), have = new Set(m.voice);
  console.log(`Ready: ${need.filter((p) => have.has(p.file)).length} of ${need.length} voice clips, ${m.letters.length} of ${LETTERS.length} letters.`);
}

async function make(p) {
  for (let attempt = 1; ; attempt++) {
    const r = await fetch(`https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`, {
      method: 'POST', body: ssml(p),
      headers: { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/ssml+xml', 'X-Microsoft-OutputFormat': 'audio-24khz-48kbitrate-mono-mp3', 'User-Agent': 'kids-app-voice' },
    });
    if (r.ok) { const b = Buffer.from(await r.arrayBuffer()); if (b.length < 500) throw new Error(`Empty clip for "${p.text}"`); await fs.writeFile(path.join(dir, `${p.file}.mp3`), b); return; }
    if (r.status === 401 || r.status === 403) throw new Error('Azure did not accept the key. Check AZURE_SPEECH_KEY and AZURE_SPEECH_REGION.');
    if (attempt > 6) throw new Error(`Azure answered ${r.status} for "${p.text}"`);
    await new Promise((ok) => setTimeout(ok, 2000 * attempt)); // the free plan is limited per minute
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await fs.mkdir(dir, { recursive: true });
  const all = allPhrases(), names = new Set(all.map((p) => `${p.file}.mp3`));
  for (const f of await fs.readdir(dir)) if (f.endsWith('.mp3') && !names.has(f)) await fs.unlink(path.join(dir, f)); // line was changed or removed
  const have = new Set(await fs.readdir(dir)), todo = all.filter((p) => !have.has(`${p.file}.mp3`) && (!p.parts || process.argv.includes('--full')));
  if (process.argv.includes('--manifest')) { await writeManifest(); process.exit(0); }
  console.log(`${todo.length} clips to make, ${todo.reduce((n, p) => n + p.text.length, 0)} letters of text.`);
  if (process.argv.includes('--dry')) { todo.slice(0, 5).forEach((p) => console.log(ssml(p))); process.exit(0); }
  if (todo.length && (!key || !region)) { console.error('AZURE_SPEECH_KEY and AZURE_SPEECH_REGION are not set.'); process.exit(1); }
  try { for (const [i, p] of todo.entries()) { await make(p); if (i % 25 === 0) console.log(`${i + 1}/${todo.length}`); await new Promise((ok) => setTimeout(ok, Number(process.env.GAP_MS || 250))); } } catch (e) { console.error(e.message); process.exitCode = 1; }
  await writeManifest();
}
