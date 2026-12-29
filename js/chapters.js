// Plays the scripts in stories.js on the stage from tale.js.
import { $, el } from './lib.js';
import { camel, mother } from './camel.js';
import { pic, datePic } from './art.js';
import { iAm, sentence, wordById } from './content.js';
import { openStage, BUSH } from './tale.js';
import { fx } from './audio.js';

const DOOR = '<svg viewBox="0 0 100 150"><path d="M4 150 V34 Q4 4 50 4 T96 34 V150Z" fill="#C98F57"/><path d="M13 150 V38 Q13 14 50 14 T87 38 V150Z" fill="#2F6F77"/><path d="M50 14 V150 M24 52 h16 v34 h-16z M60 52 h16 v34 h-16z M24 98 h16 v34 h-16z M60 98 h16 v34 h-16z" stroke="#24585F" stroke-width="3" fill="none"/><circle cx="57" cy="92" r="4.500" fill="#E9B872"/></svg>';
const BOX = '<svg viewBox="0 0 120 100"><path d="M10 40 h100 v48 q0 8 -8 8 h-84 q-8 0 -8 -8z" fill="#C98F57"/><path d="M4 22 h112 v22 h-112z" rx="6" fill="#A97240"/><path d="M10 62 h100 M10 80 h100" stroke="#A97240" stroke-width="3"/><path d="M50 22 h20 v74 h-20z" fill="#E9B872"/></svg>';
const SPLAT = '<svg viewBox="0 0 100 100"><path d="M50 8 Q66 2 72 18 Q92 14 90 34 Q104 48 88 60 Q92 84 70 82 Q56 100 42 86 Q18 94 16 70 Q-4 58 12 42 Q6 18 30 20 Q36 4 50 8Z" fill="#9A7350"/><circle cx="38" cy="40" r="7" fill="#B48B64"/><circle cx="62" cy="62" r="9" fill="#87623F"/></svg>';
const HOP = '<i></i><i></i><i></i><i></i>';
const TALKS = new Set(['animals', 'family']); // these words are somebody, so they say their own name
const shade = (hex, f) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');

export async function chapter(st, unit, lesson, box) {
  const plan = lesson.story, sets = plan.set.split(' '), TIMES = ['day', 'dawn', 'eve', 'night'], time = sets.find((x) => TIMES.includes(x)) || 'day', place = sets.filter((x) => !TIMES.includes(x)).map((x) => `in-${x}`).join(' ');
  const S = openStage(st, box, time, `chap ${place}`), { world, add, at, tell, speak, name, tap, act, quiet, move, keep, N, nir, cast } = S;
  const has = {}; let fat = 1;
  const person = (id, x, w) => { const n = add(pic(id), x, 0, w, `pal p-${id}`); has[id] = n; return n; };
  const bag = el(`<div class="bag ${plan.bag ? `is-${plan.bag}` : ''}">${lesson.words.map(() => '<i></i>').join('')}</div>`); world.append(bag);
  if (plan.cast) { const c = person(...plan.cast); if (!plan.brief) keep.add(c); }
  const itemPic = () => (plan.item === 'timir' ? datePic() : pic(plan.item));

  const setTime = (t) => { TIMES.forEach((c) => world.classList.toggle(c, c === t)); };
  const line = async (text, T, B, w) => {
    const i = text.indexOf(':'), who = text.slice(0, i), say = text.slice(i + 1), summon = !/^[NTB*]$/.test(who) && !has[who]?.isConnected && !T ? person(who, 12, 32) : null; if (summon) { summon.classList.add('boing'); await st.sleep(400); }
    const node = who === 'N' ? N : who === 'T' ? T : who === 'B' ? B : has[who];
    if (who !== '*' && node?.isConnected) return speak(node, say, w?.so); return tell(say, w?.so);
  };
  const put = (n, x, y, w) => { n.style.left = at(x); n.style.bottom = `calc(var(--base) + var(--k) * ${y})`; if (w) n.style.setProperty('--w', w); };
  const monkey = async () => { has.daanyeer?.remove(); const m = person('daanyeer', 52, 32); await st.sleep(60); put(m, 16, 0, 27); m.classList.add('beast'); await st.sleep(650); return m; };
  const wetter = async () => { const wet = add(HOP, -18, 26, 14, 'wet'); fx.splash(); await st.sleep(650); wet.remove(); };

  // What happens after a word. T is the thing, B the one who brought it.
  const DO = {
    startle: () => act(N, 'startle', 500), hop: () => act(N, 'hopping', 420), tumble: () => act(N, 'tumble', 800), shiver: () => act(N, 'shiver', 800),
    quake: async () => { fx.knock(); world.classList.add('quake'); await st.sleep(450); world.classList.remove('quake'); },
    run: async (T) => { quiet(); T.classList.add('dash'); fx.soft(); await st.sleep(800); },
    snore: async (T) => { const z = add('<span>z</span><span>z</span><span>z</span>', 14, 34, 12, 'zzz'); T.classList.add('snoring'); await st.sleep(1500); z.remove(); T.classList.remove('snoring'); },
    splash: wetter, wet: wetter,
    cry: async () => { nir.classList.add('asleep'); await wetter(); nir.classList.remove('asleep'); },
    eat: async (T) => { quiet(); put(T, -24, 14, 8); T.classList.add('eaten'); fx.pop(); await st.sleep(600); T.classList.add('hidden'); fat = Math.min(1.45, fat + 0.11); N.style.setProperty('--fat', fat); await act(N, 'hopping', 420); },
    steal: async (T) => { quiet(); const m = await monkey(); put(T, 20, 26, 13); fx.soft(); await st.sleep(400); T.classList.add('hidden'); if (plan.item) cast.querySelectorAll('.unit').forEach((n) => n.remove()); await act(m, 'hopping', 420); },
    pot: async (T) => { quiet(); put(T, 16, 12, 9); T.classList.add('sunk'); fx.splash(); await act(has.dheri, 'hopping', 420); },
    hatch: async (T) => { quiet(); await act(T, 'rumble', 800); T.classList.add('hidden'); fx.good(); const c = person('digaagad', 6, 26); c.classList.add('beast', 'boing'); await st.sleep(700); },
    tint: (T, B, w) => paint(w.color), untint: () => paint(null),
    place: async (T, B, w, x, y, size, up) => { quiet(); T.classList.add('built'); if (up) T.classList.add('upright'); put(T, +x, +y, +size); fx.pop(); await st.sleep(700); },
    ride: async (T) => { quiet(); keep.add(T); T.classList.add('raft'); N.classList.add('onraft'); await st.sleep(700); await move(160, 2600); },
    rush: async (T) => { quiet(); await move(140, 1500); T.remove(); },
    crumbs: async () => { for (const [x, y] of [[4, 2], [30, 1], [38, 5]]) add(pic('timir'), x, y, 9, 'boing'); await st.sleep(500); },
    drum: async (T) => { for (let i = 0; i < 3; i++) { fx.knock(); await act(T, 'hopping', 260); } },
    // everybody of this story together in one picture
    crowd: async (T) => { quiet(); T.classList.add('hidden'); for (const [i, [x, y]] of [[0, 25], [15, 27], [30, 24], [6, 3], [24, 2]].entries()) { add(pic(lesson.words[i].id), x, y, 15, 'pal boing'); fx.pop(); await st.sleep(180); } await st.sleep(400); },
    sleep: async (T, B, w) => { quiet(); cast.querySelectorAll('.digit').forEach((n) => n.remove()); if (w?.id === 'nal') T.classList.add('off'); nir.classList.add('asleep'); setTime('night'); const z = add('<span>z</span><span>z</span><span>z</span>', -14, 28, 12, 'zzz'); keep.add(z); has.z = z; await st.sleep(1000); },
    wake: async () => { has.z?.remove(); nir.classList.remove('asleep'); setTime('day'); await act(N, 'startle', 600); },
    float: async (T) => { quiet(); put(T, -22, 53, 24); await st.sleep(500); N.classList.add('aloft'); put(T, -22, 53, 24); keep.add(T); has.up = T; await st.sleep(900); },
    break: async (T) => { quiet(); fx.knock(); T.classList.add('broken'); await act(N, 'tumble', 800); }, sweat: async () => { await wetter(); },
    room: async () => { world.classList.add('in-room'); await st.sleep(500); },
    blow: async () => { N.classList.add('blown'); await st.sleep(900); N.classList.remove('blown'); },
  };
  async function paint(color) {
    quiet(); fx.splash(); let art = camel();
    if (color) art = art.replace(/#E9C08A/g, color).replace(/#D6A56B/g, shade(color, 0.88)).replace(/#C08E56/g, shade(color, 0.74)).replace(/#FAEAD0/g, color === '#FFFFFF' ? '#F4F4F4' : '#FAEAD0');
    $('.in', N).innerHTML = art; await act(N, 'shiver', 500);
  }

  // How a word comes into the picture. The child's tap is always what makes it happen.
  const X = plan.pot ? 13 : 6;
  const W = TALKS.has(unit.id) ? 34 : 30, card = unit.id === 'body' ? 'cardy' : '';
  const soft = unit.id === 'animals' ? 'beast' : '';
  async function enter(w, how) {
    const [kind, by] = how.split(' '); let T = null, B = null;
    const y = plan.pot ? 34 : card || w.color ? 6 : 0, thing = (x = X, yy = y, cls = '') => add(pic(w.id), x, yy, W, `word ${soft} ${card} ${cls}`);
    if (['hide', 'door', 'box', 'mud'].includes(kind)) {
      T = thing(X, y, 'hidden');
      const cover = add({ hide: BUSH, door: DOOR, box: BOX, mud: SPLAT }[kind], X - 3, kind === 'mud' ? y - 2 : -3, W + 6, `cover c-${kind} ${kind === 'hide' ? 'bush' : ''}`);
      await tap(cover); T.classList.remove('hidden'); T.classList.add('boing'); cover.classList.add(kind === 'door' ? 'open' : 'drop'); if (kind === 'door') fx.knock(); fx.good(); await st.sleep(500);
    } else if (kind === 'from') {
      const art = by === 'rinji' ? pic(by).replace(/#EE9440/g, w.color) : pic(by); B = add(art, X, 6, W, 'boing'); await tap(B); fx.good(); T = thing(X, 8, 'boing'); B.classList.add('spent'); await st.sleep(500);
    } else if (kind === 'by') {
      B = person(by, 60, 33); keep.delete(B); if (unit.id !== 'home') B.classList.add('beast'); await st.sleep(60); put(B, X + 4, 0); await st.sleep(700);
      T = add(pic(w.id), X - 8, 6, 21, 'word held boing'); await tap(T); fx.good();
    } else if (kind === 'count') {
      const n = w.n, cols = n > 5 ? 5 : 3, size = n > 5 ? 7.6 : 11, units = [];
      const first = add(itemPic(), X + 6, 10, 20, 'boing'); await tap(first); first.remove();
      for (let i = 0; i < n; i++) { units.push(add(itemPic(), X - 2 + (i % cols) * (size + 0.3), 2 + Math.floor(i / cols) * (size + 0.3), size, 'unit boing')); fx.pop(); await st.sleep(Math.max(70, 230 - n * 9)); }
      await st.sleep(300); T = add(pic(w.id), X + 6, 49, 20, 'word digit boing');
    } else {
      const start = { walk: [60, y], drop: [X, 110], fly: [60, 60], grow: [X, y], splash: [X, -40] }[kind] || [60, y];
      T = thing(start[0], start[1], kind === 'grow' ? 'tiny' : `in-${kind}`); await st.sleep(60);
      if (kind !== 'grow') { put(T, X, kind === 'fly' ? y + 3 : y); if (kind === 'splash') fx.splash(); await st.sleep(700); }
      await tap(T); fx.good(); T.classList.remove('tiny'); act(T, 'boing', 700).catch(() => {}); if (kind === 'grow') await st.sleep(600);
    }
    return { T, B };
  }

  // ---- the story
  await st.sleep(300); for (const s of plan.start) { if (s[0] === '!') await DO[s.slice(1)](); else await line(s); }
  if (plan.brief) { quiet(); const c = has[plan.cast[0]]; c.classList.add('fadeout'); await st.sleep(420); c.remove(); }
  for (let i = 0; i < plan.beats.length; i++) {
    const [id, how, ...steps] = plan.beats[i], w = wordById(id);
    if (has.up) { N.classList.remove('aloft'); has.up.remove(); has.up = null; await st.sleep(500); }
    const { T, B } = await enter(w, how);
    if (TALKS.has(unit.id)) await speak(T, iAm(w.so), w.so); else await speak(B && how.startsWith('by') ? B : N, sentence(unit, w), w.so);
    await name(T, w);
    for (const s of steps) {
      if (s[0] !== '!') { await line(s, T, B); continue; }
      const [name, ...args] = s.slice(1).split(' '); await DO[name](T, B, w, ...args);
    }
    quiet(); const slot = bag.children[i]; slot.innerHTML = pic(w.id); slot.classList.add('on'); if (plan.bag === 'rug') slot.style.background = w.color;
    st.progress((i + 1) / (plan.beats.length + 1));
    if (i === plan.beats.length - 1) break;
    if (plan.go) await move(60, 1200);
    else {
      const out = [...cast.children].filter((n) => !keep.has(n) && !n.classList.contains('built')); out.forEach((n) => n.classList.add('fadeout'));
      await st.sleep(420); out.forEach((n) => n.remove());
    }
  }
  if (plan.build) { const all = [...cast.querySelectorAll('.built')]; all.forEach((n) => act(n, 'hopping', 420).catch(() => {})); fx.win(); await st.sleep(500); }
  if (plan.mother) { await move(80, 1500); keep.add(add(mother(), 60, 0, 54, 'mama')); await st.sleep(60); put($('.mama', cast), -11, 0); await st.sleep(800); }
  const last = plan.end?.slice(0, plan.end.indexOf(':'));
  if (last && !/^[N*]$/.test(last) && !has[last]?.isConnected) { quiet(); [...cast.children].filter((n) => !keep.has(n)).forEach((n) => n.classList.add('fadeout')); await st.sleep(400); }
  st.confetti(30); fx.win(); if (plan.end) await line(plan.end, null, null); else { quiet(); await act(N, 'hopping', 420); await st.sleep(600); } st.progress(1); await st.sleep(900); S.close();
}
