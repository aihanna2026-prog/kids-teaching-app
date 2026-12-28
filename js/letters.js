// Letters: one clear path. Learn a letter, then find it among letters already taught.
// There is no test here: the test comes after all the letter lessons.
import { el, shuffle, others, handOn, $, $$, Gone } from './lib.js';
import { pic, icon } from './art.js';
import { fx, prepare } from './audio.js';
import { LETTERS, SAY, wordLine } from './content.js';

const go = (p) => p.catch((e) => { if (!(e instanceof Gone)) console.error(e); });
const spelled = (w) => `<em><b>${w.low}</b>${w.word.so.slice(w.up.length)}</em>`;

export async function letters(st, u, l, box) {
  const ws = l.words, total = ws.length * 2; let done = 0;
  const step = (i) => {
    st.progress(done++ / total);
    $$('.chip', box).forEach((c, k) => { c.className = `chip ${k < i ? 'done' : k === i ? 'now' : ''}`; });
  };
  box.innerHTML = `<div class="chips">${ws.map((w) => `<span class="chip">${w.up}</span>`).join('')}</div><div class="area"></div>`;
  const area = $('.area', box);
  prepare(LETTERS.slice(0, LETTERS.indexOf(ws.at(-1)) + 1).map((x) => x.letter), [...ws.map((w) => wordLine(w.word)), SAY.find, l.end]);
  for (const [i, w] of ws.entries()) {
    step(i); await learn(st, w, area);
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

// 2. Practice: find the letter just learned, first among 2, then among 3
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
