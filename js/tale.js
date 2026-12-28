// Stories told in moving scenes. The child makes things happen; the short test comes after the story.
// openStage() is the theatre. tale() is the first story: Nirig looks for his mother.
import { el, handOn, $, $$, Gone } from './lib.js';
import { camel, mother } from './camel.js';
import { pic, icon } from './art.js';
import { landmark } from './scenes.js';
import { TALE as T, iAm, cap, wordById, wordLine } from './content.js';
import { fx } from './audio.js';

export const BUSH = '<svg viewBox="0 0 120 80"><path d="M6 78 C-4 50 18 38 28 44 C30 16 62 10 70 32 C88 16 114 34 106 54 C118 60 118 72 114 78Z" fill="#7FB98A"/><path d="M20 78 C16 62 32 54 42 62 C50 46 74 50 76 64 C90 58 100 68 98 78Z" fill="#69A777"/></svg>';
const FOOT = '<svg viewBox="0 0 60 40"><g fill="#A9793F"><ellipse cx="16" cy="13" rx="9" ry="7"/><ellipse cx="16" cy="25" rx="7" ry="5"/><ellipse cx="43" cy="21" rx="9" ry="7"/><ellipse cx="43" cy="33" rx="7" ry="5"/></g></svg>';
const COWTAIL = '<svg viewBox="0 0 40 80"><path d="M20 78 Q6 44 22 20" stroke="#E7E3DC" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M22 26 Q8 14 22 0 Q38 12 22 26Z" fill="#4A4744"/></svg>';
const EARS = '<svg viewBox="0 0 80 80"><path d="M22 80 Q0 30 14 4 Q34 24 36 80Z" fill="#A9A39B"/><path d="M58 80 Q80 30 66 4 Q46 24 44 80Z" fill="#A9A39B"/><path d="M24 74 Q10 34 16 16 Q28 36 31 74Z M56 74 Q70 34 64 16 Q52 36 49 74Z" fill="#E8B7A5"/></svg>';
const SCARF = '<svg viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M0 8 Q50 24 100 12 T200 8 V22 Q150 30 100 26 T0 24Z" fill="#2F6F77"/><path d="M0 15 Q50 28 100 19 T200 15" stroke="#E9B872" stroke-width="3" stroke-dasharray="8 7" fill="none"/></svg>';
const ROCK = '<svg viewBox="0 0 120 110"><path d="M10 100 C-4 60 18 14 60 10 C104 8 124 58 110 100 Q60 114 10 100Z" fill="#A99C8C"/><path d="M26 42 Q44 16 74 22 Q50 30 44 58 Q36 48 26 42Z" fill="#C4B9AA"/><path d="M78 60 l12 14 l-6 14 M34 78 l12 6" stroke="#8C8071" stroke-width="4" fill="none" stroke-linecap="round"/></svg>';
const MOUND = '<svg viewBox="0 0 200 100"><path d="M0 100 C20 40 60 4 100 4 C140 4 180 40 200 100Z" fill="#E9C08A"/><path d="M40 48 Q66 14 100 12 Q74 26 62 58 Q52 56 40 48Z" fill="#F3D5A8"/><path d="M118 100 Q126 62 158 52 Q182 70 200 100Z" fill="#D6A56B" opacity=".6"/></svg>';
const HILLS = (c1, c2) => `<svg viewBox="0 0 2000 300" preserveAspectRatio="none"><path d="M0 160 Q250 10 500 140 T1000 160 Q1250 10 1500 140 T2000 160 V300 H0Z" fill="${c1}"/><path d="M0 220 Q160 110 400 200 T1000 220 Q1160 110 1400 200 T2000 220 V300 H0Z" fill="${c2}"/></svg>`;

// x is measured from the middle of the screen and y from the ground, both in steps of about 1% of a phone's width.
// So the scene stays together in the middle on a wide computer screen.
export function openStage(st, box, time = 'day', place = '') {
  const app = st.root; app.classList.add('telling');
  box.innerHTML = `<div class="tale ${time} ${place}"><div class="sky"></div><div class="stars">${Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 37) % 100}%;top:${(i * 17) % 47}%;animation-delay:${(i % 5) * 0.5}s"></i>`).join('')}</div><div class="sunball"></div><div class="hills">${HILLS('#C6DDCB', '#A9CBAF')}</div><div class="ground"></div><div class="tufts"></div><div class="cast2"></div><div class="tell"><button class="ear" aria-label="Ku celi"></button><p></p></div></div>`;
  const world = $('.tale', box), cast = $('.cast2', box), tellBox = $('.tell', box), p = $('.tell p', box); let shift = 0, last = null;
  const at = (x) => `calc(50% + var(--k) * ${x})`;
  const add = (html, x, y, w, cls = '') => { const n = el(`<div class="sp ${cls}" style="left:${at(x)};bottom:calc(var(--base) + var(--k) * ${y});--w:${w}"><div class="in">${html}</div></div>`); cast.append(n); return n; };
  const mark = (node, text, m) => { node.textContent = ''; const i = m ? text.toLowerCase().indexOf(m.toLowerCase()) : -1; if (i < 0) { node.textContent = text; return; } const b = document.createElement('b'); b.textContent = text.slice(i, i + m.length); node.append(text.slice(0, i), b, text.slice(i + m.length)); };
  const quiet = () => { cast.querySelectorAll('.bub').forEach((b) => b.remove()); tellBox.classList.remove('on'); };
  $('.ear', tellBox).onclick = () => { if (last) st.speakLine(last).catch(() => {}); };
  const tell = async (text, m) => { quiet(); mark(p, text, m); last = text; tellBox.classList.add('on'); await st.speakLine(text); };
  const speak = async (who, text, m) => {
    quiet(); const b = el('<div class="bub"></div>'); mark(b, text, m); who.append(b); last = text;
    // layout sizes, not getBoundingClientRect: the figure may be mid-bounce
    const half = b.offsetWidth / 2, x = who.offsetLeft + who.offsetWidth / 2, over = x + half - (world.offsetWidth - 10), under = 10 - (x - half); b.style.setProperty('--dx', `${over > 0 ? -over : under > 0 ? under : 0}px`);
    who.classList.add('talking'); $('.camel', who)?.classList.add('talk'); try { await st.speakLine(text); } finally { who.classList.remove('talking'); $('.camel', who)?.classList.remove('talk'); }
  };
  // The name once more: big on the screen, while the one it belongs to steps forward.
  const name = async (who, w) => {
    quiet(); const t = el('<div class="nameplate"></div>'); t.textContent = cap(w.so); t.classList.toggle('long', w.so.length > 11); world.append(t); who.classList.add('named');
    try { await Promise.all([st.speakLine(wordLine(w)), st.sleep(1300)]); } finally { who.classList.remove('named'); t.classList.add('bye'); setTimeout(() => t.remove(), 250); }
  };
  const tap = (node, wait = 150) => new Promise((res, rej) => {
    st.cleanups.push(() => rej(new Gone())); node.classList.add('tappable'); const off = handOn(st, node, wait);
    node.onclick = () => { node.onclick = null; node.classList.remove('tappable'); off(); st.settle(); fx.pop(); res(); };
  });
  // Says what to do and shows the hand at the same moment. The child may tap before the line is over.
  const doing = async (line, node) => { line.catch((e) => { if (!(e instanceof Gone)) console.error(e); }); await tap(node); };
  const act = async (n, c, ms) => { n.classList.add(c); await st.sleep(ms); n.classList.remove(c); };
  const N = add(camel(), -43, 0, 36, 'nirig'), nir = $('.camel', N), keep = new Set([N]);
  const move = async (dist = 70, ms = 1500, talking = false) => {
    if (!talking) quiet(); nir.classList.add('walk'); shift += dist;
    world.style.setProperty('--ms', `${window.__fast ? 5 : ms}ms`); world.style.setProperty('--shift', shift);
    const leaving = [...cast.children].filter((n) => !keep.has(n)); leaving.forEach((n) => { n.classList.add('leave'); });
    await st.sleep(ms); leaving.forEach((n) => n.remove()); nir.classList.remove('walk');
  };
  const close = () => { app.classList.remove('telling'); };
  return { world, cast, add, at, tell, speak, name, tap, doing, act, quiet, move, keep, N, nir, close };
}

export async function tale(st, box) {
  const S = openStage(st, box, 'night'), { world, cast, add, tell, speak, name, tap, doing, act, quiet, move, keep, N, nir } = S;
  let scenes = 0; const scene = () => st.progress(++scenes / 8);
  // An animal says who it is, and then its name comes once more, big.
  const says = async (who, id) => { const w = wordById(id); await speak(who, iAm(w.so), w.so); await name(who, w); };

  // ---- 1. Nirig wakes up, and mother is gone
  add(landmark('animals'), 2, 22, 42, 'far');
  const z = add('<span>z</span><span>z</span><span>z</span>', -14, 28, 12, 'zzz'); nir.classList.add('asleep');
  await tell(T.sleep, 'Nirig'); await doing(tell(T.wake), N);
  z.remove(); nir.classList.remove('asleep'); world.className = 'tale dawn'; await act(N, 'startle', 600);
  await speak(N, T.where, 'Hooyo'); scene();
  const steps = [0, 1, 2].map((i) => add(FOOT, -2 + i * 15, -7 + (i % 2) * 3, 12, 'foot'));
  for (const s of steps) { if (s === steps[0]) await doing(tell(T.follow), s); else await tap(s); s.classList.add('stepped'); act(N, 'hopping', 420).catch(() => {}); await st.sleep(200); }
  await move();

  // ---- 2. A tail behind the bush... it is a cow, and she licks him
  const cow = add(pic('sac'), 2, -2, 40, 'beast hidden'), tail = add(COWTAIL, 26, 18, 11, 'tailwag'), bush = add(BUSH, -1, -5, 44, 'bush');
  world.className = 'tale day'; await doing(speak(N, T.mum), bush);
  bush.classList.add('drop'); tail.remove(); cow.classList.remove('hidden'); cow.classList.add('boing'); fx.good(); await act(N, 'startle', 500);
  await speak(cow, T.cowNo); await says(cow, 'sac');
  quiet(); cow.classList.add('lick'); await st.sleep(450); const wet = add('<i></i><i></i><i></i><i></i>', -16, 26, 14, 'wet'); fx.splash(); await act(N, 'shiver', 800); wet.remove(); cow.classList.remove('lick'); scene(); await move();

  // ---- 3. Somebody is eating the scarf: a tug of war with a goat
  const goat = add(pic('ri'), 5, -1, 36, 'beast boing'), scarf = add(SCARF, -17, 11, 27, 'scarf');
  await speak(N, T.scarf);
  for (let i = 0; i < 2; i++) { if (i) await tap(scarf); else await doing(tell(T.pull), scarf); goat.classList.add('tug'); N.classList.add('tug2'); await st.sleep(260); goat.classList.remove('tug'); N.classList.remove('tug2'); }
  scarf.classList.add('snap'); fx.good(); act(N, 'tumble', 800).catch(() => {}); await act(goat, 'tumble', 800); scarf.remove();
  await speak(goat, T.goatNo); await says(goat, 'ri'); await speak(goat, T.hungry); scene(); await move();

  // ---- 4. Two long ears... and a very loud donkey
  const donkey = add(pic('dameer'), 1, 1, 42, 'beast hidden'), ears = add(EARS, 11, 16, 17, 'earwag'), bush2 = add(BUSH, -1, -5, 44, 'bush');
  await speak(N, T.ears); await doing(speak(N, T.mum), bush2);
  bush2.classList.add('drop'); ears.remove(); donkey.classList.remove('hidden'); donkey.classList.add('boing'); world.classList.add('quake'); N.classList.add('blown'); fx.knock();
  await speak(donkey, T.loud); world.classList.remove('quake'); await st.sleep(200); N.classList.remove('blown');
  await speak(donkey, T.no); await says(donkey, 'dameer'); scene(); await move();

  // ---- 5. A huge stone blocks the road. Call the friends!
  const horse = add(pic('faras'), 1, 1, 42, 'beast hidden'), rock = add(ROCK, 1, -4, 43, 'rock');
  await act(N, 'bump', 500); await tell(T.rock); await tell(T.call);
  const calls = el('<div class="calls"></div>'), pals = []; world.append(calls);
  const friends = [['sac', T.callCow, -12], ['ri', T.callGoat, -28], ['dameer', T.callDonkey, -45]].map(([id, line, x]) => { const b = el(`<button class="call">${pic(id)}<em>${id}</em></button>`); calls.append(b); return { b, id, line, x }; });
  while (friends.some((f) => !f.used)) {
    const left = friends.filter((f) => !f.used);
    const f = await new Promise((res, rej) => { st.cleanups.push(() => rej(new Gone())); const off = handOn(st, left[0].b); left.forEach((x) => { x.b.onclick = () => { off(); left.forEach((k) => { k.b.onclick = null; }); fx.pop(); res(x); }; }); });
    f.used = true; f.b.classList.add('used'); await speak(N, f.line, f.id);
    const n = add(pic(f.id), f.x, -11, 21, 'buddy comein'); keep.add(n); pals.push(n); fx.good(); await st.sleep(300);
  }
  calls.remove(); await doing(tell(T.push), rock);
  [N, ...pals].forEach((n) => n.classList.add('push')); await st.sleep(900); [N, ...pals].forEach((n) => n.classList.remove('push')); rock.classList.add('roll'); fx.win(); await st.sleep(800); rock.remove(); scene();

  // ---- 6. A horse was asleep behind it. Now they ride!
  horse.classList.remove('hidden'); horse.classList.add('boing'); await speak(horse, T.horseWho); await speak(horse, T.no); await says(horse, 'faras');
  await doing(speak(horse, T.ride), horse); quiet();
  keep.add(horse); N.classList.add('riding'); pals.forEach((n) => keep.delete(n)); horse.classList.add('gallop'); await st.sleep(500);
  const line = tell(T.run, 'faras').catch(() => {}); world.classList.add('fast'); await move(260, 2800, true); await line; world.classList.remove('fast'); horse.classList.remove('gallop'); scene();
  N.classList.remove('riding'); await st.sleep(650); keep.delete(horse); await move(60, 1200);

  // ---- 7. The hill that moves
  world.className = 'tale eve';
  const mum = add(mother(), -44, -4, 82, 'mum2 under'), hill = add(MOUND, -44, -3, 64, 'mound'), bush3 = add(BUSH, 14, -5, 34, 'bush');
  N.classList.add('onhill'); await st.sleep(700); await doing(speak(N, T.hill, 'buur'), N); world.classList.add('quake'); await act(hill, 'rumble', 800); world.classList.remove('quake'); await doing(speak(N, T.moved), N); quiet(); hill.classList.add('gone'); bush3.classList.add('drop'); mum.classList.remove('under'); N.classList.add('lifted'); fx.win(); await st.sleep(1000);
  await tell(T.notHill, 'geel'); await speak(N, T.mumYes, 'Hooyo'); st.confetti(40);
  for (let i = 0; i < 9; i++) { const h = add('<svg viewBox="0 0 100 100"><path d="M50 88C20 64 8 48 12 30C18 10 42 12 50 30C58 12 82 10 88 30C92 48 80 64 50 88Z" fill="#E07A6B"/></svg>', -32 + ((i * 29) % 60), 46 + ((i * 17) % 25), 6 + (i % 3) * 2, 'heart'); h.style.animationDelay = `${i * 0.15}s`; }
  await tell(T.breakfast); await speak(N, T.love, 'hooyo'); scene();

  // ---- 8. Everybody comes to breakfast. Tap a friend to hear the name again.
  await st.sleep(300); cast.innerHTML = ''; quiet(); world.className = 'tale day party';
  const all = ['geel', 'sac', 'ri', 'dameer', 'faras'];
  const row = el(`<div class="friends"><div class="duo">${mother()}${camel('kid')}</div><div class="line2">${all.map((id) => `<button data-id="${id}">${id === 'geel' ? mother() : pic(id)}<em>${id}</em></button>`).join('')}</div><h2>Dhammaad</h2><button class="next in" aria-label="Sii wad">${icon('play')}</button></div>`);
  world.append(row); st.progress(1); st.confetti(30);
  $$('.line2 button', row).forEach((b) => { b.onclick = () => { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); st.turn++; st.speakLine(b.dataset.id.charAt(0).toUpperCase() + b.dataset.id.slice(1)).catch(() => {}); }; });
  handOn(st, $('.next', row), 1500);
  await new Promise((res, rej) => { st.cleanups.push(() => rej(new Gone())); $('.next', row).onclick = () => { fx.pop(); st.settle(); res(); }; });
  S.close();
}
