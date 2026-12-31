// The sentence test: look at the picture, hear the words, put the right one in the gap.
import { el, shuffle, others, $, handOver, Gone } from './lib.js';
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
    // Soomi says what to do once, at the start. After that he only begins the sentence, "Tani waa", and the child ends it.
    // The choices are read out once, because many children can't read them yet.
    let read = false;
    const begin = async () => {
      if (first) { await st.say(SAY.test); first = false; await st.sleep(250); } st.caption(`${u.frame(w)} …`); await st.speakLine(u.frame(w));
      if (read) return; read = true; const t = st.turn;
      for (const x of items) { if (!canHear(wordLine(x.w))) break; await st.sleep(250); if (t !== st.turn) return; x.node.classList.add('saying'); try { await st.speakLine(wordLine(x.w)); } finally { x.node.classList.remove('saying'); } }
    };
    st.ask(isL ? ask : begin).catch(() => {});
    hint.disabled = store.s.hints < 1;
    // the hand visits the answers at once on the first question, and later only when nothing happens
    const over = (wait) => handOver(st, items.filter((x) => !x.node.classList.contains('gone')).map((x) => x.node), wait);
    let noHand = over(n ? 6000 : 300);
    // One tap is the answer. The app puts the word in the gap and reads the whole sentence.
    await new Promise((res, rej) => {
      st.cleanups.push(() => rej(new Gone())); let locked = false;
      const answer = async (x) => {
        if (locked || !st.alive) return; locked = true; noHand(); st.turn++; st.arm();
        try {
          if (x.w.id === w.id) { store.saw(w.id, wrong === 0); st.settle(); st.mark(x.node, true); await st.sleep(350); await st.fly(x.node, slot, { scale: .9, ms: 380 }); slot.textContent = $('span:last-child', x.node).textContent; slot.classList.add('filled'); items.forEach((y) => { if (y !== x) y.node.classList.add('fade'); }); fx.good(); st.cheer(); if (isL) { await st.letter(w); await st.say(wordLine(w.word), w.word.so); } else await st.say(sentence(u, w), w.so); await st.sleep(300); res(); } else { wrong++; st.misses++; st.mark(x.node, false); await st.sleep(900); x.node.classList.remove('wobble', 'wrong'); noHand(); noHand = over(6000); locked = false; if (wrong > 1) items.find((y) => y.w.id === w.id).node.classList.add('glow'); await st.say(SAY.retry); }
        } catch (e) {
          if (!(e instanceof Gone)) throw e;
          // tapping Soomi cuts "try again" short: the child must still be able to answer
          if (st.alive && x.w.id !== w.id) { x.node.classList.remove('wobble', 'wrong'); locked = false; }
        }
      };
      items.forEach((x) => {
        x.node.onclick = (e) => {
          if (locked) return;
          // the small speaker only says the word, for children who can't read it
          if (e.target.closest?.('.ic')) { st.arm(); noHand(); st.turn++; fx.tap(); (isL ? st.letter(x.w) : st.name(x.w)).catch(() => {}); return; }
          answer(x);
        };
      });
      hint.onclick = () => { const bad = items.filter((x) => x.w.id !== w.id && !x.node.classList.contains('gone')); if (locked || bad.length < 2 || !store.useHint()) return; const b = bad[Math.floor(Math.random() * bad.length)]; b.node.classList.add('gone'); b.node.onclick = null; noHand(); $('b', hint).textContent = store.s.hints; hint.disabled = true; fx.pop(); st.cheer(); st.turn++; };
    });
    if (wrong) missed++; st.progress((n + 1) / words.length);
  }
  return missed;
}
// Two or three words from every lesson, so the test covers the whole unit.
export function testWords(u) { const per = Math.ceil(10 / u.lessons.length); return shuffle(u.lessons.flatMap((l) => shuffle(l.words).slice(0, per))).slice(0, 10); }
// A few older words, the ones the child missed most come first.
export function mixWords() { const m = store.s.miss; return shuffle(store.knownWords()).sort((a, b) => (m[b.id] || 0) - (m[a.id] || 0)).slice(0, 12).sort(() => Math.random() - 0.5).slice(0, 6); }
