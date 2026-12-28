// The sentence test: look at the picture, hear the words, put the right one in the gap.
import { el, shuffle, others, $, draggable, HAND, Gone } from './lib.js';
import { pic, icon } from './art.js';
import { LETTERS, SAY, UNITS, sentence, wordLine } from './content.js';
import { fx, canHear } from './audio.js';
import { store } from './store.js';

const unitOf = (w) => UNITS.find((u) => u.words.includes(w));

// pool: only these words may be wrong answers, for the short test after a story
export async function test(st, words, box, pool5) {
  box.innerHTML = '<div class="q"></div>'; const q = $('.q', box); let first = true, missed = 0;
  for (let n = 0; n < words.length; n++) {
    const w = words[n], u = unitOf(w), isL = !!w.isLetter; let wrong = 0;
    const pool = pool5 || (isL ? LETTERS.filter((x) => x.word.so[0] !== w.word.so[0]) : u.words.filter((x) => (w.color ? x.color : !x.color)));
    const opts = shuffle([w, ...others(pool, w, 2)]);
    const gap = '<span class="gap"></span>';
    const sent = isL ? `<span class="sent spell">${gap}<span>${w.word.so.slice(w.up.length)}</span></span>` : `<span class="sent"><span>${u.frame(w)}</span> ${gap}</span>`;
    q.innerHTML = `<div class="qpic">${pic(isL ? w.word.id : w.id)}</div>${sent}<div class="tiles"></div><button class="hint" aria-label="Tilmaan"><svg viewBox="0 0 100 100"><path d="M50 8 a30 30 0 0 1 17 55 q-4 4 -4 11 h-26 q0 -7 -4 -11 a30 30 0 0 1 17 -55z" fill="#F2C35B"/><rect x="38" y="78" width="24" height="7" rx="3.500" fill="#8CA3A8"/><rect x="42" y="88" width="16" height="6" rx="3" fill="#8CA3A8"/></svg><b>${store.s.hints}</b></button>`;
    const slot = $('.gap', q), tiles = $('.tiles', q), hint = $('.hint', q);
    const items = opts.map((x) => ({ w: x, node: el(`<button class="tile ${isL ? 'lt' : ''}"><span class="ic">${icon('sound')}</span><span>${isL ? (w.word.so.slice(0, w.up.length) === w.word.so.slice(0, w.up.length).toLowerCase() ? x.low : x.up) : x.so}</span></button>`) }));
    tiles.append(...items.map((x) => x.node));
    const sent0 = $('.sent', q);
    // the word if it has sound, or else the sound of the missing letter
    const hear = () => (canHear(wordLine(w.word)) ? st.name(w.word) : st.letter(w));
    if (isL) { const b = el(`<button class="again" aria-label="Ku celi">${icon('sound')}</button>`); const row = el('<div class="asked"></div>'); $('.sent', q).replaceWith(row); row.append(b, sent0); b.onclick = () => { if (slot.classList.contains('filled')) return; st.arm(); st.turn++; hear().catch(() => {}); }; }
    const ask = async () => { if (first) { await st.say(SAY.test); first = false; } else st.caption('?'); await hear(); };
    // In the test the picture is the question, so only letters hear the word first.
    const quiet = async () => { await st.say(SAY.test); first = false; };
    st.ask(isL ? ask : (first ? quiet : async () => { st.caption('?'); })).catch(() => {});
    st.repeat = isL ? ask : quiet;
    hint.disabled = store.s.hints < 1;
    if (n === 0) { // show the move once: from the words up to the gap
      const a = tiles.getBoundingClientRect(), b = slot.getBoundingClientRect(), h = el(`<div class="hand carry"><svg viewBox="-16 -20 124 142">${HAND}</svg></div>`);
      h.style.cssText = `left:${a.left + a.width / 2}px;top:${a.top + 30}px;--tx:${b.left + b.width / 2 - a.left - a.width / 2}px;--ty:${b.top - a.top - 10}px`; st.root.append(h);
      const off = () => h.remove(); st.cleanups.push(off); q.addEventListener('pointerdown', off, { once: true });
    }
    await new Promise((res, rej) => {
      st.cleanups.push(() => rej(new Gone())); let sel = null, locked = false;
      st.glow = () => { if (sel) slot.classList.add('ready'); };
      const place = async (x) => {
        if (locked || !st.alive) return; locked = true; st.turn++; st.arm();
        try {
          if (x.w.id === w.id) { store.saw(w.id, wrong === 0); st.settle(); await st.fly(x.node, slot, { scale: .9, ms: 380 }); slot.textContent = $('span:last-child', x.node).textContent; slot.classList.add('filled'); items.forEach((y) => { if (y !== x) y.node.classList.add('fade'); }); fx.good(); st.cheer(); if (isL) { await st.letter(w); await st.say(wordLine(w.word), w.word.so); } else await st.say(sentence(u, w), w.so); await st.sleep(300); res(); } else { wrong++; st.misses++; fx.soft(); x.node.classList.add('wobble'); await st.sleep(420); x.node.classList.remove('wobble', 'sel'); slot.classList.remove('ready'); sel = null; await st.say(SAY.retry); if (wrong > 1) items.find((y) => y.w.id === w.id).node.classList.add('glow'); locked = false; }
        } catch (e) {
          if (!(e instanceof Gone)) throw e;
          // tapping Nirig cuts "try again" short: the child must still be able to answer
          if (st.alive && x.w.id !== w.id) { x.node.classList.remove('wobble', 'sel'); slot.classList.remove('ready'); sel = null; locked = false; }
        }
      };
      items.forEach((x) => {
        x.node.onclick = () => { if (locked) return; st.arm(); if (sel === x) { place(x); return; } st.turn++; sel = x; items.forEach((y) => y.node.classList.toggle('sel', y === x)); slot.classList.add('ready'); fx.tap(); (isL ? st.letter(x.w) : st.name(x.w)).catch(() => {}); };
        draggable(x.node, { zone: () => [slot, $('.sent', q)], onDrop: () => place(x) });
      });
      slot.onclick = () => { if (sel) place(sel); };
      hint.onclick = () => { const bad = items.filter((x) => x.w.id !== w.id && !x.node.classList.contains('gone')); if (locked || bad.length < 2 || !store.useHint()) return; const b = bad[Math.floor(Math.random() * bad.length)]; b.node.classList.add('gone'); b.node.onclick = null; if (sel === b) sel = null; $('b', hint).textContent = store.s.hints; hint.disabled = true; fx.pop(); st.cheer(); st.turn++; st.say(SAY.hint).catch(() => {}); };
    });
    if (wrong) missed++; st.progress((n + 1) / words.length);
  }
  return missed;
}
// Two or three words from every lesson, so the test covers the whole unit.
export function testWords(u) { const per = Math.ceil(10 / u.lessons.length); return shuffle(u.lessons.flatMap((l) => shuffle(l.words).slice(0, per))).slice(0, 10); }
// A few older words, the ones the child missed most come first.
export function mixWords() { const m = store.s.miss; return shuffle(store.knownWords()).sort((a, b) => (m[b.id] || 0) - (m[a.id] || 0)).slice(0, 12).sort(() => Math.random() - 0.5).slice(0, 6); }
