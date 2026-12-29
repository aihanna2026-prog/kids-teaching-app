import { allPhrases, UNITS, SAY, APP_NAME, cap, wordLine, LETTERS } from './content.js';
import { store } from './store.js';
import { loadManifest, prepare, say, sayLetter, unlock, fx, voiceInfo, hush } from './audio.js';
import { $, $$, el, Stage, Gone, guide, handOn, handOver, stars, shuffle } from './lib.js';
import { scene, landmark } from './scenes.js';
import { camel, mother } from './camel.js';
import { pic, icon, STAR } from './art.js';
import { story } from './story.js';
import { play } from './games.js';
import { letters } from './letters.js';
import { test, testWords, mixWords } from './test.js';

const app = $('#app'); let stage = null;
function screen(cls, html) { stage?.end(); app.className = cls; app.innerHTML = html; stage = new Stage(app); $$('[data-go]', app).forEach((b) => { b.onclick = () => { fx.tap(); ROUTES[b.dataset.go](); }; }); return stage; }
const quiet = (p) => p?.catch?.((e) => { if (!(e instanceof Gone)) console.error(e); });
const homeBtn = '<button class="round home" data-go="map" aria-label="Guriga">' + icon('home') + '</button>';
const three = (n) => [1, 2, 3].map((i) => STAR(i <= n)).join('');

// ---------------------------------------------------------------- start
function start() {
  screen('start', `${scene('nature', { landmark: false })}<div class="hello"><h1>${APP_NAME}</h1>${camel('hero')}<button class="go" aria-label="Bilow">${icon('play')}</button></div>`);
  $('.go', app).onclick = () => { unlock(); fx.win(); map(true); };
}

// ---------------------------------------------------------------- the journey map
function map(greet) {
  const cur = Math.min(store.current(), UNITS.length - 1), done = store.current() >= UNITS.length;
  const st = screen('map', `<div class="journey"><div class="land">
    ${UNITS.map((u, i) => { const open = store.unitOpen(i), s = store.testStars(u.id); return `<section class="spot ${open ? 'open' : 'shut'} ${i === cur && !done ? 'now' : ''}" style="--i:${i}">${scene(u.id, { landmark: false })}
      <button class="place" data-u="${i}" ${open ? '' : 'aria-disabled="true"'} aria-label="${cap(u.so)}">${landmark(u.id)}${open ? '' : `<span class="lock">${icon('lock')}</span>`}</button>
      <div class="sign"><b>${cap(u.so)}</b>${store.s.set.english ? `<small>${u.en}</small>` : ''}<span class="mini">${s ? three(s) : u.lessons.map((_, k) => `<i class="${store.lessonDone(u.id, k) ? 'on' : ''}"></i>`).join('') + '<i class="flag"></i>'}</span></div>
      ${i === cur ? `<div class="here">${camel(done ? 'happy' : '')}</div>` : ''}</section>`; }).join('')}
    <section class="spot last ${done ? 'open' : 'shut'}">${scene('family', { landmark: false })}<div class="mum">${mother()}${done ? camel('kid happy') : ''}</div><div class="sign"><b>Hooyo</b></div></section>
  </div></div>
  <header class="top"><div class="pill" title="Streak"><svg viewBox="0 0 100 100"><path d="M52 6 C60 30 84 38 80 64 C78 84 64 94 50 94 C34 94 20 82 20 64 C20 50 30 44 32 32 C40 36 42 42 43 48 C52 38 54 22 52 6Z" fill="#EE9440"/><path d="M50 90 C40 90 33 82 34 72 C36 62 46 60 50 48 C58 60 66 64 66 74 C66 84 59 90 50 90Z" fill="#F6CF7A"/></svg><b>${store.streakNow()}</b></div>
    <div class="pill"><svg viewBox="0 0 100 100"><path d="M50 8 a30 30 0 0 1 17 55 q-4 4 -4 11 h-26 q0 -7 -4 -11 a30 30 0 0 1 17 -55z" fill="#F2C35B"/><rect x="38" y="78" width="24" height="7" rx="3.500" fill="#8CA3A8"/><rect x="42" y="88" width="16" height="6" rx="3" fill="#8CA3A8"/></svg><b>${store.s.hints}</b></div>
    <span class="grow"></span>
    ${store.knownWords().length ? `<button class="round" id="mix" aria-label="Soo celi">${icon('again')}</button>` : ''}
    <button class="round" data-go="album" aria-label="Xiddigaha">${STAR(true)}</button><button class="round soft" data-go="gate" aria-label="Waalid">${icon('parent')}</button></header>`);
  const j = $('.journey', app), spot = $$('.spot', app)[done ? UNITS.length : cur];
  j.scrollLeft = spot.offsetLeft - (j.clientWidth - spot.clientWidth) / 2;
  j.addEventListener('wheel', (e) => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { j.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
  $$('.place', app).forEach((b) => { b.onclick = () => { const i = +b.dataset.u; if (!store.unitOpen(i)) { fx.soft(); b.classList.remove('wobble'); void b.offsetWidth; b.classList.add('wobble'); return; } fx.tap(); unit(UNITS[i]); }; });
  if ($('#mix')) $('#mix').onclick = () => { fx.tap(); mix(); };
  if (!done && !store.lessonDone(UNITS[cur].id, 0)) handOn(st, $('.spot.now .place', app), 400);
  quiet((async () => { if (greet === true) await st.say(SAY.welcome); if (done) await st.say(SAY.home); })());
}

// ---------------------------------------------------------------- one place: Story or Play
function unit(u, at) {
  const next = store.next(u), n = u.lessons.length; let cur = at ?? (next > n ? n : next); if (store.testStars(u.id) && at == null) cur = 0;
  const st = screen('unit', `${scene(u.id, { landmark: false })}<header class="top">${homeBtn}<span class="grow"></span></header>
    <div class="stackup">${landmark(u.id)}<div class="sheet"><h2>${cap(u.so)}</h2>${store.s.set.english ? `<p class="en">${u.en}</p>` : ''}<nav class="steps">${u.lessons.map((_, i) => `<button data-l="${i}" class="${store.lessonDone(u.id, i) ? 'done' : ''}"><b>${i + 1}</b></button><i></i>`).join('')}<button data-l="${n}" class="exam ${store.testStars(u.id) ? 'done' : ''}">${STAR(true)}</button></nav><p class="which"></p><div class="ways"></div></div></div>`);
  const ways = $('.ways', app);
  const draw = (talk) => {
    $$('.steps button', app).forEach((b, i) => { b.classList.toggle('sel', i === cur); b.disabled = !(store.s.set.unlock || i <= next || store.testStars(u.id)); });
    $('.which', app).textContent = cur === n ? '' : `Casharka ${cur + 1}`;
    if (cur === n) {
      ways.innerHTML = `<button class="way exam"><span class="pict">${STAR(true)}${STAR(true)}${STAR(true)}</span><b>Imtixaan</b></button>`; $('.way', ways).onclick = () => { fx.tap(); exam(u); }; return;
    }
    if (u.letters) {
      ways.innerHTML = `<button class="way learnway"><span class="abc">${u.lessons[cur].words.map((w) => `<b>${w.up}</b>`).join('')}</span><b>${icon('play')}Baro</b><span class="got">${store.lessonDone(u.id, cur) ? three(store.lesson(u.id, cur).learn || 1) : ''}</span></button>`;
      $('.way', ways).onclick = () => { fx.tap(); lesson(u, cur, 'learn'); }; return;
    }
    const d = store.lesson(u.id, cur), w = u.lessons[cur].words[0], ready = u.lessons[cur].told;
    ways.innerHTML = `<button class="way s ${ready ? '' : 'soon'}"><span class="pict">${camel()}<i class="think">${pic(w.isLetter ? w.word.id : w.id)}</i></span><b>${icon(ready ? 'book' : 'lock')}${ready ? 'Sheeko' : 'Dhowaan'}</b><span class="got">${d.story ? three(d.story) : ''}</span></button><button class="way p"><span class="pict gp-${u.game}">${landmark(u.id)}</span><b>${icon('play')}Ciyaar</b><span class="got">${d.play ? three(d.play) : ''}</span></button>`;
    $('.s', ways).onclick = () => { if (!ready) { fx.soft(); return; } fx.tap(); lesson(u, cur, 'story'); }; $('.p', ways).onclick = () => { fx.tap(); lesson(u, cur, 'play'); };
  };
  $$('.steps button', app).forEach((b) => { b.onclick = () => { cur = +b.dataset.l; fx.tap(); draw(); noHand(); }; }); draw(true); const noHand = handOver(st, $$('.way', ways), store.lessonDone(u.id, 0) ? 5000 : 500);
}

// ---------------------------------------------------------------- lesson, test, daily mix
const shell = (id, cls) => `${scene(id, cls === 'story' && id !== 'letters' ? { lx: 355, ly: 440 } : { landmark: false })}<header class="top">${homeBtn}<div class="bar"><i></i></div></header><main class="box"></main><footer>${guide()}</footer>`;
function run(id, cls, body, after) {
  const st = screen(`lesson ${cls} u-${id}`, shell(id, cls)); st.unit = id;
  $('.guide', app).onclick = () => { st.arm(); quiet(st.repeat?.()); };
  body(st, $('.box', app)).then((r) => { if (st.alive) after(st, r); }).catch((e) => { if (st.alive && !(e instanceof Gone)) { console.error(e); map(); } });
}
// Load the words of a lesson, and the sentences they are used in, before they are needed.
const ahead = (ws) => { const w = new Set(ws.map(wordLine)); prepare([], allPhrases().filter((p) => p.kind === 'line' || w.has(p.text) || p.parts?.some((x) => w.has(x))).map((p) => p.text)); };
function lesson(u, i, mode) { if (mode !== 'learn') ahead(u.lessons[i].words); run(u.id, mode, (st, b) => ({ learn: letters, story, play })[mode](st, u, u.lessons[i], b), (st) => { const s = stars(st.misses); store.finishLesson(u.id, i, mode, s); reward({ s, u, back: () => unit(u, Math.min(i + 1, u.lessons.length)), line: SAY.done }); }); }
function exam(u) { const ws = testWords(u); if (!u.letters) ahead(ws); run(u.id, 'exam', (st, b) => test(st, ws, b), (st, missed) => { const s = missed <= 1 ? 3 : missed <= 4 ? 2 : 1, isNew = !store.testStars(u.id); store.finishTest(u.id, s); reward({ s, u, sticker: true, back: () => map(), unlocked: isNew && u.letters, line: SAY.done }); }); }
function mix() { const w = mixWords(); run('numbers', 'exam', async (st, b) => { return test(st, w, b); }, (st, missed) => reward({ s: missed ? 2 : 3, u: UNITS[0], back: () => map(), line: SAY.done })); }

function reward({ s, u, sticker, unlocked, back, line }) {
  const hint = store.touchDay();
  const st = screen('reward', `${scene(u.id, { landmark: false })}<div class="prize">${sticker ? `<div class="sticker big">${landmark(u.id)}</div>` : camel('happy')}<div class="stars3">${three(0)}</div>${hint ? '<p class="gift1"><svg viewBox="0 0 100 100"><path d="M50 8 a30 30 0 0 1 17 55 q-4 4 -4 11 h-26 q0 -7 -4 -11 a30 30 0 0 1 17 -55z" fill="#F2C35B"/><rect x="38" y="78" width="24" height="7" rx="3.500" fill="#8CA3A8"/></svg>+1</p>' : ''} ${unlocked ? `<div class="opened"><span>${icon('book')}Sheeko</span><span>${icon('play')}Ciyaar</span></div>` : ''}<p class="caption"></p><button class="go" aria-label="Sii wad">${icon('play')}</button></div>`);
  st.confetti(40); fx.win(); $('.go', app).onclick = () => { fx.tap(); back(); };
  quiet((async () => { for (let i = 0; i < s; i++) { await st.sleep(380); $$('.stars3 .star', app)[i].classList.add('on', 'pop'); fx.count(i * 4); } await st.say(line); })());
}

// ---------------------------------------------------------------- stickers and the word album
function album() {
  screen('album', `<header class="top">${homeBtn}<span class="grow"></span><div class="pill">${STAR(true)}<b>${store.stars()}</b></div></header><div class="scroll"><div class="stickers">${UNITS.map((u) => `<div class="sticker ${store.testStars(u.id) ? '' : 'off'}">${landmark(u.id)}</div>`).join('')}</div>
    ${UNITS.map((u) => { const ws = u.lessons.flatMap((l, i) => (store.lessonDone(u.id, i) ? l.words : [])); return ws.length ? `<h3>${cap(u.so)}</h3><div class="words">${ws.map((w) => `<button data-w="${w.id}">${w.isLetter ? `<b class="glyph">${w.up}</b>` : pic(w.id)}<em>${w.isLetter ? w.word.so : w.so}</em>${store.s.set.english ? `<small>${w.isLetter ? w.word.en : w.en}</small>` : ''}</button>`).join('')}</div>` : ''; }).join('')}</div>`);
  $$('[data-w]', app).forEach((b) => { b.onclick = async () => { b.classList.remove('hop'); void b.offsetWidth; b.classList.add('hop'); const l = LETTERS.find((x) => x.id === b.dataset.w); if (l) { if (await sayLetter(l.letter)) say(wordLine(l.word)); } else say(wordLine(UNITS.flatMap((u) => u.words).find((w) => w.id === b.dataset.w))); }; });
}

// ---------------------------------------------------------------- grown-ups
function gate() {
  const a = 6 + Math.floor(Math.random() * 4), b = 3 + Math.floor(Math.random() * 6), ok = a * b; const opts = shuffle([ok, ok + a, ok - b, ok + 1]);
  screen('gate', `<header class="top">${homeBtn}</header><div class="panel"><h2>For grown-ups</h2><p>Waalidka · What is ${a} × ${b}?</p><div class="nums">${opts.map((o) => `<button data-n="${o}">${o}</button>`).join('')}</div></div>`);
  $$('[data-n]', app).forEach((x) => { x.onclick = () => (+x.dataset.n === ok ? parent() : map()); });
}
function parent() {
  const s = store.s, hard = Object.entries(s.miss).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id]) => UNITS.flatMap((u) => u.words).find((w) => w.id === id)).filter(Boolean);
  const sw = (k, t, d) => `<label class="sw"><span><b>${t}</b><small>${d}</small></span><input type="checkbox" data-k="${k}" ${s.set[k] ? 'checked' : ''}><i></i></label>`;
  screen('parent', `<header class="top">${homeBtn}<h2>Parent page</h2></header><div class="scroll"><section class="panel facts"><div><b>${store.knownWords().length}</b>words and letters</div><div><b>${store.stars()}</b>stars</div><div><b>${store.streakNow()}</b>day streak</div><div><b>${s.hints}</b>hints saved</div></section>
    <section class="panel"><h3>Progress</h3>${UNITS.map((u) => { const d = u.lessons.filter((_, i) => store.lessonDone(u.id, i)).length + (store.testStars(u.id) ? 1 : 0), t = u.lessons.length + 1; return `<div class="prog"><span>${cap(u.so)}<small>${u.en}</small></span><div class="bar"><i style="width:${(d / t) * 100}%"></i></div><small>${d}/${t}</small></div>`; }).join('')}</section>
    ${hard.length ? `<section class="panel"><h3>Practise these together</h3><div class="words">${hard.map((w) => `<button>${w.isLetter ? `<b class="glyph">${w.up}</b>` : pic(w.id)}<em>${w.so}</em><small>${w.en}</small></button>`).join('')}</div></section>` : ''}
    <section class="panel"><h3>Settings</h3>${sw('slow', 'Slower voice', 'Speaks every word and sentence more slowly')}${sw('fx', 'Sound effects', 'Soft sounds for taps and right answers')}${sw('english', 'Show English', 'Adds the English meaning on the map and in the word album')}${sw('unlock', 'Open every place', 'For adults who want to look around. Turn it off for the child')}
      <button class="plain" id="reset">Start again from zero</button></section>
    <section class="panel note"><h3>About</h3><p>No account, no ads and no tracking. Progress is saved on this device only. If a day is missed the streak starts again, but the hints stay.</p><p>Voice clips ready: ${voiceInfo.clips} of ${voiceInfo.total}. Letters recorded: ${voiceInfo.letters} of 26.${voiceInfo.clips < voiceInfo.total ? (voiceInfo.browserVoice ? ' Using this browser\'s Somali voice for the rest.' : ' Missing lines show as text without sound.') : ''}</p></section></div>`);
  $$('[data-k]', app).forEach((x) => { x.onchange = () => store.setting(x.dataset.k, x.checked); });
  let armed = false; $('#reset').onclick = (e) => { if (!armed) { armed = true; e.target.textContent = 'Tap again to delete all progress'; e.target.classList.add('warn'); return; } store.reset(); start(); };
}

const ROUTES = { map: () => map(), album, gate };
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
await loadManifest(); start();
window.__app = { store, map, unit, lesson, exam, album, parent, UNITS, stage: () => stage };
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then((r) => r.active.postMessage('sounds')).catch(() => {});
