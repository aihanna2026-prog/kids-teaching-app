// Letters, taught like a teacher at a blackboard: "Kani waa B", one letter at a time and without hurry.
// Then the whole board is read once more, and only after that come the questions.
// The big test comes after all the letter lessons.
import { el, shuffle, others, handOn, $, $$, Gone } from './lib.js';
import { pic, icon } from './art.js';
import { fx, prepare, canHearLetter } from './audio.js';
import { LETTERS, SAY, wordLine } from './content.js';

const go = (p) => p.catch((e) => { if (!(e instanceof Gone)) console.error(e); });
const spelled = (w) => `<em><b>${w.low}</b>${w.word.so.slice(w.up.length)}</em>`;
const THIS = 'Kani waa'; // This is
const board = (inside, cls = '') => `<div class="board ${cls}">${inside}<i class="ledge"><u></u><u></u></i></div>`;
// "Again" is in the middle, because small children tap what is in front of them. The arrow is at the side.
const pads = `<div class="pads"><button class="again" aria-label="Ku celi" disabled>${icon('again')}</button><button class="next" aria-label="Sii wad" disabled>${icon('play')}</button></div>`;

export async function letters(st, u, l, box) {
  const ws = l.words, total = ws.length * 2 + 1; let done = 0;
  const chips = (i) => $$('.chip', box).forEach((c, k) => { c.className = `chip ${k < i ? 'done' : k === i ? 'now' : ''}`; });
  const step = () => st.progress(++done / total);
  box.innerHTML = `<div class="chips">${ws.map((w) => `<span class="chip">${w.up}</span>`).join('')}</div><div class="area"></div>`;
  const area = $('.area', box);
  prepare(LETTERS.slice(0, LETTERS.indexOf(ws.at(-1)) + 1).map((x) => x.letter), [THIS, ...ws.map((w) => wordLine(w.word)), SAY.find, l.end]);
  st.quiet = true; // the board is read once. After that it repeats only when the child asks.
  for (const [i, w] of ws.entries()) { chips(i); await introduce(st, w, area); step(); }
  chips(ws.length); await readBoard(st, ws, area); step();
  st.quiet = false;
  for (const w of shuffle(ws)) { await question(st, w, ws, area); step(); }
  area.innerHTML = `<div class="parade">${ws.map((w, i) => `<div style="animation-delay:${i * 0.12}s"><b>${w.up}</b>${pic(w.word.id)}</div>`).join('')}</div>`;
  st.confetti(); fx.win(); st.cheer(); await st.say(l.end); await st.sleep(1600);
}

// Both buttons open once the teaching has been heard. While it plays again, more taps on "again" do nothing.
function buttons(st, area) {
  const again = $('.again', area), next = $('.next', area); let hand = null;
  const replay = async () => { if (again.classList.contains('on')) return; again.classList.add('on'); hand?.(); try { await st.repeat(); } finally { again.classList.remove('on'); } };
  again.onclick = () => { fx.tap(); go(replay()); };
  return { next, noHand: () => hand?.(), ready: () => { again.disabled = next.disabled = false; again.classList.add('in'); next.classList.add('in'); hand?.(); hand = handOn(st, next); } };
}

// Waits for the arrow. It can be pressed once the teaching has been heard to the end.
const onward = (st, next, noHand) => new Promise((res, rej) => { st.cleanups.push(() => rej(new Gone())); next.onclick = () => { noHand(); fx.pop(); st.settle(); res(); }; });

// 1. One letter on the board: "Kani waa B", the sound once more, then a word that starts with it
async function introduce(st, w, area) {
  area.innerHTML = board(`<button class="chalk"><b>${w.up}</b><b class="low">${w.low}</b></button><button class="chalkword">${pic(w.word.id)}${spelled(w)}</button>`) + pads;
  const L = $('.chalk', area), W = $('.chalkword', area);
  const loud = async (n, f) => { n.classList.add('loud'); try { await f(); } finally { n.classList.remove('loud'); } };
  const show = async () => {
    const t = st.turn, still = async (ms) => { await st.sleep(ms); if (t !== st.turn) throw new Gone(); };
    st.caption(`${THIS} ${w.up}`, w.up); await still(500);
    await st.speakLine(THIS); await loud(L, () => st.letter(w)); await still(1000);
    await loud(L, () => st.letter(w)); await still(800);
    W.classList.add('in'); await still(400); await loud(W, () => st.say(wordLine(w.word), w.up)); await still(300);
    ready();
  };
  const { next, noHand, ready } = buttons(st, area);
  L.onclick = W.onclick = () => { fx.tap(); st.arm(); go(st.repeat()); };
  go(st.ask(show)); await onward(st, next, noHand);
}

// 2. All the letters of the lesson together. Each one is read out, and the child can tap any of them to hear it again.
async function readBoard(st, ws, area) {
  area.innerHTML = board(ws.map((w) => `<button class="chalk small"><b>${w.up}</b><b class="low">${w.low}</b></button>`).join(''), 'all') + pads;
  const nodes = $$('.chalk', area), { next, noHand, ready } = buttons(st, area);
  const read = async (i) => {
    nodes.forEach((n, k) => n.classList.toggle('loud', k === i)); st.caption(`${THIS} ${ws[i].up}`, ws[i].up);
    try { await st.speakLine(THIS); await st.letter(ws[i]); } finally { nodes[i].classList.remove('loud'); }
  };
  const show = async () => {
    const t = st.turn; await st.sleep(500);
    for (let i = 0; i < ws.length; i++) { if (t !== st.turn) throw new Gone(); await read(i); await st.sleep(500); }
    ready();
  };
  // tapping a letter stops the reading, so the buttons must open here too
  nodes.forEach((n, i) => { n.onclick = () => { fx.tap(); st.arm(); st.turn++; go(read(i).then(ready)); }; });
  go(st.ask(show)); await onward(st, next, noHand);
}

// 3. Questions at the end: hear a letter and find it among three
async function question(st, w, pool, area) {
  const listen = canHearLetter(w.letter); // the letter is heard, not shown, until it is found
  area.innerHTML = `<div class="wanted"><span>Raadi</span>${listen ? `<button class="again" aria-label="Ku celi">${icon('sound')}</button>` : `<b>${w.up}</b>`}</div><div class="row finds"></div>`;
  const items = shuffle([w, ...others(pool, w, 2)]).map((x) => ({ w: x, node: el(`<button class="card"><b class="glyph">${x.up}</b></button>`) }));
  $('.finds', area).append(...items.map((x) => x.node));
  const again = $('.again', area), hear = async () => { again?.classList.add('on'); try { await st.letter(w); } finally { again?.classList.remove('on'); } };
  const ask = async () => { if (listen) st.caption('Raadi …'); else st.caption(`Raadi ${w.up}!`, `${w.up}!`); await st.speakLine(SAY.find); await hear(); };
  if (again) again.onclick = () => { st.arm(); st.turn++; go(hear()); };
  go(st.ask(ask));
  const { item } = await st.find(items, { w }, { askAgain: ask });
  items.forEach((x) => { if (x !== item) x.node.classList.add('fade'); }); item.node.classList.add('found'); again?.replaceWith(el(`<b>${w.up}</b>`)); st.caption(w.up, w.up); fx.good(); st.cheer(); await st.letter(w); await st.sleep(500);
}
