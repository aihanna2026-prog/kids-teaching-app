// Cuts one long recording into a known number of clips. Needs ffmpeg.
import { spawnSync } from 'node:child_process';
const run = (a) => { const r = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', ...a], { encoding: 'utf8', maxBuffer: 1 << 28 }); if (r.error) throw r.error; if (r.status !== 0) throw new Error(r.stderr.slice(-400)); return r.stderr; };
const MONO = 'aformat=channel_layouts=stereo,pan=mono|c0=0.5*c0+0.5*c1,highpass=f=70';

// Finds `count` sounds. The longest silences are the pauses between lines, and shorter ones are inside a line.
// It refuses to guess when the two are too alike, because one missing line would shift every clip after it.
export function split(src, count) {
  let why = '';
  for (const db of [-38, -42, -35, -32, -30, -28, -26]) {
    const log = run(['-i', src, '-af', `${MONO},silencedetect=noise=${db}dB:d=0.12`, '-f', 'null', '-']);
    const [, h, m, s] = /Duration: (\d+):(\d+):([\d.]+)/.exec(log), total = +h * 3600 + +m * 60 + +s;
    const st = [...log.matchAll(/silence_start: (-?[\d.]+)/g)].map((x) => Math.max(0, +x[1])), en = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((x) => +x[1]);
    const bits = []; let at = 0;
    st.forEach((x, i) => { if (x > at) bits.push([at, x]); at = en[i] ?? total; });
    if (total - at > 0.15) bits.push([at, total]); // less than that is only the end of the file
    // A very short sound on its own is a click. Close to a sound it can be the end of a word, like the b in "albaab", so it stays.
    const near = (i) => bits[i][0] - (bits[i - 1]?.[1] ?? -9) < 0.3 || (bits[i + 1]?.[0] ?? 1e9) - bits[i][1] < 0.3;
    const seg = bits.filter(([x, y], i) => y - x > 0.05 || near(i));
    if (seg.length < count) { why = `only ${seg.length} sounds`; continue; }
    const gaps = seg.slice(1).map((x, i) => ({ i, d: x[0] - seg[i][1] })).sort((a, b) => b.d - a.d), between = gaps.slice(0, count - 1), inside = gaps[count - 1]?.d || 0;
    const least = between.at(-1)?.d ?? Infinity, usual = between[Math.floor(between.length / 2)]?.d ?? Infinity;
    if (least < inside * 1.25 || least < usual * 0.45) { why = `the pauses between lines are not clear (shortest ${least.toFixed(2)}s, longest pause inside a line ${inside.toFixed(2)}s)`; continue; }
    const cuts = between.map((g) => g.i).sort((a, b) => a - b), out = []; let from = 0;
    for (const c of [...cuts, seg.length - 1]) { out.push([seg[from][0], seg[c][1]]); from = c + 1; }
    return out;
  }
  throw new Error(`Could not find exactly ${count} lines: ${why}. Look for a missing or repeated line, a cough or a short pause.`);
}

// Same loudness for every clip, a little room around it so soft sounds like S and H are not cut, and never louder than -2 dB.
const LOUD = -17, PEAK = -2;
export function cutClip(src, [a, b], file) {
  const cut = ['-ss', String(Math.max(0, a - 0.05)), '-t', String(b - a + 0.17), '-i', src], v = run([...cut, '-af', `${MONO},volumedetect`, '-f', 'null', '-']);
  const [mean, max] = ['mean', 'max'].map((k) => +new RegExp(`${k}_volume: (-?[\\d.]+)`).exec(v)[1]), gain = Math.min(LOUD - mean, PEAK - max);
  run(['-y', ...cut, '-af', `${MONO},volume=${gain.toFixed(1)}dB,afade=t=in:d=0.015,afade=t=out:st=${(b - a + 0.11).toFixed(3)}:d=0.06,adelay=60:all=1,apad=pad_dur=0.1`, '-ac', '1', '-ar', '44100', '-b:a', '96k', file]);
}
