// The opening, about a second and a half. A ring opens around Soomi, the first page grows out of it,
// and the ring floats up and becomes the middle o of the word. The other letters come out of that o.
// It only moves the real things of the first page to where they already belong, so nothing is swapped at the end.
import { el, $ } from './lib.js';

const OUT = 'cubic-bezier(.22,.8,.3,1)', SOFT = 'cubic-bezier(.45,.05,.25,1)', POP = 'cubic-bezier(.3,1.4,.5,1)';
const OPEN = 480, FLY = 620, LAND = OPEN + FLY; // when the ring lets go, how long it flies, and when it lands

export async function intro(app) {
  if (window.__fast || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const h1 = $('.hello h1', app), name = h1?.textContent; if (!h1) return;
  app.classList.add('opening');
  try { await Promise.race([document.fonts.load('700 60px Quicksand', name), new Promise((r) => setTimeout(r, 1000))]); } catch { /* the system font will do */ }
  if (!h1.isConnected) return app.classList.remove('opening');

  h1.setAttribute('aria-label', name); h1.innerHTML = [...name].map((c) => `<span>${c}</span>`).join('');
  const letters = [...h1.children], cam = $('.hero', app), sky = $('.scene', app), rest = [...app.querySelectorAll('.go,.kids,.info')], all = [];
  const move = (n, frames, delay, duration, easing = OUT, fill = 'both') => { const a = n.animate(frames, { delay, duration, easing, fill }); all.push(a); return a; };

  // the big ring around the camel, and the o it turns into, in the measures of the letter o of Quicksand Bold
  const at = (n) => { const r = n.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; };
  const c = at(cam), o = at(letters[2]), e = parseFloat(getComputedStyle(h1).fontSize);
  const d = Math.min(c.w * 1.22, innerWidth * 0.86, innerHeight * 0.8), k = (0.538 * e) / d, rx = d / 2 - d * 0.03;
  const far = Math.hypot(innerWidth, innerHeight), hole = (r) => `circle(${r}px at ${c.x}px ${c.y}px)`;
  const back = el('<div class="sunny"></div>');
  const ring = el(`<svg class="ring" viewBox="${-d / 2} ${-d / 2} ${d} ${d}" style="width:${d}px;height:${d}px;left:${c.x - d / 2}px;top:${c.y - d / 2}px"><ellipse rx="${rx}" ry="${rx}" fill="none" stroke="#FFF8EC" stroke-width="${d * 0.06}"/></svg>`);
  sky.before(back); $('.hello', app).before(ring); app.classList.remove('opening');

  // the ring and the camel pop in together
  move(ring, [{ transform: 'scale(0)' }, { transform: 'none' }], 0, 420, POP);
  move(sky, [{ clipPath: hole(0) }, { clipPath: hole(rx) }], 0, 420, POP);
  move(cam, [{ opacity: 0, transform: 'translateY(12%) scale(.5)' }, { opacity: 1, offset: 0.4 }, { opacity: 1, transform: 'scale(.84)' }], 60, 400, POP);
  // the page grows out of the ring, and the ring flies up into the word
  move(sky, [{ clipPath: hole(rx) }, { clipPath: hole(far) }], OPEN, FLY, SOFT, 'forwards');
  move(cam, [{ transform: 'scale(.84)' }, { transform: 'none' }], OPEN, FLY, SOFT, 'forwards');
  move(ring, [{ transform: 'none' }, { transform: `translate(${o.x - c.x}px,${o.y + 0.0735 * e - c.y}px) scale(${k})` }], OPEN, FLY, SOFT, 'forwards');
  move(ring.firstElementChild, [{ stroke: '#FFF8EC', strokeWidth: `${d * 0.06}px`, rx: `${rx}px`, ry: `${rx}px` }, { stroke: '#2F6F77', offset: 0.45 }, { stroke: '#1F3F4A', strokeWidth: `${(0.114 * e) / k}px`, rx: `${(0.212 * e) / k}px`, ry: `${(0.222 * e) / k}px` }], OPEN, FLY, SOFT);
  // the letters come out of the o, to both sides
  letters.forEach((s, i) => (i === 2 ? move(s, [{ opacity: 0 }, { opacity: 1 }], LAND, 1)
    : move(s, [{ opacity: 0, transform: `translateX(${(2 - i) * 0.3}em) scale(.7)` }, { opacity: 1, transform: 'none' }], LAND - 130 + Math.abs(i - 2) * 50, 400)));
  move(ring, [{ opacity: 1 }, { opacity: 0 }], LAND + 20, 1);
  for (const n of rest) move(n, [{ opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1 }], LAND + 40, 400, POP);

  // a tap anywhere makes the rest go faster
  const hurry = () => all.forEach((a) => a.updatePlaybackRate(2.5));
  app.addEventListener('pointerdown', hurry);
  const end = () => { all.forEach((a) => a.cancel()); };
  addEventListener('resize', end);
  await Promise.allSettled(all.map((a) => a.finished));
  end(); removeEventListener('resize', end); app.removeEventListener('pointerdown', hurry); back.remove(); ring.remove();
  h1.textContent = name; h1.removeAttribute('aria-label');
}
