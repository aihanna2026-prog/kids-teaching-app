import { allPhrases, UNITS, TALE, SAY, APP_NAME, cap, wordLine, LETTERS } from './content.js';
import { store, ANIMALS } from './store.js';
import { loadManifest, prepare, say, sayLetter, unlock, fx, voiceInfo, hush } from './audio.js';
import { $, $$, el, Stage, Gone, guide, handOn, handOver, stars, shuffle } from './lib.js';
import { scene, landmark, palette } from './scenes.js';
import { intro } from './intro.js';
import { camel, mother } from './camel.js';
import { pic, icon, STAR } from './art.js';
import { story } from './story.js';
import { play } from './games.js';
import { letters } from './letters.js';
import { test, testWords, mixWords } from './test.js';

const app = $('#app'); let stage = null;
const native = !!window.Capacitor?.isNativePlatform?.(); // inside the app from a store
function screen(cls, html) { stage?.end(); app.className = cls; app.innerHTML = html; if (cls !== 'start' && !history.state?.inside) history.pushState({ inside: true }, ''); stage = new Stage(app); $$('[data-go]', app).forEach((b) => { b.onclick = () => { fx.tap(); ROUTES[b.dataset.go](); }; }); return stage; }
const quiet = (p) => p?.catch?.((e) => { if (!(e instanceof Gone)) console.error(e); });
const homeBtn = '<button class="round home" data-go="map" aria-label="Guriga">' + icon('home') + '</button>';
const FLAME = '<svg viewBox="0 0 100 100"><path d="M52 6 C60 30 84 38 80 64 C78 84 64 94 50 94 C34 94 20 82 20 64 C20 50 30 44 32 32 C40 36 42 42 43 48 C52 38 54 22 52 6Z" fill="#EE9440"/><path d="M50 90 C40 90 33 82 34 72 C36 62 46 60 50 48 C58 60 66 64 66 74 C66 84 59 90 50 90Z" fill="#F6CF7A"/></svg>';
const BULB = '<svg viewBox="0 0 100 100"><path d="M50 8 a30 30 0 0 1 17 55 q-4 4 -4 11 h-26 q0 -7 -4 -11 a30 30 0 0 1 17 -55z" fill="#F2C35B"/><rect x="38" y="78" width="24" height="7" rx="3.500" fill="#8CA3A8"/><rect x="42" y="88" width="16" height="6" rx="3" fill="#8CA3A8"/></svg>';
const three = (n) => [1, 2, 3].map((i) => STAR(i <= n)).join('');

// ---------------------------------------------------------------- start
const face = (k, attr, cls = '') => `<button class="face ${cls}" ${attr} aria-label="${k}">${pic(k)}</button>`;
function start() {
  const kids = store.kids();
  screen('start', `${scene('nature', { landmark: false })}<div class="hello"><h1>${APP_NAME}</h1>${camel('hero')}${kids.length > 1 ? `<div class="kids">${kids.map((k) => face(k, `data-kid="${k}"`)).join('')}</div>` : `<button class="go" aria-label="Bilow">${icon('play')}</button>`}</div><button class="info" data-go="about">For parents</button>`);
  const begin = () => { unlock(); fx.win(); map(true); };
  $$('.go', app).forEach((b) => { b.onclick = begin; });
  $$('[data-kid]', app).forEach((b) => { b.onclick = () => { store.useKid(b.dataset.kid); begin(); }; });
}

// ---------------------------------------------------------------- the journey map
// One long road, scrolled like any page. It winds through every place and ends in the clouds, at Hooyo.
// The road is drawn from where the places really are, so it fits every screen.
function layRoad(j, at) {
  const spots = $$('.spot', j), land = $('.land', j), svg = $('.road', j);
  const mid = (n) => { const p = $('.stand', n); return [n.offsetLeft + p.offsetLeft + p.offsetWidth / 2, n.offsetTop + p.offsetTop + p.offsetHeight * 0.86]; };
  const draw = () => {
    const w = land.clientWidth, h = land.scrollHeight, pts = [[w / 2, -30], ...spots.map(mid)];
    const line = (list) => list.reduce((d, [x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = list[i - 1], k = (y - b) * 0.52; return `${d} C${a} ${b + k} ${x} ${y - k} ${x} ${y}`; }, '');
    svg.setAttribute('viewBox', `0 0 ${w} ${h}`); svg.style.height = `${h}px`;
    const all = line(pts), walked = line(pts.slice(0, at + 2));
    svg.innerHTML = `<path class="edge" d="${all}"/><path class="way" d="${all}"/><path class="dash" d="${all}"/><path class="walked" d="${walked}"/>`;
  };
  const top = (i) => spots[i].offsetTop + spots[i].offsetHeight / 2 - j.clientHeight * 0.48;
  const go = (i, smooth) => j.scrollTo({ top: top(i), behavior: smooth ? 'smooth' : 'instant' });
  let size = '';
  new ResizeObserver(() => { const now = `${j.clientWidth}x${j.clientHeight}`; if (now === size) return; const first = !size; size = now; draw(); if (first) go(at); }).observe(j);
  draw(); go(at);
  // the arrow keys go from place to place
  let aim = at, stamp = -2000;
  j.page = (d) => { const t = performance.now(); if (t - stamp > 900) aim = spots.reduce((best, _, i) => (Math.abs(top(i) - j.scrollTop) < Math.abs(top(best) - j.scrollTop) ? i : best), 0); stamp = t; aim = Math.max(0, Math.min(spots.length - 1, aim + d)); go(aim, true); };
}
const CLOUD = '<svg class="cloud" viewBox="0 0 200 90" aria-hidden="true"><path d="M30 84 a26 26 0 0 1 4 -51 a38 38 0 0 1 70 -12 a31 31 0 0 1 52 18 a23 23 0 0 1 12 45z" fill="#fff"/></svg>';
function map(greet) {
  const cur = Math.min(store.current(), UNITS.length - 1), done = store.current() >= UNITS.length;
  const sky = UNITS.map((u, i) => `${palette(u.id)[1]} ${((i + 0.5) / (UNITS.length + 1.25)) * 100}%`).join(',');
  const st = screen('map', `<div class="journey"><div class="land" style="background:linear-gradient(${sky},#CFE9F4 94%,#E9F6FB)"><svg class="road" aria-hidden="true"></svg>
    ${UNITS.map((u, i) => { const open = store.unitOpen(i), s = store.testStars(u.id); return `<section class="spot ${i % 2 ? 'east' : 'west'} ${open ? 'open' : 'shut'} ${i === cur && !done ? 'now' : ''}"><svg class="hill" viewBox="0 0 1000 200" preserveAspectRatio="none" aria-hidden="true"><path d="M0 ${i % 2 ? 70 : 120} Q250 ${i % 2 ? 0 : 190} 520 90 T1000 ${i % 2 ? 110 : 40} V200 H0Z" fill="${palette(u.id)[3]}"/></svg>
      <div class="stand"><button class="place" data-u="${i}" ${open ? '' : 'aria-disabled="true"'} aria-label="${cap(u.so)}">${landmark(u.id)}${open ? '' : `<span class="lock">${icon('lock')}</span>`}</button></div>
      <div class="sign"><b>${cap(u.so)}</b>${store.s.set.english ? `<small>${u.en}</small>` : ''}<span class="mini">${s ? three(s) : u.lessons.map((_, k) => `<i class="${store.lessonDone(u.id, k) ? 'on' : ''}"></i>`).join('') + '<i class="flag"></i>'}</span></div>
      ${i === cur && !done ? `<div class="here">${camel()}</div>` : ''}</section>`; }).join('')}
    <section class="spot last">${CLOUD.repeat(4)}<div class="stand mum">${mother()}${done ? camel('kid happy') : ''}${CLOUD.repeat(3)}</div><div class="sign"><b>Hooyo</b></div></section>
  </div></div>
  <header class="top"><div class="tally"><span>${FLAME}<b>${store.streakNow()}</b><small>${store.streakNow() === 1 ? 'maalin' : 'maalmood'}</small></span></div><span class="grow"></span>${store.kids().length > 1 ? face(store.kid(), 'data-go="start"', 'small') : ''}</header>
  <nav class="tabs"><button id="mix" ${store.knownWords().length ? '' : 'disabled'}>${icon('cards')}<b>Ku celi</b></button><button data-go="album">${STAR(true)}<b>Xiddigo</b></button><button data-go="gate">${icon('parent')}<b>Waalid</b></button></nav>`);
  const j = $('.journey', app), spot = $$('.spot', app)[done ? UNITS.length : cur];
  layRoad(j, $$('.spot', app).indexOf(spot));
  $$('.place', app).forEach((b) => { b.onclick = () => { const i = +b.dataset.u; if (!store.unitOpen(i)) { fx.soft(); b.classList.remove('wobble'); void b.offsetWidth; b.classList.add('wobble'); return; } fx.tap(); unit(UNITS[i]); }; });
  $('#mix').onclick = () => { fx.tap(); mix(); };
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
function exam(u) { const ws = testWords(u); if (!u.letters) ahead(ws); run(u.id, 'exam', (st, b) => test(st, ws, b), (st, missed) => { const s = missed <= 1 ? 3 : missed <= 4 ? 2 : 1, isNew = !store.testStars(u.id); store.finishTest(u.id, s); reward({ s, u, sticker: true, back: () => (isNew && store.allDone() ? home() : map()), unlocked: isNew && u.letters, line: SAY.done }); }); }
function mix() { const w = mixWords(); run('numbers', 'exam', async (st, b) => { return test(st, w, b); }, (st, missed) => reward({ s: missed ? 2 : 3, u: UNITS[0], back: () => map(), line: SAY.done })); }

function reward({ s, u, sticker, unlocked, back, line }) {
  const hint = store.touchDay();
  const st = screen('reward', `${scene(u.id, { landmark: false })}<div class="prize">${sticker ? `<div class="sticker big">${landmark(u.id)}</div>` : camel('happy')}<div class="stars3">${three(0)}</div>${hint ? '<p class="gift1"><svg viewBox="0 0 100 100"><path d="M50 8 a30 30 0 0 1 17 55 q-4 4 -4 11 h-26 q0 -7 -4 -11 a30 30 0 0 1 17 -55z" fill="#F2C35B"/><rect x="38" y="78" width="24" height="7" rx="3.500" fill="#8CA3A8"/></svg>+1</p>' : ''} ${unlocked ? `<div class="opened"><span>${icon('book')}Sheeko</span><span>${icon('play')}Ciyaar</span></div>` : ''}<p class="caption"></p><button class="go" aria-label="Sii wad">${icon('play')}</button></div>`);
  st.confetti(40); fx.win(); $('.go', app).onclick = () => { fx.tap(); back(); };
  quiet((async () => { for (let i = 0; i < s; i++) { await st.sleep(380); $$('.stars3 .star', app)[i].classList.add('on', 'pop'); fx.count(i * 4); } await st.say(line); })());
}

// ---------------------------------------------------------------- the end of the journey: Soomi finds Hooyo
function home() {
  const st = screen('finale', `${scene('nature', { landmark: false })}<div class="prize"><div class="meeting">${mother()}${camel('kid walk')}</div><p class="caption"></p><div class="row10">${UNITS.map((u) => `<div class="sticker">${landmark(u.id)}</div>`).join('')}</div><button class="go" aria-label="Sii wad">${icon('play')}</button></div>`);
  $('.go', app).onclick = () => { fx.tap(); map(); };
  quiet((async () => {
    await st.sleep(1900); const kid = $('.kid', app), mum = $('.mother', app); kid.classList.remove('walk');
    await st.say(TALE.mumYes); kid.classList.add('happy'); mum.classList.add('happy'); st.confetti(60); fx.win(); await st.sleep(700);
    await st.say(TALE.love); await st.sleep(500); st.confetti(60); await st.say(SAY.home);
  })());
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
// The browser offers this when the app can be installed with one button.
let offer = null;
addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); offer = e; $('#install')?.removeAttribute('hidden'); });
addEventListener('appinstalled', () => { offer = null; $('#install')?.setAttribute('hidden', ''); });
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const installPanel = () => (native || installed() ? '' : `<section class="panel guide-in"><h3>Put it on your home screen</h3><p>It then opens like any other app and works without internet.</p>
  <button class="solid" id="install" ${offer ? '' : 'hidden'}>Install now</button>
  <dl><dt>iPhone or iPad</dt><dd>Open this page in Safari, tap Share, then “Add to Home Screen”.</dd><dt>Android</dt><dd>Open this page in Chrome, tap the ⋮ menu, then “Install app” or “Add to Home screen”.</dd><dt>Computer</dt><dd>In Chrome or Edge, press the install icon at the right end of the address bar.</dd></dl></section>`);
const wireInstall = () => { const b = $('#install'); if (b) b.onclick = async () => { const o = offer; if (!o) return; offer = null; o.prompt(); const r = await o.userChoice; if (r.outcome === 'accepted') b.hidden = true; }; };

// What the app is, for a parent or teacher. Open to everyone, because nothing can be changed here.
function about() {
  const words = UNITS.filter((u) => !u.letters).reduce((n, u) => n + u.words.length, 0), lessons = UNITS.reduce((n, u) => n + u.lessons.length, 0);
  screen('parent about', `<header class="top"><button class="round home" data-go="start" aria-label="Back">${icon('home')}</button><h2>For parents</h2></header><div class="scroll">
    <section class="panel lead"><div class="pose">${camel()}</div><div><h3>${APP_NAME} teaches Somali to children aged 4 to 7</h3><p>A baby camel is looking for his mother. The child helps him travel through ten places, and learns new Somali words in each one. A child who can't read yet can play too.</p></div></section>
    <section class="panel"><h3>What your child learns</h3><div class="topics">${UNITS.map((u) => `<div>${landmark(u.id)}<b>${cap(u.so)}</b><small>${u.en}</small></div>`).join('')}</div>
      <p>The 26 letters of the Somali alphabet and ${words} everyday words, in ${lessons} short lessons and ${UNITS.length} tests. Children learn to understand spoken words, recognise letters and written words, and use a word in a simple sentence such as “Kani waa libaax” (This is a lion).</p></section>
    <section class="panel"><h3>How it works</h3><ol><li><b>Letters first.</b> Soomi shows each letter on a blackboard and says it slowly. At the end, the child finds the letters.</li><li><b>Then the child chooses.</b> Sheeko is a story to take part in. Ciyaar is a game, and it's different in every place.</li><li><b>A small test</b> opens the next place. Wrong answers are never punished, and the child can always try again.</li></ol><p>One lesson a day is enough. A lesson each day keeps the streak, and every third day earns a hint for the tests.</p></section>
    <section class="panel signs"><h3>What the signs mean</h3><p>${FLAME}<span><b>Days in a row.</b> One finished lesson a day keeps the flame going.</span></p><p>${icon('cards')}<span><b>Ku celi.</b> A short review of words the child already learned.</span></p><p>${STAR(true)}<span><b>Xiddigo.</b> Stickers, stars and all the learned words.</span></p><p>${icon('parent')}<span><b>Waalid.</b> Progress and settings, for grown-ups.</span></p><p>${BULB}<span><b>Hint.</b> In a test, it takes away one wrong answer.</span></p></section>
    ${installPanel()}
    <section class="panel"><h3>Privacy</h3><p>There is no account, no advertising and no tracking. The app never asks for a name, a photo or the microphone. Progress is saved only on this device, so it doesn't move to another one, and clearing the browser's data deletes it.${native ? '' : " The company that hosts the website can see visitors' internet addresses, as with any website."}</p></section>
    <section class="panel"><h3>Settings and progress</h3><p>Start the app and tap “Waalid” at the bottom right of the map. A small sum keeps children out.</p></section></div>`);
  wireInstall();
}

function parent() {
  const s = store.s, hard = Object.entries(s.miss).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([id]) => UNITS.flatMap((u) => u.words).find((w) => w.id === id)).filter(Boolean);
  const sw = (k, t, d) => `<label class="sw"><span><b>${t}</b><small>${d}</small></span><input type="checkbox" data-k="${k}" ${s.set[k] ? 'checked' : ''}><i></i></label>`;
  screen('parent', `<header class="top">${homeBtn}<h2>Parent page</h2></header><div class="scroll"><section class="panel facts"><div><b>${store.knownWords().length}</b>words and letters</div><div><b>${store.stars()}</b>stars</div><div><b>${store.streakNow()}</b>day streak</div><div><b>${s.hints}</b>hints saved</div></section>
    <section class="panel"><h3>Progress</h3>${UNITS.map((u) => { const d = u.lessons.filter((_, i) => store.lessonDone(u.id, i)).length + (store.testStars(u.id) ? 1 : 0), t = u.lessons.length + 1; return `<div class="prog"><span>${cap(u.so)}<small>${u.en}</small></span><div class="bar"><i style="width:${(d / t) * 100}%"></i></div><small>${d}/${t}</small></div>`; }).join('')}</section>
    <section class="panel"><h3>Children on this device</h3><p>Each child has a picture and separate progress. No names are needed.</p><div class="kids">${store.kids().map((k) => face(k, `data-kid="${k}"`, k === store.kid() ? 'on' : '')).join('')}${store.kids().length < ANIMALS.length ? '<button class="face add" id="addkid" aria-label="Add a child">+</button>' : ''}</div><div class="kids" id="pickkid" hidden></div>${store.kids().length > 1 ? '<button class="plain" id="dropkid">Remove the selected child</button>' : ''}</section>
    ${hard.length ? `<section class="panel"><h3>Practise these together</h3><div class="words">${hard.map((w) => `<button>${w.isLetter ? `<b class="glyph">${w.up}</b>` : pic(w.id)}<em>${w.so}</em><small>${w.en}</small></button>`).join('')}</div></section>` : ''}
    <section class="panel"><h3>Settings</h3>${sw('slow', 'Slower voice', 'Speaks every word and sentence more slowly')}${sw('fx', 'Sound effects', 'Soft sounds for taps and right answers')}${sw('english', 'Show English', 'Adds the English meaning on the map and in the word album')}${sw('unlock', 'Open every place', 'For adults who want to look around. Turn it off for the child')}
      <button class="plain" id="reset">Start again from zero</button></section>
    ${installPanel()}
    <section class="panel note"><h3>About</h3><p>No account, no ads and no tracking. Progress is saved on this device only. If a day is missed the streak starts again, but the hints stay.</p>${voiceInfo.clips < voiceInfo.total ? `<p>${voiceInfo.total - voiceInfo.clips} spoken lines are still missing, so they show as text.${voiceInfo.browserVoice ? ' This browser\'s own Somali voice reads them.' : ''}</p>` : ''}</section></div>`);
  $$('[data-k]', app).forEach((x) => { x.onchange = () => store.setting(x.dataset.k, x.checked); });
  wireInstall();
  $$('[data-kid]', app).forEach((b) => { b.onclick = () => { store.useKid(b.dataset.kid); parent(); }; });
  if ($('#addkid')) $('#addkid').onclick = () => { const box = $('#pickkid'); box.hidden = !box.hidden; box.innerHTML = ANIMALS.filter((a) => !store.kids().includes(a)).map((a) => face(a, `data-new="${a}"`)).join(''); $$('[data-new]', box).forEach((b) => { b.onclick = () => { store.addKid(b.dataset.new); parent(); }; }); };
  let sure = false; if ($('#dropkid')) $('#dropkid').onclick = (e) => { if (!sure) { sure = true; e.target.textContent = 'Tap again to delete this child and all their progress'; e.target.classList.add('warn'); return; } store.dropKid(store.kid()); parent(); };
  let armed = false; $('#reset').onclick = (e) => { if (!armed) { armed = true; e.target.textContent = 'Tap again to delete all progress'; e.target.classList.add('warn'); return; } store.reset(); start(); };
}

const ROUTES = { map: () => map(), album, gate, about, start };
// The back button of a phone or browser goes one screen back. On the first screen it leaves the app.
// Android's back button in the store app: true when there was a screen to go back to
window.nirigBack = () => { if (app.classList.contains('start')) return false; const h = $('.home', app); if (h) h.click(); else start(); return true; };
addEventListener('popstate', () => { if (app.className === 'start') return; const h = $('.home', app); if (h) { history.pushState({ inside: true }, ''); h.click(); } else start(); });
// Keyboard, for computers: Escape goes back, the arrows walk along the map, and Space or Enter does the one thing to do.
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { $('.home', app)?.click(); return; }
  const j = $('.journey', app);
  if (j && /^Arrow/.test(e.key)) { j.page(e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1); e.preventDefault(); return; }
  if ((e.key === ' ' || e.key === 'Enter') && !e.repeat && (document.activeElement === document.body || !document.activeElement)) {
    const one = $$('.tappable', app); const b = one.length ? one[0] : $('.go, .next, .spot.now .place', app); if (b) { e.preventDefault(); b.click(); }
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
const loaded = loadManifest(); start();
let again = false; try { again = !!sessionStorage.getItem('updated'); sessionStorage.removeItem('updated'); } catch { /* no storage */ }
if (!again) intro(app); // not a second time when the page only reloads itself for an update
await loaded;
window.__app = { store, map, unit, lesson, exam, album, parent, about, home, start, UNITS, stage: () => stage };
// A new version is ready: show it at once, but only on the first screen, never in the middle of a lesson.
if ('serviceWorker' in navigator && navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { if (app.classList.contains('start')) { try { sessionStorage.setItem('updated', '1'); } catch { /* no storage */ } location.reload(); } }, { once: true });
if (!native && 'serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then((r) => r.active.postMessage('sounds')).catch(() => {});
