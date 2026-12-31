// The opening. Soomi the camel melts into a letter S, the other letters flow out of it one after another,
// and the finished word glides to its place on the first screen.
// Every shape is a soft line of N points, each with its own thickness, so one shape can always flow into the next.
import { el, $ } from './lib.js';
import { camel } from './camel.js';

const N = 72;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (t) => Math.max(0, Math.min(1, t));
const soft = (t) => { t = clamp(t); return t * t * t * (t * (6 * t - 15) + 10); };
const back = (t) => { t = clamp(t) - 1; return 1 + 2.6 * t * t * t + 1.6 * t * t; };
// a time window as 0..1
const part = (t, from, long) => (t - from) / long;

// a smooth line through the given points [x, y, r], as N points at equal steps
function line(pts) {
  const fine = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    for (let k = 0; k < 24; k++) { const t = k / 24, f = (j) => 0.5 * (2 * p1[j] + (p2[j] - p0[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t * t + (3 * p1[j] - p0[j] - 3 * p2[j] + p3[j]) * t * t * t); fine.push([f(0), f(1), f(2)]); }
  }
  fine.push(pts.at(-1)); return even(fine);
}
function even(fine) {
  const at = [0]; for (let i = 1; i < fine.length; i++) at.push(at[i - 1] + Math.hypot(fine[i][0] - fine[i - 1][0], fine[i][1] - fine[i - 1][1]));
  const out = []; let i = 0;
  for (let k = 0; k < N; k++) { const d = (at.at(-1) * k) / (N - 1); while (i < at.length - 2 && at[i + 1] < d) i++; const t = clamp((d - at[i]) / (at[i + 1] - at[i] || 1)); out.push([0, 1, 2].map((j) => lerp(fine[i][j], fine[i + 1][j], t))); }
  return out;
}
const arc = (cx, cy, rx, ry, from, to, r) => Array.from({ length: 49 }, (_, i) => { const a = ((from + ((to - from) * i) / 48) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), r]; });

// The camel without legs, in the units of its drawing: nose, head, neck, back.
const BODY = line([[240, 98, 19], [222, 92, 26], [198, 80, 37], [186, 104, 24], [180, 130, 20], [166, 148, 27], [142, 156, 35], [116, 156, 39], [92, 157, 35], [80, 158, 24]]);
// The letters of Quicksand Bold, in thousandths of the letter size, with y going up from the line.
const S = line([[484, 588], [400, 634], [301, 652], [205, 633], [133, 583], [110, 508], [133, 437], [200, 388], [293, 355], [395, 323], [470, 270], [497, 196], [470, 118], [400, 66], [300, 47], [190, 70], [98, 122]].map(([x, y]) => [x, y, 58]));
const RING = even(arc(312, 267, 212, 222, 270, -90, 57));
const HUMP = even([[125, 61, 60], ...arc(293, 317, 168, 173, 180, 0, 57), [461, 61, 60]]), HUMP2 = HUMP.map(([x, y, r]) => [x + 336, y, r]);
const I = even([[118, 61, 60], [118, 474, 60]]);
// The pieces of the word after the S, and the letter each one belongs to.
// A drop leaves the S and opens into an o, the o gives a second o, that one opens into the m, and the leg of the m gives the i.
const PIECES = [[RING, 1], [RING, 2], [HUMP, 3], [HUMP2, 3], [I, 4]], WIDE = [597, 624, 624, 922, 236];

// colors as numbers
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const FUR = rgb('#E9C08A'), TEAL = rgb('#2F6F77'), DARK = rgb('#1F3F4A');
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join()})`;
const blend = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

// When things happen, in seconds
const T = { hop: 0.75, melt: 1.45, s: 1.6, out: 2.5, land: 4.15, end: 5.1 };

export async function intro(app) {
  if (window.__fast || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = el(`<div class="intro"><div class="glowing"></div>${camel('')}<canvas></canvas></div>`); document.body.append(box);
  app.classList.add('opening');
  const stop = () => { box.remove(); app.classList.remove('opening', 'arrive'); };
  try { await Promise.race([document.fonts.load('700 60px Quicksand', 'Soomi'), new Promise((r) => setTimeout(r, 1500))]); } catch { /* the system font will do */ }
  const h1 = $('.hello h1', app); if (!h1) return stop();
  const cam = $('.camel', box), cv = $('canvas', box), g = cv.getContext('2d'), sun = $('.glowing', box);

  let W, H, size, first, word, home;
  const measure = () => {
    W = innerWidth; H = innerHeight; const d = Math.min(devicePixelRatio || 1, 2); cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); g.lineCap = g.lineJoin = 'round';
    size = Math.min(W * 0.62, H * 0.5); Object.assign(cam.style, { width: `${size}px`, left: `${(W - size) / 2}px`, top: `${(H - size * 0.926) / 2}px` });
    // three layouts of the word: where each letter starts, the line it stands on, and the letter size
    const e1 = size * 0.95, e2 = Math.min(W * 0.27, H * 0.4, 230), total = WIDE.reduce((a, b) => a + b) / 1000;
    let x = (W - total * e2) / 2;
    first = { e: e1, y: H / 2 + e1 * 0.35, x: WIDE.map(() => W / 2 - e1 * 0.3) };
    word = { e: e2, y: H / 2 + e2 * 0.3, x: WIDE.map((w) => { const at = x; x += (w * e2) / 1000; return at; }) };
    const e = parseFloat(getComputedStyle(h1).fontSize), r = document.createRange(), node = h1.firstChild, mark = el('<i style="display:inline-block;width:0;height:0"></i>');
    const xs = WIDE.map((_, i) => { r.setStart(node, i); r.setEnd(node, i + 1); return r.getBoundingClientRect().left; });
    h1.append(mark); const y = mark.getBoundingClientRect().bottom; mark.remove(); home = { e, y, x: xs };
  };
  if (h1.textContent.length !== WIDE.length) return stop();
  measure(); addEventListener('resize', measure);
  const place = (shape, i, l) => shape.map(([x, y, r]) => [l.x[i] + (x * l.e) / 1000, l.y - (y * l.e) / 1000, (r * l.e) / 1000]);
  const flow = (a, b, t) => (t <= 0 ? a : t >= 1 ? b : a.map((p, k) => [lerp(p[0], b[k][0], t), lerp(p[1], b[k][1], t), lerp(p[2], b[k][2], t)]));
  // one line, thick or thin along the way
  const paint = (pts, color) => {
    if (typeof color === 'string') { g.strokeStyle = color; g.lineWidth = pts[0][2] * 2; g.beginPath(); pts.forEach(([x, y], k) => (k ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); return; }
    for (let k = 0; k < N - 1; k++) { const a = pts[k], b = pts[k + 1]; g.strokeStyle = color(k / (N - 1)); g.lineWidth = a[2] + b[2]; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
  };

  let t = 0, last = 0, arrived = false;
  const skip = () => { if (t < T.land - 0.1) t = Math.max(t, T.out); fast = 2.2; }; let fast = 1;
  addEventListener('keydown', skip); box.addEventListener('pointerdown', skip);
  await new Promise((done) => {
    const frame = (now) => {
      if (!app.classList.contains('start') || !h1.isConnected) return done();
      t += Math.min((now - (last || now)) / 1000, 0.04) * fast; last = now;
      // the camel comes in, makes one happy hop, then tucks in legs, tail and face
      const come = back(part(t, 0.05, 0.7)), hop = Math.sin(Math.PI * clamp(part(t, T.hop, 0.5))), melt = soft(part(t, T.melt, 0.45));
      const land = clamp(part(t, T.hop + 0.5, 0.3)), squash = 1 - 0.05 * Math.sin(Math.PI * land);
      cam.style.opacity = Math.min(clamp(part(t, 0.05, 0.4)), 1 - soft(part(t, T.melt + 0.22, 0.3)));
      cam.style.transform = `translateY(${-hop * size * 0.09}px) scale(${(0.8 + 0.2 * come) * (2 - squash)},${(0.8 + 0.2 * come) * squash})`;
      cam.style.setProperty('--melt', melt);
      sun.style.opacity = soft(part(t, 0, 0.8)) * (1 - soft(part(t, T.land, 0.7))); sun.style.transform = `translate(-50%,-50%) scale(${lerp(0.7, 1, soft(part(t, 0, 1.2))) + 0.35 * soft(part(t, T.out, 1.1))})`;

      g.clearRect(0, 0, W, H);
      if (t > T.melt + 0.12) {
        const spread = soft(part(t, T.out, 1)), go = soft(part(t, T.land, 0.8));
        const mid = (i) => ({ e: lerp(lerp(first.e, word.e, spread), home.e, go), y: lerp(lerp(first.y, word.y, spread), home.y, go), x: Object.assign([], { [i]: lerp(lerp(first.x[i], word.x[i], spread), home.x[i], go) }) });
        const u = size / 270, body = BODY.map(([x, y, r]) => [(W - size) / 2 + x * u, (H - size * 0.926) / 2 + y * u, r * u]);
        const turn = soft(part(t, T.s, 0.85)), ink = blend(TEAL, DARK, go);
        // the color of the scarf runs through the whole camel
        const tint = (k) => mix(FUR, TEAL, clamp((soft(part(t, T.s - 0.05, 0.75)) * 1.7 - Math.abs(k - 0.42)) * 2.6));
        g.globalAlpha = clamp(part(t, T.melt + 0.12, 0.16)) * (1 - clamp(part(t, T.end - 0.22, 0.2)));
        let shape = flow(body, place(S, 0, mid(0)), turn);
        // every next piece starts as the one before it and flows on to its own place
        const all = [shape];
        for (const [i, [target, letter]] of PIECES.entries()) {
          const own = soft(part(t, T.out + 0.05 + i * 0.16, 0.66)); if (!own) break;
          if (i === 0) shape = shape.map(() => shape[Math.round(N * 0.64)]); // the drop
          if (i === 4) { const [x, y, w] = shape.at(-1); shape = shape.map((_, k) => [x, y - (k / (N - 1)) * w * 4, w]); } // the leg
          shape = flow(shape, place(target, letter, mid(letter)), own); all.push(shape);
        }
        const color = mix(ink, ink, 0);
        for (let i = all.length - 1; i >= 0; i--) paint(all[i], i === 0 && turn < 1 ? tint : color);
        // the small top of the m grows, and last of all the dot jumps up from the i
        const top = soft(part(t, T.out + 0.85, 0.3)); if (top) { const l = mid(3); paint([[125, 317, 60], [125, lerp(317, 474, top), 60]].map(([x, y, w]) => [l.x[3] + (x * l.e) / 1000, l.y - (y * l.e) / 1000, (w * l.e) / 1000]), color); }
        const up = part(t, T.out + 1.12, 0.42); if (up > 0) { const l = mid(4), j = back(up), y = lerp(440, 660, j) + 90 * Math.sin(Math.PI * clamp(up)); g.fillStyle = color; g.beginPath(); g.ellipse(l.x[4] + 0.118 * l.e, l.y - (y * l.e) / 1000, 0.063 * l.e, 0.0595 * l.e, 0, 0, 7); g.fill(); }
      }
      if (t > T.land && !arrived) { arrived = true; app.classList.add('arrive'); }
      box.style.setProperty('--veil', 1 - soft(part(t, T.land + 0.05, 0.75)));
      h1.style.opacity = clamp(part(t, T.end - 0.3, 0.12));
      if (t < T.end) requestAnimationFrame(frame); else done();
    };
    requestAnimationFrame(frame);
  });
  removeEventListener('resize', measure); removeEventListener('keydown', skip); box.remove();
  setTimeout(() => { h1.style.opacity = ''; stop(); }, 700); // let the camel and the button finish coming in
}
