// Ciyaar: ten different games, one for every place on the journey.
import { el, shuffle, others, $, $$, draggable, Gone } from './lib.js';
import { pic, datePic } from './art.js';
import { fx } from './audio.js';
import { STROKES } from './strokes.js';
import { SPOTS, VIEW, bodyFig } from './bodyfig.js';
import { ALL_WORDS, GIFTS, ORDER_PAIRS, cap, mixLine, orderLine, sentence, wordLine } from './content.js';

const go = (p) => p.catch((e) => { if (!(e instanceof Gone)) console.error(e); });
const steps = (st, total) => { let n = 0; return () => st.progress(++n / total); };
const once = (st, node) => new Promise((res, rej) => { st.cleanups.push(() => rej(new Gone())); node.onclick = () => { node.onclick = null; res(); }; });

// ---- 1. Letters: trace the letter in the sand ----------------------------------
async function trace(st, u, l, box) {
  const ws = l.words, tick = steps(st, ws.length + 3);
  await st.say(l.intro);
  for (const w of ws) {
    const chars = [...w.up], two = chars.length > 1, W = two ? 210 : 120;
    box.innerHTML = `<div class="sand ${two ? 'wide' : ''}"><svg viewBox="-10 -10 ${W} 120"><g class="grooves"></g><g class="ink"></g><g class="dots"></g><circle class="lead" r="6.500"/></svg><div class="reveal">${pic(w.word.id)}<em>${w.word.so}</em></div></div>`;
    const svg = $('svg', box), ns = 'http://www.w3.org/2000/svg';
    const paths = chars.flatMap((c, i) => STROKES[c].map((d) => ({ d, dx: i * 100 * (two ? .96 : 1) })));
    const mk = (g, d, dx) => { const p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); p.setAttribute('transform', `translate(${dx})`); $(g, svg).append(p); return p; };
    paths.forEach((p) => mk('.grooves', p.d, p.dx));
    const lead = $('.lead', svg);
    const ask = async () => { await st.say(u.how); await st.letter(w); };
    go(st.ask(ask));
    for (const p of paths) {
      const ink = mk('.ink', p.d, p.dx), len = ink.getTotalLength();
      ink.style.strokeDasharray = `0 ${len + 5}`;
      let at = 0; const pt = (k) => { const q = ink.getPointAtLength(k); return [q.x + p.dx, q.y]; };
      const place = () => { const [x, y] = pt(at); lead.setAttribute('cx', x); lead.setAttribute('cy', y); };
      const dots = $('.dots', svg); dots.innerHTML = '';
      for (let k = 14; k < len; k += 13) { const [x, y] = pt(k); dots.innerHTML += `<circle cx="${x}" cy="${y}" r="1.700"/>`; }
      place();
      await new Promise((res, rej) => {
        st.cleanups.push(() => rej(new Gone())); let down = false;
        const pos = (e) => { const m = svg.getScreenCTM().inverse(); return [e.clientX * m.a + m.e, e.clientY * m.d + m.f]; };
        const move = (e) => {
          if (!down) return; st.arm(); const [x, y] = pos(e); let best = at;
          for (let k = at; k <= Math.min(len, at + 24); k += 1.5) { const [a, b] = pt(k); if (Math.hypot(a - x, b - y) < 13) best = k; }
          if (best > at) { at = best; ink.style.strokeDasharray = `${at} ${len + 5}`; place(); if (Math.random() < .25) fx.splash(); }
          if (at > len - 5) { svg.onpointerdown = svg.onpointermove = null; ink.style.strokeDasharray = 'none'; fx.pop(); res(); }
        };
        svg.onpointerdown = (e) => { down = true; svg.setPointerCapture?.(e.pointerId); move(e); }; svg.onpointermove = move; svg.onpointerup = svg.onpointercancel = () => { down = false; };
      });
    }
    st.settle(); lead.remove(); $('.dots', svg).innerHTML = ''; $('.sand', box).classList.add('done'); st.cheer(); fx.good();
    st.caption(`${w.up}  ${w.word.so}`, w.up); await st.letter(w); await st.say(wordLine(w.word), w.word.so); await st.sleep(500); tick();
  }
  for (const w of shuffle(ws).slice(0, 3)) {
    box.innerHTML = '<div class="row stones"></div>';
    const items = shuffle([w, ...others(ws, w, 2)]).map((x) => ({ w: x, node: el(`<button class="stone"><b>${x.up}</b></button>`) }));
    $('.row', box).append(...items.map((x) => x.node));
    const ask = async () => { await st.say(l.lines[0]); await st.letter(w); };
    go(st.ask(ask)); const { item } = await st.find(items, { w }, { askAgain: ask }); item.node.classList.add('found'); await st.praise(); tick();
  }
}

// ---- 2. Animals: hide and seek --------------------------------------------------
const BUSH = '<svg viewBox="0 0 120 80"><path d="M6 78 C-4 50 18 38 28 44 C30 16 62 10 70 32 C88 16 114 34 106 54 C118 60 118 72 114 78Z" fill="#7FB98A"/><path d="M20 78 C16 62 32 54 42 62 C50 46 74 50 76 64 C90 58 100 68 98 78Z" fill="#69A777"/></svg>';
const HILLROCK = '<svg viewBox="0 0 120 80"><path d="M4 78 Q10 30 42 28 Q60 12 84 32 Q112 40 116 78Z" fill="#CDB79A"/><path d="M42 28 Q60 12 84 32 Q66 34 60 50 Q50 36 42 28Z" fill="#DFCDB4"/></svg>';
async function seek(st, u, l, box) {
  const ws = l.words, tick = steps(st, ws.length * 2);
  box.innerHTML = '<div class="hides"></div><div class="pen"></div>';
  const area = $('.hides', box), pen = $('.pen', box);
  await st.say(u.how);
  for (let round = 0; round < 2; round++) {
    pen.innerHTML = '';
    for (const w of round ? shuffle(ws) : ws) {
      const opts = shuffle([w, ...others(ws, w, round ? 4 : 2)]);
      area.className = `hides n${opts.length}`;
      const items = opts.map((x, i) => ({ w: x, node: el(`<button class="hide" style="--d:${i * .35}s"><span class="who">${pic(x.id)}</span><span class="front">${i % 2 ? HILLROCK : BUSH}</span></button>`) }));
      area.replaceChildren(...items.map((x) => x.node));
      const ask = () => st.say(u.ask(w), w.so); go(st.ask(ask));
      const peek = async (x) => { x.node.classList.add('peek'); setTimeout(() => x.node.classList.remove('peek'), 1500); };
      const { item } = await st.find(items, { w }, { askAgain: ask, onWrong: peek });
      item.node.classList.add('out'); st.cheer(); fx.good(); await st.say(sentence(u, w), w.so);
      const slot = el(`<span class="penned">${pic(w.id)}</span>`); slot.style.visibility = 'hidden'; pen.append(slot);
      await st.fly($('.who', item.node), slot, { scale: .5 }); slot.style.visibility = ''; tick(); await st.sleep(200);
    }
  }
}

// ---- 3. Colors: mix the paint and weave the rug -----------------------------------
async function weave(st, u, l, box) {
  const ws = l.words, mixes = ws.filter((w) => w.mix), tick = steps(st, ws.length * 2 + mixes.length);
  box.innerHTML = '<div class="loom"><div class="rug"></div></div><div class="pots"></div>';
  const rug = $('.rug', box), pots = $('.pots', box);
  await st.say(u.how);
  const potNode = (w) => el(`<button class="pot ${w.color ? '' : 'motif'}">${pic(w.id)}</button>`);
  const mixIt = async (w) => {
    const [a, b] = w.mix.map((id) => ALL_WORDS.get(id));
    pots.innerHTML = ''; const bowl = el('<div class="bowl"><i></i></div>'); const na = potNode(a), nb = potNode(b); pots.append(na, bowl, nb);
    st.ask(() => st.say(mixLine(a, b), a.so)).catch(() => {});
    let first = null;
    await Promise.all([[na, a], [nb, b]].map(async ([n, x]) => { n.classList.add('glow'); await once(st, n); n.classList.remove('glow'); fx.pop(); await st.fly(n, bowl, { scale: .3 }); const i = $('i', bowl); if (!first) { first = x; i.style.background = x.color; i.classList.add('half'); } }));
    const i = $('i', bowl); i.className = 'full'; i.style.background = w.color; st.settle(); fx.good(); await st.sleep(300); await st.say(sentence(u, w), w.so); tick(); await st.sleep(300);
  };
  for (let round = 0; round < 2; round++) for (const w of round ? shuffle(ws) : ws) {
    if (!round && w.mix) await mixIt(w);
    const items = shuffle([w, ...others(ws, w, round ? 3 : 1)]).map((x) => ({ w: x, node: potNode(x) }));
    pots.replaceChildren(...items.map((x) => x.node));
    const ask = () => st.say(u.ask(w), w.so); go(st.ask(ask));
    items.forEach((x) => draggable(x.node, { zone: () => [rug], onDrop: () => x.node.click() }));
    const { item } = await st.find(items, { w }, { askAgain: ask });
    const band = el(`<div class="band ${w.color ? '' : 'motifs'}" style="${w.color ? `background-color:${w.color}` : ''}">${w.color ? '' : pic(w.id).repeat(7)}</div>`);
    await st.fly(item.node, rug, { scale: .3 }); rug.prepend(band); st.cheer(); fx.good(); await st.say(sentence(u, w), w.so); tick();
  }
  rug.classList.add('finished'); await st.sleep(900);
}

// ---- 4. Family: knock on the doors, then bring the presents ------------------------
async function doors(st, u, l, box) {
  const ws = shuffle(l.words), tick = steps(st, ws.length * 2);
  box.innerHTML = '<div class="street"></div><div class="tray"></div>';
  const street = $('.street', box), tray = $('.tray', box);
  const items = ws.map((w, i) => ({ w, node: el(`<button class="house h${i}"><span class="roof"></span><span class="room">${pic(w.id)}</span><span class="door"><i></i></span><em></em></button>`) }));
  street.append(...items.map((x) => x.node));
  st.glow = () => items.find((x) => !x.node.classList.contains('open'))?.node.classList.add('glow');
  go(st.ask(() => st.say(u.how)));
  await new Promise((res, rej) => {
    st.cleanups.push(() => rej(new Gone())); let left = items.length, busy = false;
    items.forEach((x) => { x.node.onclick = async () => { if (busy || !st.alive) return; busy = true; st.arm(); x.node.classList.remove('glow'); st.turn++; try {
      if (!x.node.classList.contains('open')) { fx.knock(); x.node.classList.add('knock'); await st.sleep(420); x.node.classList.remove('knock'); x.node.classList.add('open'); $('em', x.node).textContent = x.w.so; left--; tick(); }
      await st.say(sentence(u, x.w), x.w.so); if (!left) res();
    } catch (e) { if (!(e instanceof Gone)) throw e; } finally { busy = false; if (!left) res(); } }; });
  });
  st.settle();
  for (const w of shuffle(l.words)) {
    const [gid, gso] = GIFTS[l.words.indexOf(w)];
    const gift = el(`<button class="gift">${pic(gid)}</button>`); tray.replaceChildren(gift);
    const ask = () => st.say(u.ask(w, gso), w.def); go(st.ask(ask));
    draggable(gift, { zone: () => items.map((x) => x.node), onDrop: (z) => z.click() });
    gift.onclick = () => { fx.tap(); go(ask()); };
    const { item } = await st.find(items, { w }, { askAgain: ask });
    await st.fly(gift, $('.room', item.node), { scale: .45, hide: true }); item.node.classList.add('thanks'); await st.praise(); item.node.classList.remove('thanks'); tick();
  }
}

// ---- 5. Food: run the market stall ---------------------------------------------------
const CUSTOMERS = ['hooyo', 'wiil', 'awoowe', 'gabar', 'aabbe', 'ayeeyo', 'nin', 'habaryar'];
async function market(st, u, l, box) {
  const ws = l.words, tick = steps(st, ws.length + 4);
  box.innerHTML = '<div class="client"></div><div class="counter"><div class="awning"></div><div class="goods"></div></div>';
  const client = $('.client', box), goods = $('.goods', box);
  const items = shuffle(ws).map((w) => ({ w, node: el(`<button class="good">${pic(w.id)}</button>`) }));
  goods.append(...items.map((x) => x.node));
  await st.say(u.how);
  const serve = async (who, wants, line) => {
    client.innerHTML = `<div class="person in">${pic(who)}</div><div class="order">${wants.map((w) => `<span class="want" data-id="${w.id}"></span>`).join('')}</div>`;
    await st.sleep(500); let left = [...wants];
    while (left.length) {
      const head = left[0]; const ask = () => st.say(line, head.so); go(st.ask(ask));
      // with two things on the list, either may come first
      const w = await new Promise((res, rej) => {
        st.cleanups.push(() => rej(new Gone())); let miss = 0, busy = false; st.glow = () => items.find((x) => x.w === left[0]).node.classList.add('glow');
        items.forEach((x) => { x.node.onclick = async () => {
          st.arm(); if (left.includes(x.w)) { items.forEach((y) => { y.node.onclick = null; y.node.classList.remove('glow'); }); res(x); return; }
          if (busy) return; busy = true; miss++; st.misses++; fx.soft(); x.node.classList.remove('wobble'); void x.node.offsetWidth; x.node.classList.add('wobble');
          try { await st.name(x.w); if (miss > 1) st.glow(); await ask(); } catch (e) { if (!(e instanceof Gone)) throw e; } finally { busy = false; }
        }; draggable(x.node, { zone: () => [client], onDrop: () => x.node.click() }); });
      });
      st.settle(); left = left.filter((x) => x !== w.w); const slot = $(`.want[data-id="${w.w.id}"]`, client);
      const copy = el(`<span class="good copy">${pic(w.w.id)}</span>`); const r = w.node.getBoundingClientRect(); copy.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; st.root.append(copy);
      try { await st.fly(copy, slot, { scale: .7 }); } finally { copy.remove(); } slot.innerHTML = pic(w.w.id); fx.pop(); await st.name(w.w);
    }
    $('.person', client).classList.add('glad'); await st.praise(); tick(); $('.person', client).className = 'person away'; await st.sleep(450);
  };
  const people = shuffle(CUSTOMERS); let c = 0;
  for (const w of ws) await serve(people[c++ % people.length], [w], u.ask(w));
  for (const [a, b] of shuffle(ORDER_PAIRS).slice(0, 4)) await serve(people[c++ % people.length], [ws[a], ws[b]], orderLine(ws[a], ws[b]));
}

// ---- 6. Numbers: count dates into the basket ------------------------------------------
async function count(st, u, l, box) {
  const ws = l.words, all = u.words, tick = steps(st, ws.length + 3);
  await st.say(u.how);
  for (const w of ws) {
    const start = w.n > 10 ? 10 : 0; let n = start;
    box.innerHTML = `<div class="tally"><b>${w.n}</b></div><div class="basket">${Array.from({ length: Math.ceil(w.n / 10) * 10 }, () => '<i></i>').join('')}</div><div class="datebar"><button class="datepile" aria-label="timir">${datePic().repeat(6)}</button><button class="ok" aria-label="✓"><svg viewBox="0 0 100 100"><path d="M20 54 L42 76 L82 28"/></svg></button></div>`;
    const cells = $$('.basket i', box), pile = $('.datepile', box), ok = $('.ok', box);
    const draw = () => { cells.forEach((c, i) => { const on = i < n; if (on && !c.firstChild) c.innerHTML = datePic(); if (!on) c.innerHTML = ''; }); ok.classList.toggle('ready', n > start); }; draw();
    const ask = () => st.say(u.ask(w), w.so); st.glow = () => pile.classList.add('glow'); go(st.ask(ask));
    await new Promise((res, rej) => {
      st.cleanups.push(() => rej(new Gone())); let miss = 0;
      const add = () => { if (n >= cells.length) return; st.arm(); pile.classList.remove('glow'); n++; st.turn++; draw(); fx.count(n); st.caption(cap(all[n - 1].so)); go(st.name(all[n - 1])); };
      pile.onclick = add; $('.basket', box).onclick = () => { if (n > start) { n--; draw(); fx.tap(); } };
      ok.onclick = async () => { if (n === start) return; st.arm(); if (n === w.n) { pile.onclick = ok.onclick = $('.basket', box).onclick = null; st.settle(); res(); return; }
        miss++; st.misses++; fx.soft(); $('.basket', box).classList.remove('wobble'); void box.offsetWidth; $('.basket', box).classList.add('wobble'); if (miss > 1 && n < w.n) pile.classList.add('glow'); st.turn++; go(st.name(all[n - 1]).then(ask)); };
    });
    fx.good(); st.cheer(); $('.basket', box).classList.add('full'); await st.say(sentence(u, w), w.so); await st.sleep(300); tick();
  }
  for (const w of shuffle(ws).slice(0, 3)) {
    box.innerHTML = '<div class="row"></div>'; const items = shuffle([w, ...others(ws, w, 2)]).map((x) => ({ w: x, node: el(`<button class="card">${pic(x.id)}</button>`) }));
    $('.row', box).append(...items.map((x) => x.node)); const ask = async () => { st.caption('?'); await st.name(w); }; go(st.ask(ask));
    const { item } = await st.find(items, { w }, { askAgain: ask }); item.node.classList.add('found'); await st.praise(); tick();
  }
}

// ---- 7. Body: wash off the mud ----------------------------------------------------------
async function wash(st, u, l, box) {
  const ws = l.words, tick = steps(st, ws.length * 2);
  const [vx, vy, vw, vh] = VIEW[l.index + 1];
  const mud = (w) => { const [x, y, r] = SPOTS[w.id]; const k = Math.max(r, 24); return `<g class="mud" data-id="${w.id}" transform="translate(${x} ${y})"><path transform="scale(${k / 40})" d="M-34 -8 C-40 -34 -8 -42 4 -32 C24 -44 44 -18 34 0 C46 20 20 42 2 32 C-18 46 -44 24 -34 -8Z" fill="#7A5638" opacity=".88"/><circle r="${k * .22}" cx="${-k * .3}" cy="${-k * .2}" fill="#94704F"/><circle r="${k * .14}" cx="${k * .35}" cy="${k * .25}" fill="#94704F"/></g>`; };
  box.innerHTML = `<div class="bath"><svg viewBox="${vx} ${vy} ${vw} ${vh}">${bodyFig()}<g class="muds">${ws.map(mud).join('')}</g><g class="foam"></g><g class="targets"></g></svg></div>`;
  const svg = $('svg', box), foam = $('.foam', svg), ns = 'http://www.w3.org/2000/svg';
  const pos = (e) => { const m = svg.getScreenCTM().inverse(); return [e.clientX * m.a + m.e, e.clientY * m.d + m.f]; };
  const near = (x, y) => { let best = null, bd = 1e9; ws.forEach((w) => { const [a, b, r] = SPOTS[w.id]; const d = Math.hypot(a - x, b - y) / Math.max(r, 26); if (d < bd) { bd = d; best = w; } }); return bd < 1.35 ? best : null; };
  const bubble = (x, y) => { const c = document.createElementNS(ns, 'circle'); c.setAttribute('cx', x + (Math.random() - .5) * 46); c.setAttribute('cy', y + (Math.random() - .5) * 46); c.setAttribute('r', 5 + Math.random() * 11); foam.append(c); setTimeout(() => c.remove(), 1300); };
  await st.say(u.how);
  for (const w of ws) {
    const ask = () => st.say(u.ask(w), w.def); const m = $(`.mud[data-id="${w.id}"]`, svg);
    st.glow = () => m.classList.add('glowmud'); go(st.ask(ask));
    await new Promise((res, rej) => {
      st.cleanups.push(() => rej(new Gone())); let down = false, clean = 0, miss = 0, busy = false;
      const scrub = (e, start) => {
        if (!down) return; st.arm(); const [x, y] = pos(e), hit = near(x, y); if (!hit) return;
        if (hit === w) { clean += start ? 3 : 1; bubble(x, y); if (Math.random() < .3) fx.splash(); m.style.opacity = Math.max(0, 1 - clean / 16); if (clean >= 16) { svg.onpointerdown = svg.onpointermove = null; m.remove(); res(); } } else if (start && !busy) { busy = true; miss++; st.misses++; fx.soft(); go(st.name(hit).then(() => { if (miss > 1) st.glow(); return ask(); }).finally(() => { busy = false; })); }
      };
      svg.onpointerdown = (e) => { down = true; svg.setPointerCapture?.(e.pointerId); scrub(e, true); }; svg.onpointermove = (e) => scrub(e); svg.onpointerup = svg.onpointercancel = () => { down = false; };
    });
    st.settle(); fx.good(); st.cheer(); await st.say(sentence(u, w), w.so); tick(); await st.sleep(200);
  }
  for (const w of shuffle(ws)) {
    const tg = $('.targets', svg); tg.innerHTML = ''; const ask = async () => { st.caption(wordLine(w)); await st.name(w); };
    const items = [...ws].sort((a, b) => SPOTS[b.id][2] - SPOTS[a.id][2]).map((x) => { const [a, b, r] = SPOTS[x.id]; const c = document.createElementNS(ns, 'circle'); c.setAttribute('cx', a); c.setAttribute('cy', b); c.setAttribute('r', Math.max(r, 24)); c.setAttribute('class', 'target'); tg.append(c); return { w: x, node: c }; });
    items.forEach((x) => { Object.defineProperty(x.node, 'offsetWidth', { value: 0, configurable: true }); });
    go(st.ask(ask)); const { item } = await st.find(items, { w }, { askAgain: ask }); item.node.classList.add('hit'); await st.praise(); tick();
  }
}

// ---- 8. Home: find things in the dark with a torch ------------------------------------------
async function torch(st, u, l, box) {
  const ws = l.words, tick = steps(st, ws.length * 2);
  const spots = [[20, 26], [52, 20], [82, 30], [30, 70], [70, 72]];
  box.innerHTML = '<div class="room3"><div class="things"></div><div class="dark"></div></div>';
  const room = $('.room3', box), things = $('.things', box), dark = $('.dark', box);
  const light = (x, y) => { dark.style.setProperty('--x', `${x}px`); dark.style.setProperty('--y', `${y}px`); };
  const r0 = room.getBoundingClientRect(); light(r0.width / 2, r0.height / 2);
  const follow = (e) => { const r = room.getBoundingClientRect(); light(e.clientX - r.left, e.clientY - r.top); };
  room.onpointerdown = follow; room.onpointermove = follow;
  await st.say(u.how);
  for (let round = 0; round < 2; round++) {
    const ps = shuffle(spots); const items = ws.map((w, i) => ({ w, node: el(`<button class="thing" style="left:${ps[i][0]}%;top:${ps[i][1]}%">${pic(w.id)}</button>`) }));
    things.replaceChildren(...items.map((x) => x.node));
    for (const w of round ? shuffle(ws) : ws) {
      const ask = () => st.say(u.ask(w), w.so); go(st.ask(ask));
      const { item } = await st.find(items, { w }, { askAgain: ask }); item.node.classList.add('lit'); fx.good(); st.cheer(); await st.say(sentence(u, w), w.so); tick();
    }
    room.classList.add('on'); await st.sleep(900); if (!round) room.classList.remove('on');
  }
}

// ---- 9. Clothes: catch them on the washing line ------------------------------------------------
async function line(st, u, l, box) {
  const ws = l.words, tick = steps(st, ws.length * 2);
  box.innerHTML = '<div class="rope"><svg class="cord" viewBox="0 0 1000 60" preserveAspectRatio="none"><path d="M0 14 Q500 62 1000 14"/></svg><div class="pegs"></div></div><div class="case"><div class="inside"></div></div>';
  const pegs = $('.pegs', box), inside = $('.inside', box);
  await st.say(u.how);
  for (let round = 0; round < 2; round++) {
    inside.innerHTML = '';
    for (const w of round ? shuffle(ws) : ws) {
      const items = shuffle([w, ...others(ws, w, round ? 3 : 2)]).map((x, i) => ({ w: x, node: el(`<button class="peg" style="--i:${i};animation-delay:${-i * .8}s"><i></i>${pic(x.id)}</button>`) }));
      pegs.replaceChildren(...items.map((x) => x.node)); pegs.classList.remove('blow'); void pegs.offsetWidth; pegs.classList.add('blow');
      const ask = () => st.say(u.ask(w), w.so); go(st.ask(ask));
      items.forEach((x) => draggable(x.node, { zone: () => [$('.case', box)], onDrop: () => x.node.click() }));
      const { item } = await st.find(items, { w }, { askAgain: ask });
      const s = el(`<span>${pic(w.id)}</span>`); s.style.visibility = 'hidden'; inside.append(s); await st.fly(item.node, s, { scale: .5 }); s.style.visibility = ''; fx.good(); st.cheer(); await st.say(sentence(u, w), w.so); tick();
    }
  }
}

// ---- 10. Nature: make the world ---------------------------------------------------------------------
const PLACE = { qorrax: [80, 16, 24], dayax: [18, 15, 17], daruur: [47, 14, 24], roob: [30, 26, 26], dabayl: [68, 38, 24], geed: [20, 62, 34], ubax: [44, 78, 18], caws: [66, 80, 26], caleen: [36, 48, 12], dhagax: [84, 78, 20], webi: [50, 80, 24], buur: [76, 52, 40], lamadegaan: [18, 58, 26], bad: [82, 82, 28], jasiirad: [48, 54, 26], hillaac: [30, 24, 22], baraf: [68, 22, 20], dab: [50, 76, 24], habeen: [20, 60, 22], maalin: [80, 58, 22] };
async function world(st, u, l, box) {
  const ws = l.words, tick = steps(st, ws.length * 2);
  box.innerHTML = '<div class="globe"><svg class="land" viewBox="0 0 400 260" preserveAspectRatio="none"><path d="M0 170 Q100 130 210 168 T400 156 V260 H0Z" fill="#B7DBA9"/><path d="M0 208 Q140 180 260 210 T400 200 V260 H0Z" fill="#9CCB92"/></svg><div class="made"></div><div class="sky-fx"></div></div><div class="orbs"></div>';
  const globe = $('.globe', box), made = $('.made', box), skyfx = $('.sky-fx', box), orbs = $('.orbs', box);
  const effect = (id) => {
    if (id === 'roob') { skyfx.innerHTML = Array.from({ length: 26 }, () => `<i class="drop" style="left:${Math.random() * 100}%;animation-delay:${Math.random()}s"></i>`).join(''); }
    if (id === 'baraf') { skyfx.innerHTML = Array.from({ length: 22 }, () => `<i class="flake" style="left:${Math.random() * 100}%;animation-delay:${Math.random() * 3}s"></i>`).join(''); }
    if (id === 'habeen' || id === 'dayax') globe.classList.add('night'); if (id === 'maalin' || id === 'qorrax') globe.classList.remove('night');
    if (id === 'hillaac') { globe.classList.add('flash'); setTimeout(() => globe.classList.remove('flash'), 900); } if (id === 'dabayl') { globe.classList.add('windy'); setTimeout(() => globe.classList.remove('windy'), 3500); }
  };
  await st.say(u.how);
  for (let round = 0; round < 2; round++) for (const w of round ? shuffle(ws) : ws) {
    const items = shuffle([w, ...others(ws, w, round ? 3 : 1)]).map((x, i) => ({ w: x, node: el(`<button class="orb" style="animation-delay:${-i * .7}s">${pic(x.id)}</button>`) }));
    orbs.replaceChildren(...items.map((x) => x.node));
    const ask = () => st.say(u.ask(w), w.so); go(st.ask(ask));
    items.forEach((x) => draggable(x.node, { zone: () => [globe], onDrop: () => x.node.click() }));
    const { item } = await st.find(items, { w }, { askAgain: ask });
    let m = $(`.made [data-id="${w.id}"]`, box); const [x, y, s] = PLACE[w.id];
    if (!m) { m = el(`<span class="thingy" data-id="${w.id}" style="left:${x}%;top:${y}%;width:${s}%">${pic(w.id)}</span>`); m.style.visibility = 'hidden'; made.append(m); }
    await st.fly(item.node, m, { scale: 1 }); m.style.visibility = ''; m.classList.remove('born'); void m.offsetWidth; m.classList.add('born'); effect(w.id); fx.good(); st.cheer(); await st.say(sentence(u, w), w.so); tick(); await st.sleep(500);
  }
}

export const GAMES = { trace, seek, weave, doors, market, count, wash, torch, line, world };
export async function play(st, unit, lesson, box) { box.className = `box g-${unit.game}`; await GAMES[unit.game](st, unit, lesson, box); st.confetti(); await st.say(lesson.end); await st.sleep(400); }
