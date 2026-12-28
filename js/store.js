// Progress lives only on this device.
import { UNITS } from './content.js';
const KEY = 'nirig-v1';
const fresh = () => ({ lessons: {}, tests: {}, streak: { last: null, n: 0, best: 0 }, hints: 1, miss: {}, seen: {}, set: { fx: true, slow: false, english: false, unlock: false } });
let s = fresh();
try { const raw = JSON.parse(localStorage.getItem(KEY)); if (raw) s = { ...fresh(), ...raw, set: { ...fresh().set, ...raw.set } }; } catch { /* first visit */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private mode */ } };
const day = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return day(d); };

export const store = {
  get s() { return s; },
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
