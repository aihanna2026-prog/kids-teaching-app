// Voice clips, letter recordings and soft sound effects.
import { clipName, allPhrases } from './content.js';
import { store } from './store.js';
const ready = new Map();
let have = new Set(), letters = new Set(), ctx = null, current = null, token = 0;
export const voiceInfo = { clips: 0, total: 0, letters: 0, browserVoice: false };
const known = new Map(allPhrases().map((p) => [p.text, p]));
const needed = [...known.values()].filter((p) => !p.parts);
export async function loadManifest() {
  voiceInfo.total = needed.length;
  try {
    const m = await (await fetch('audio/manifest.json')).json();
    have = new Set(m.voice); letters = new Set(m.letters);
    const count = () => { voiceInfo.clips = needed.filter((p) => have.has(p.file)).length; };
    voiceInfo.letters = letters.size; count();
    // A preview can keep all its clips in one file. Until that has arrived, the app shows the words in writing.
    if (m.pack) fetch(m.pack).then((q) => q.json()).then((all) => { for (const [f, b64] of Object.entries(all)) { ready.set(`audio/voice/${f}.mp3`, URL.createObjectURL(new Blob([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], { type: 'audio/mpeg' }))); have.add(f); } count(); }).catch(() => {});
  } catch { /* no clips yet */ }
}
// Until the clips exist, use a Somali voice if the browser has one (Microsoft Edge does).
let soVoice = null;
const findVoice = () => { soVoice = window.speechSynthesis?.getVoices().find((v) => /^so/i.test(v.lang)) || null; voiceInfo.browserVoice = !!soVoice; };
if (window.speechSynthesis) { findVoice(); speechSynthesis.addEventListener?.('voiceschanged', findVoice); }

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export function hush() { token++; if (current) { current.pause(); current = null; } window.speechSynthesis?.cancel(); }

// Fetch the sounds of a lesson before they are needed, so a tap is answered at once.
const fetchSound = async (url) => { if (ready.has(url)) return; ready.set(url, url); try { const r = await fetch(url); if (r.ok) ready.set(url, URL.createObjectURL(await r.blob())); } catch { /* it loads when it is played */ } };
export function prepare(ids, lines = []) {
  const files = lines.flatMap((t) => { const p = known.get(t); return !p ? [] : have.has(p.file) ? [p.file] : (p.parts || []).map(clipName); }).filter((f) => have.has(f));
  [...ids.filter((id) => letters.has(id)).map((id) => `audio/letters/${id}.mp3`), ...files.map((f) => `audio/voice/${f}.mp3`)].forEach(fetchSound);
}
const load = (url) => { const a = new Audio(ready.get(url) || url); a.preload = 'auto'; return a; };
// `early` ends the wait that many seconds before the clip does, to skip the silence at its end.
function playFile(clip, early = 0) {
  return new Promise((done) => {
    const a = typeof clip === 'string' ? load(clip) : clip; current = a;
    a.preservesPitch = true; a.playbackRate = store.s.set.slow ? 0.82 : 1;
    const guard = setTimeout(done, 9000);
    const end = () => { clearTimeout(guard); done(); };
    a.onended = end; a.onerror = end; a.onpause = end;
    if (early) a.onplaying = () => { const left = (a.duration - a.currentTime - early) / a.playbackRate; if (left > 0) setTimeout(end, left * 1000); };
    a.play().catch(end);
  });
}
// Can the child really hear this? If not, a question must also show its answer in writing.
export const canHear = (text) => { const p = known.get(text); return have.has(p?.file) || !!p?.parts?.every((x) => have.has(clipName(x))) || !!soVoice; };
export const canHearLetter = (id) => letters.has(id);
// Says one line. Resolves when it has finished, also when there is no sound,
// so the child always has time to look at the picture.
export async function say(text) {
  hush(); const mine = token;
  if (!known.has(text)) console.error('line is not in the voice list:', text);
  const p = known.get(text), f = p?.file || clipName(text), parts = p?.parts?.map(clipName);
  if (have.has(f)) await playFile(`audio/voice/${f}.mp3`);
  else if (parts?.every((x) => have.has(x))) {
    // load all the parts first, so there is no hole in the middle of the sentence
    const clips = parts.map((x) => load(`audio/voice/${x}.mp3`));
    for (const a of clips) { await playFile(a, a === clips.at(-1) ? 0 : 0.2); if (mine !== token) return false; }
  }
  else if (soVoice) await new Promise((r) => { const u = new SpeechSynthesisUtterance(text); u.voice = soVoice; u.lang = soVoice.lang; u.rate = store.s.set.slow ? 0.6 : 0.75; const g = setTimeout(r, 7000); u.onend = u.onerror = () => { clearTimeout(g); r(); }; speechSynthesis.speak(u); });
  else await wait(window.__fast ? 5 : 1000 + text.length * 60);
  return mine === token;
}
export async function sayLetter(id) {
  hush(); const mine = token;
  if (letters.has(id)) await playFile(`audio/letters/${id}.mp3`); else await wait(window.__fast ? 5 : 500);
  return mine === token;
}
// ------------------------------------------------------------ soft effects
export function unlock() { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); } catch { /* no audio */ } }
function note(f, t = 0, d = 0.5, g = 0.12, type = 'sine') {
  if (!ctx || !store.s.set.fx) return;
  const o = ctx.createOscillator(), v = ctx.createGain(), at = ctx.currentTime + t;
  o.type = type; o.frequency.value = f; v.gain.setValueAtTime(0, at); v.gain.linearRampToValueAtTime(g, at + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, at + d);
  o.connect(v).connect(ctx.destination); o.start(at); o.stop(at + d + 0.05);
}
export const fx = {
  tap: () => note(520, 0, 0.18, 0.06),
  good: () => { note(523, 0); note(659, 0.09); note(784, 0.18, 0.7); },
  soft: () => { note(311, 0, 0.35, 0.07); note(277, 0.12, 0.4, 0.06); },
  buzz: () => { note(150, 0, 0.16, 0.07, 'sawtooth'); note(120, 0.19, 0.3, 0.07, 'sawtooth'); if (store.s.set.fx) navigator.vibrate?.([90, 60, 160]); },
  win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => note(f, i * 0.11, 0.9, 0.1)),
  pop: () => note(880, 0, 0.12, 0.06),
  knock: () => { note(150, 0, 0.12, 0.25, 'triangle'); note(150, 0.16, 0.12, 0.25, 'triangle'); },
  splash: () => note(700 + Math.random() * 500, 0, 0.09, 0.025),
  count: (n) => note(392 * Math.pow(2, (n % 10) / 12), 0, 0.35, 0.1),
};
