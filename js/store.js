// Progress lives only on this device.
import { UNITS } from './content.js';
// Several children can share a device. Each one is only an animal picture, never a name.
const KIDS = 'nirig-kids', FIRST = 'nirig-v1';
export const ANIMALS = ['libaax', 'bisad', 'maroodi', 'balanbaalis', 'daanyeer', 'bakayle'];
let kids = { list: [ANIMALS[0]], cur: ANIMALS[0], first: ANIMALS[0] };
try { const k = JSON.parse(localStorage.getItem(KIDS)); if (k?.list?.length && k.list.includes(k.cur)) kids = k; } catch { /* first visit */ }
const keyOf = (a) => (a === kids.first ? FIRST : `${FIRST}-${a}`);
const saveKids = () => { try { localStorage.setItem(KIDS, JSON.stringify(kids)); } catch { /* private mode */ } };
const fresh = () => ({ lessons: {}, tests: {}, streak: { last: null, n: 0, best: 0 }, hints: 1, miss: {}, seen: {}, set: { fx: true, slow: false, english: false, unlock: false } });
let s = fresh();
const read = () => { s = fresh(); try { const raw = JSON.parse(localStorage.getItem(keyOf(kids.cur))); if (raw) s = { ...fresh(), ...raw, set: { ...fresh().set, ...raw.set } }; } catch { /* first visit */ } };
read();
const save = () => { try { localStorage.setItem(keyOf(kids.cur), JSON.stringify(s)); } catch { /* private mode */ } };
const day = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return day(d); };

export const store = {
  get s() { return s; },
  kids: () => [...kids.list], kid: () => kids.cur,
  useKid(a) { if (!kids.list.includes(a)) return; kids.cur = a; saveKids(); read(); },
  addKid(a) { if (kids.list.includes(a)) return; const set = { ...s.set, unlock: false }; kids.list.push(a); store.useKid(a); s = fresh(); s.set = set; save(); },
  // removes the child and all of that child's progress
  dropKid(a) { if (kids.list.length < 2) return; try { localStorage.removeItem(keyOf(a)); } catch { /* private mode */ } kids.list = kids.list.filter((x) => x !== a); store.useKid(kids.cur === a ? kids.list[0] : kids.cur); },
  allDone: () => UNITS.every((u) => s.tests[u.id]),
  lesson: (u, l) => s.lessons[`${u}-${l}`] || {},
  lessonDone: (u, l) => { const x = s.lessons[`${u}-${l}`]; return !!(x && (x.story || x.play || x.learn)); },
  testStars: (u) => s.tests[u] || 0,
  unitOpen: (i) => s.set.unlock || i === 0 || !!s.tests[UNITS[i - 1].id],
  // what comes next inside a unit: 0..n-1 is a lesson, n is the test
  next(u) { const i = u.lessons.findIndex((_, k) => !store.lessonDone(u.id, k)); return i === -1 ? u.lessons.length : i; },
  current() { const i = UNITS.findIndex((u) => !s.tests[u.id]); return i === -1 ? UNITS.length : i; },
  streakNow() { return s.streak.last === day() || s.streak.last === yesterday() ? s.streak.n : 0; },
  // returns true when a free hint was just earned
  touchDay() {
    if (s.streak.last === day()) return false;
    s.streak.n = s.streak.last === yesterday() ? s.streak.n + 1 : 1;
    s.streak.last = day(); s.streak.best = Math.max(s.streak.best, s.streak.n);
    const won = s.streak.n % 3 === 0; if (won) s.hints++;
    save(); return won;
  },
  finishLesson(u, l, mode, stars) { const k = `${u}-${l}`; const x = s.lessons[k] || (s.lessons[k] = {}); x[mode] = Math.max(x[mode] || 0, stars); save(); },
  finishTest(u, stars) { s.tests[u] = Math.max(s.tests[u] || 0, stars); save(); },
  useHint() { if (s.hints < 1) return false; s.hints--; save(); return true; },
  saw(id, ok) { s.seen[id] = (s.seen[id] || 0) + 1; if (!ok) s.miss[id] = (s.miss[id] || 0) + 1; save(); },
  setting(k, v) { s.set[k] = v; save(); },
  reset() { const keep = s.set; s = fresh(); s.set = { ...keep, unlock: false }; save(); },
  stars: () => Object.values(s.lessons).reduce((a, x) => a + (x.story || 0) + (x.play || 0) + (x.learn || 0), 0) + Object.values(s.tests).reduce((a, b) => a + b, 0),
  knownWords: () => UNITS.flatMap((u) => u.lessons.flatMap((l, i) => (store.lessonDone(u.id, i) ? l.words : []))),
};
