// Sheeko: a short story per lesson. The child's taps decide who walks into the picture.
import { el, shuffle, others, $ } from './lib.js';
import { pic } from './art.js';
import { SAY, eitherLine, wordLine } from './content.js';
import { fx } from './audio.js';
import { tale } from './tale.js';

const MOVE = { libaax: 'sleep', yaxaas: 'sleep', shimbir: 'fly', balanbaalis: 'fly', kalluun: 'swim', mas: 'wiggle', faras: 'run', ey: 'run', wiil: 'run', digaagad: 'run', daanyeer: 'jump', bakayle: 'jump', ilmo: 'wiggle', daruur: 'fly', dabayl: 'fly', dayax: 'glowy', qorrax: 'glowy', dab: 'glowy', xiddig: 'glowy', nal: 'glowy', hillaac: 'glowy' };
const card = (w) => el(`<button class="card" data-id="${w.id}">${pic(w.id)}</button>`);

export async function story(st, unit, lesson, box) {
  if (lesson.tale) { await tale(st, box); return; }
  const ws = lesson.words;
  box.innerHTML = '<div class="cast"></div><div class="choices"></div>';
  const cast = $('.cast', box), choices = $('.choices', box);
  const total = ws.length + 4; let done = 0;
  const step = () => st.progress(++done / total);

  const actor = (w) => {
    const a = el(`<button class="actor ${MOVE[w.id] || ''}" data-id="${w.id}"><span class="art">${pic(w.id)}</span><em>${w.so}</em></button>`);
    cast.append(a); return a;
  };
  await st.say(lesson.intro); await st.sleep(350);

  for (let i = 0; i < ws.length; i++) {
    const w = ws[i];
    const opts = shuffle([w, ...others(ws, w, i === 0 ? 1 : 2)]);
    const items = opts.map((x) => ({ w: x, node: card(x) }));
    choices.replaceChildren(...items.map((x) => x.node));
    const ask = async () => { await st.say(lesson.lines[i], w.so); await st.name(w); };
    st.ask(ask).catch(() => {});
    const { item } = await st.find(items, { w }, { askAgain: ask, onWrong: async () => {} });
    items.filter((x) => x !== item).forEach((x) => x.node.classList.add('fade'));
    const a = actor(w); a.style.visibility = 'hidden';
    await st.fly(item.node, a, { scale: 0.75 }); a.style.visibility = ''; a.classList.add('enter'); st.cheer(); fx.good();
    await st.say(lesson.lines[i], w.so);
    step(); await st.sleep(350);

    // The child chooses a friend who stays beside Nirig for the rest of the story.
    if (i === 1) {
      const two = [ws[0], ws[1]].map((x) => ({ w: x, node: card(x) }));
      two.forEach((x) => x.node.classList.add('big')); choices.replaceChildren(...two.map((x) => x.node));
      const chosen = await new Promise((res, rej) => {
        st.cleanups.push(() => rej(new Error('gone')));
        two.forEach((x) => { x.node.onclick = () => { fx.pop(); res(x); }; });
        st.ask(async () => { await st.say(SAY.choose); await st.say(eitherLine(ws[0], ws[1])); }).catch(() => {});
      }).catch(() => { st.check(); });
      st.settle(); two.filter((x) => x !== chosen).forEach((x) => x.node.classList.add('fade'));
      cast.querySelectorAll('.friend').forEach((x) => x.classList.remove('friend'));
      cast.querySelector(`[data-id="${chosen.w.id}"]`).classList.add('friend');
      chosen.node.classList.add('loved'); await st.name(chosen.w); step(); await st.sleep(300);
    }
  }
  // Who was that? Three quick ones from inside the story picture.
  choices.replaceChildren(); cast.classList.add('recall');
  for (const w of shuffle(ws).slice(0, 3)) {
    const items = ws.map((x) => ({ w: x, node: cast.querySelector(`[data-id="${x.id}"]`) }));
    const ask = async () => { st.caption(wordLine(w)); await st.name(w); };
    st.ask(ask).catch(() => {});
    const { item } = await st.find(items, { w }, { askAgain: ask });
    item.node.classList.add('found'); await st.praise(); item.node.classList.remove('found'); step();
  }
  st.confetti(); await st.say(lesson.end); await st.sleep(500);
}
