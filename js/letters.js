// Letters: one clear path. Learn a letter, trace it, then find it among letters already taught.
// There is no test here: the test comes after all the letter lessons.
import { el, shuffle, others, handOn, HAND, $, $$, Gone } from './lib.js';
import { pic, icon } from './art.js';
import { fx } from './audio.js';
import { STROKES } from './strokes.js';
import { LETTERS, SAY, wordLine } from './content.js';

const go = (p) => p.catch((e) => { if (!(e instanceof Gone)) console.error(e); });
const spelled = (w) => `<em><b>${w.low}</b>${w.word.so.slice(w.up.length)}</em>`;

export async function letters(st, u, l, box) {
  const ws = l.words, total = ws.length * 3; let done = 0;
  const step = (i) => {
    st.progress(done++ / total);
    $$('.chip', box).forEach((c, k) => { c.className = `chip ${k < i ? 'done' : k === i ? 'now' : ''}`; });
  };
  box.innerHTML = `<div class="chips">${ws.map((w) => `<span class="chip">${w.up}</span>`).join('')}</div><div class="area"></div>`;
  const area = $('.area', box);
  for (const [i, w] of ws.entries()) {
    step(i); await learn(st, w, area);
    step(i); await traceLetter(st, w, area);
    step(i); await practice(st, w, area);
  }
  st.progress(1); $$('.chip', box).forEach((c) => { c.className = 'chip done'; });
  area.innerHTML = `<div class="parade">${ws.map((w, i) => `<div style="animation-delay:${i * 0.12}s"><b>${w.up}</b>${pic(w.word.id)}</div>`).join('')}</div>`;
  st.confetti(); fx.win(); st.cheer(); await st.say(l.end); await st.sleep(1600);
}

// 1. Learn: one big letter, its sound, and one word that starts with it
async function learn(st, w, area) {
  area.innerHTML = `<div class="learn"><button class="bigletter"><b>${w.up}</b><b class="low">${w.low}</b><span class="ear2">${icon('sound')}</span></button><button class="bigword">${pic(w.word.id)}${spelled(w)}</button></div><button class="next" aria-label="Sii wad">${icon('play')}</button>`;
  const L = $('.bigletter', area), W = $('.bigword', area), next = $('.next', area);
  const show = async () => {
    st.caption(`Kani waa ${w.up}`, w.up); L.classList.add('hop'); await st.letter(w); L.classList.remove('hop'); await st.sleep(500);
    W.classList.add('in', 'hop'); await st.say(wordLine(w.word), w.up); W.classList.remove('hop'); next.classList.add('in');
  };
  L.onclick = W.onclick = () => { fx.tap(); st.arm(); go(st.repeat()); };
  go(st.ask(show));
  await new Promise((res, rej) => { st.cleanups.push(() => rej(new Gone())); next.onclick = () => { fx.pop(); st.settle(); res(); }; });
}

// 2. Trace: a hand shows the way until the child starts
async function traceLetter(st, w, area) {
  const chars = [...w.up], two = chars.length > 1, W = two ? 210 : 120, ns = 'http://www.w3.org/2000/svg';
  area.innerHTML = `<div class="sand ${two ? 'wide' : ''}"><svg viewBox="-10 -10 ${W} 120"><g class="grooves"></g><g class="ink"></g><g class="dots"></g><circle class="lead" r="6.500"/><g class="demo">${HAND}</g></svg><div class="reveal">${pic(w.word.id)}${spelled(w)}</div></div>`;
  const svg = $('svg', area), demo = $('.demo', svg), lead = $('.lead', svg);
  const paths = chars.flatMap((c, i) => STROKES[c].map((d) => ({ d, dx: i * 100 * (two ? 0.96 : 1) })));
  const mk = (g, d, dx) => { const p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); p.setAttribute('transform', `translate(${dx})`); $(g, svg).append(p); return p; };
  paths.forEach((p) => mk('.grooves', p.d, p.dx));
  go(st.ask(async () => { await st.say(SAY.trace); await st.letter(w); }));
  let touched = false;
  for (const [n, p] of paths.entries()) {
    const ink = mk('.ink', p.d, p.dx), len = ink.getTotalLength(); ink.style.strokeDasharray = `0 ${len + 5}`;
    let at = 0; const pt = (k) => { const q = ink.getPointAtLength(k); return [q.x + p.dx, q.y]; };
    const place = () => { const [x, y] = pt(at); lead.setAttribute('cx', x); lead.setAttribute('cy', y); };
    const dots = $('.dots', svg); dots.innerHTML = '';
    for (let k = 14; k < len; k += 13) { const [x, y] = pt(k); dots.innerHTML += `<circle cx="${x}" cy="${y}" r="1.700"/>`; }
    place();
    let raf = 0; const t0 = performance.now();
    const guideHand = (t) => { const k = (((t - t0) / 1900) % 1.25) * len, [x, y] = pt(Math.min(len, k)); demo.setAttribute('transform', `translate(${x} ${y}) scale(.3)`); raf = requestAnimationFrame(guideHand); };
    if (!touched || n === 0) { demo.style.display = ''; raf = requestAnimationFrame(guideHand); }
    st.cleanups.push(() => cancelAnimationFrame(raf));
    await new Promise((res, rej) => {
      st.cleanups.push(() => rej(new Gone())); let down = false;
      const pos = (e) => { const m = svg.getScreenCTM().inverse(); return [e.clientX * m.a + m.e, e.clientY * m.d + m.f]; };
      const move = (e) => {
        if (!down) return; st.arm(); const [x, y] = pos(e); let best = at;
        for (let k = at; k <= Math.min(len, at + 24); k += 1.5) { const [a, b] = pt(k); if (Math.hypot(a - x, b - y) < 13) best = k; }
        if (best > at) { at = best; touched = true; cancelAnimationFrame(raf); demo.style.display = 'none'; ink.style.strokeDasharray = `${at} ${len + 5}`; place(); if (Math.random() < 0.25) fx.splash(); }
        if (at > len - 5) { svg.onpointerdown = svg.onpointermove = null; ink.style.strokeDasharray = 'none'; fx.pop(); res(); }
      };
      svg.onpointerdown = (e) => { down = true; svg.setPointerCapture?.(e.pointerId); move(e); }; svg.onpointermove = move; svg.onpointerup = svg.onpointercancel = () => { down = false; };
    });
  }
  st.settle(); lead.remove(); demo.remove(); $('.dots', svg).innerHTML = ''; await st.sleep(350);
  $('.sand', area).classList.add('done'); st.cheer(); fx.good(); st.caption(`${w.up}, ${w.word.so}`, w.up); await st.letter(w); await st.sleep(700);
}

// 3. Practice: find the letter just learned, first among 2, then among 3
async function practice(st, w, area) {
  const taught = LETTERS.slice(0, LETTERS.indexOf(w));
  if (!taught.length) return;
  const near = taught.slice(-6);
  for (const size of taught.length > 1 ? [2, 3] : [2]) {
    area.innerHTML = `<div class="wanted"><span>Raadi</span><b>${w.up}</b></div><div class="row finds"></div>`;
    const items = shuffle([w, ...others(near, w, size - 1)]).map((x) => ({ w: x, node: el(`<button class="card"><b class="glyph">${x.up}</b></button>`) }));
    $('.finds', area).append(...items.map((x) => x.node));
    const ask = async () => { st.caption(`Raadi ${w.up}!`, `${w.up}!`); await st.speakLine(SAY.find); await st.letter(w); };
    go(st.ask(ask)); if (taught.length === 1) handOn(st, items.find((x) => x.w === w).node, 3500);
    const { item } = await st.find(items, { w }, { askAgain: ask });
    items.forEach((x) => { if (x !== item) x.node.classList.add('fade'); }); item.node.classList.add('found'); fx.good(); st.cheer(); await st.letter(w); await st.sleep(500);
  }
}
