import { say, sayLetter, canHear, fx, hush } from './audio.js';
import { camel } from './camel.js';
import { store } from './store.js';
import { PRAISE, wordLine, SAY } from './content.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export function el(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
export const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pick = (a) => a[Math.floor(Math.random() * a.length)];
export const others = (list, w, n) => shuffle(list.filter((x) => x.id !== w.id)).slice(0, n);

export class Gone extends Error {}
// A Stage belongs to one screen. When the child leaves, every pending step stops.
export class Stage {
  constructor(root) { this.root = root; this.alive = true; this.misses = 0; this.turn = 0; this.cleanups = []; }
  end() { this.alive = false; hush(); clearTimeout(this.idleT); this.cleanups.forEach((f) => f()); }
  check() { if (!this.alive) throw new Gone(); }
  async sleep(ms) { await new Promise((r) => setTimeout(r, window.__fast ? Math.min(ms, 15) : ms)); this.check(); }
  // caption: show the words while they are spoken
  async say(text, mark) { this.check(); this.caption(text, mark); await this.speak(() => say(text)); }
  // A listening question: what the child has to find is heard, not written, or the text gives it away.
  // Without sound the text stays, because nobody could answer otherwise.
  async question(text, mark, shown = text.replace(new RegExp(mark, 'i'), '…').replace('…!', '…')) { this.check(); if (canHear(text)) this.caption(shown); else this.caption(text, mark); await this.speak(() => say(text)); }
  async which(w) { this.check(); this.caption(canHear(wordLine(w)) ? '?' : wordLine(w)); await this.name(w); }
  // If the child answers while Nirig is still asking, the rest of the question is dropped.
  async speak(fn) { const t = this.turn; this.talk(true); await fn(); if (t === this.turn) this.talk(false); this.check(); if (t !== this.turn) throw new Gone(); }
  async speakLine(text) { this.check(); await this.speak(() => say(text)); }
  async letter(l) { this.check(); await this.speak(() => sayLetter(l.letter)); }
  async name(w) { this.check(); if (w.isLetter) return this.letter(w); await this.speak(() => say(wordLine(w))); }
  caption(text, mark) {
    const c = $('.caption', this.root); if (!c) return;
    c.textContent = '';
    const i = mark ? text.toLowerCase().indexOf(mark.toLowerCase()) : -1;
    if (i >= 0) { const b = document.createElement('b'); b.textContent = text.slice(i, i + mark.length); c.append(text.slice(0, i), b, text.slice(i + mark.length)); } else c.textContent = text;
  }
  talk(on) { $('.guide .camel', this.root)?.classList.toggle('talk', on); }
  // The instruction that repeats when Nirig is tapped, or when nothing happens for a while.
  ask(fn) { this.repeat = () => { this.turn++; return fn(); }; this.arm(); return this.repeat(); }
  // Answered: stop repeating and drop whatever was still being asked.
  settle() { this.turn++; this.repeat = null; this.talk(false); clearTimeout(this.idleT); hush(); }
  arm() { clearTimeout(this.idleT); if (window.__fast) return; this.idleT = setTimeout(() => { if (this.alive && this.repeat) { this.glow?.(); this.repeat().catch(() => {}); this.arm(); } }, 14000); }
  async praise(text) { fx.good(); this.cheer(); await this.say(text || pick(PRAISE)); }
  cheer() { const c = $('.guide .camel', this.root); if (c) { c.classList.remove('happy'); void c.getBoundingClientRect(); c.classList.add('happy'); setTimeout(() => c.classList.remove('happy'), 1100); } }
  progress(v) { const [from, to] = this.range || [0, 1]; v = from + (to - from) * v; const b = $('.bar i', this.root); if (b) b.style.width = `${Math.round(v * 100)}%`; }
  // Wait until the child finds the right thing. A wrong tap is never punished:
  // the thing says its own name, then the question comes again.
  find(items, target, { onWrong, askAgain, wrongSay } = {}) {
    return new Promise((resolve, reject) => {
      let miss = 0, busy = false; const show = (wait) => handOver(this, items.map((x) => x.node), wait);
      let noHand = show(this.shown ? 6000 : 300); this.shown = true; const right = items.find((x) => x.w.id === target.w.id || x === target);
      const glow = () => right.node.classList.add('glow'); this.glow = glow;
      const off = () => { noHand(); items.forEach((x) => { x.node.onclick = null; x.node.classList.remove('glow'); }); this.settle(); };
      this.cleanups.push(() => reject(new Gone()));
      items.forEach((x) => {
        x.node.onclick = async () => {
          if (!this.alive) return; this.arm(); noHand();
          if (x === right) { store.saw(target.w.id, miss === 0); off(); this.mark(x.node, true); fx.pop(); resolve({ miss, item: x }); return; }
          noHand = show(6000); if (busy) return; busy = true; miss++; this.misses++; this.mark(x.node, false);
          try {
            await onWrong?.(x); if (wrongSay) await wrongSay(x); else await this.name(x.w);
            if (miss >= 2) glow();
            busy = false; await this.sleep(150); await askAgain?.();
          } catch (e) { if (!(e instanceof Gone)) throw e; } finally { busy = false; }
        };
      });
    });
  }
  // Green with a tick, or red with a cross and a buzz. It shows on whatever was chosen: a card, a word, an animal.
  mark(node, ok) {
    $('.mark', this.root)?.remove();
    const r = node.getBoundingClientRect(), b = el(`<div class="mark ${ok ? 'yes' : 'no'}"><svg viewBox="0 0 100 100"><path d="${ok ? 'M27 52 L44 69 L74 34' : 'M33 33 L67 67 M67 33 L33 67'}"/></svg></div>`);
    b.style.left = `${Math.min(r.right - 14, innerWidth - 30)}px`; b.style.top = `${Math.max(r.top + 10, 30)}px`; this.root.append(b); setTimeout(() => b.remove(), ok ? 1300 : 1500);
    if (ok) { node.classList.remove('wrong'); node.classList.add('right'); clearTimeout(node.red); node.red = setTimeout(() => node.classList.remove('right'), 1700); return; }
    fx.buzz(); node.classList.remove('wobble'); void node.getBoundingClientRect(); node.classList.add('wobble', 'wrong');
    clearTimeout(node.red); node.red = setTimeout(() => node.classList.remove('wrong'), 1500);
  }
  confetti(n = 26) {
    const box = el('<div class="confetti"></div>');
    for (let i = 0; i < n; i++) { const s = document.createElement('i'); s.style.cssText = `left:${Math.random() * 100}%;background:${pick(['#E9B872', '#2F6F77', '#BFDAD9', '#EFA0B4', '#8CC7D8'])};animation-delay:${Math.random() * 0.7}s;animation-duration:${2 + Math.random() * 1.4}s;transform:rotate(${Math.random() * 360}deg)`; box.append(s); }
    this.root.append(box); setTimeout(() => box.remove(), 4500);
  }
  // fly a node to another node's centre
  async fly(node, target, { scale = 0.4, ms = 520, hide = true } = {}) {
    const a = node.getBoundingClientRect(), b = target.getBoundingClientRect();
    const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2;
    const an = node.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: `translate(${dx * 0.5}px,${dy * 0.5 - 60}px) scale(${(1 + scale) / 2 + 0.1})`, offset: 0.5 }, { transform: `translate(${dx}px,${dy}px) scale(${scale})` }], { duration: window.__fast ? 10 : ms, easing: 'cubic-bezier(.4,.1,.3,1)', fill: 'forwards' });
    await an.finished; if (hide) node.style.visibility = 'hidden'; this.check();
  }
}
// The hand that shows what to do.
export const HAND = '<path d="M-6 4 C-14 -8 4 -18 11 -6 L30 26 C36 18 48 22 50 30 C58 25 68 30 70 38 C80 36 88 44 90 54 L96 82 C98 98 84 112 66 112 L52 112 C42 112 34 106 28 98 L4 70 C-4 58 10 48 20 56 L26 62Z" fill="#fff" stroke="#1F3F4A" stroke-width="5" stroke-linejoin="round"/>';
const newHand = () => el(`<div class="hand"><svg viewBox="-16 -20 124 142">${HAND}</svg></div>`);
const aim = (h, node) => { const r = node.getBoundingClientRect(), next = node.classList.contains('next'); h.style.left = `${Math.max(0, Math.min(r.left + r.width * (next ? 0.7 : 0.5), innerWidth - 78))}px`; h.style.top = `${Math.max(0, Math.min(r.top + r.height * (next ? 0.3 : 0.55), innerHeight - 90))}px`; };
// Shows a hand after `wait` and keeps calling step() until off() is called. off() may be called more than once.
function hand(st, wait, every, step) {
  let h = null, loop = 0;
  const t = setTimeout(() => { if (!st.alive) return; h = newHand(); if (step(h) === false) { off(); return; } st.root.append(h); loop = setInterval(() => { if (step(h) === false) off(); }, every); }, window.__fast ? 1 : wait);
  function off() { clearTimeout(t); clearInterval(loop); h?.remove(); }
  st.cleanups.push(off); return off;
}
// One thing to tap. The hand follows it, because figures walk and bounce.
export function handOn(st, node, wait = 150) {
  const off = hand(st, wait, 120, (h) => { if (!node.isConnected) return false; aim(h, node); return true; });
  node.addEventListener('pointerdown', off, { once: true }); return off;
}
// A choice: the hand visits every option in turn, so it shows what to do and never which one is right.
export function handOver(st, nodes, wait = 300) {
  let i = 0;
  return hand(st, wait, 1100, (h) => { const left = nodes.filter((n) => n.isConnected); if (!left.length) return false; h.classList.add('over'); aim(h, left[i++ % left.length]); return true; });
}
// The test: carry a word up to the gap. Every word is carried in turn, for the same reason.
export function handCarry(st, nodes, target, wait = 300) {
  let i = 0;
  return hand(st, wait, 2400, (h) => {
    const left = nodes.filter((n) => n.isConnected && !n.classList.contains('gone')); if (!left.length || !target.isConnected) return false;
    const a = left[i++ % left.length].getBoundingClientRect(), b = target.getBoundingClientRect(); h.classList.add('carry');
    h.style.left = `${a.left + a.width / 2}px`; h.style.top = `${a.top + a.height * 0.5}px`; h.style.setProperty('--tx', `${b.left + b.width / 2 - a.left - a.width / 2}px`); h.style.setProperty('--ty', `${b.top + b.height * 0.4 - a.top - a.height * 0.5}px`); return true;
  });
}
export const stars = (m) => (m <= 2 ? 3 : m <= 6 ? 2 : 1);

// Drag with a finger or mouse. A simple tap still counts as a click.
export function draggable(node, { onDrop, zone }) {
  node.style.touchAction = 'none';
  node.addEventListener('pointerdown', (e) => {
    const x0 = e.clientX, y0 = e.clientY; let moved = false; node.setPointerCapture(e.pointerId);
    const move = (ev) => { const dx = ev.clientX - x0, dy = ev.clientY - y0; if (!moved && Math.hypot(dx, dy) < 10) return; moved = true; node.classList.add('dragging'); node.style.translate = `${dx}px ${dy}px`; };
    const up = (ev) => {
      node.removeEventListener('pointermove', move); node.removeEventListener('pointerup', up); node.removeEventListener('pointercancel', up);
      node.classList.remove('dragging'); node.style.translate = '';
      if (!moved) return;
      const stop = (c) => { c.stopImmediatePropagation(); c.preventDefault(); }; node.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => node.removeEventListener('click', stop, { capture: true }), 60);
      const hit = zone().find((z) => { const r = z.getBoundingClientRect(); return ev.clientX > r.left - 25 && ev.clientX < r.right + 25 && ev.clientY > r.top - 25 && ev.clientY < r.bottom + 25; });
      if (hit) onDrop(hit);
    };
    node.addEventListener('pointermove', move); node.addEventListener('pointerup', up); node.addEventListener('pointercancel', up);
  });
}
export const guide = () => `<button class="guide" aria-label="Ku celi">${camel()}<span class="bubble"><span class="caption"></span><i class="ear"></i></span></button>`;
export { SAY, wordLine };
