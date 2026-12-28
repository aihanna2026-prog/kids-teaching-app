// Sheeko: a short story per lesson. The child's taps decide who walks into the picture.
import { el, shuffle, others, $ } from './lib.js';
import { pic } from './art.js';
import { SAY, eitherLine } from './content.js';
import { fx } from './audio.js';
import { tale } from './tale.js';
import { test } from './test.js';

const MOVE = { libaax: 'sleep', yaxaas: 'sleep', shimbir: 'fly', balanbaalis: 'fly', kalluun: 'swim', mas: 'wiggle', faras: 'run', ey: 'run', wiil: 'run', digaagad: 'run', daanyeer: 'jump', bakayle: 'jump', ilmo: 'wiggle', daruur: 'fly', dabayl: 'fly', dayax: 'glowy', qorrax: 'glowy', dab: 'glowy', xiddig: 'glowy', nal: 'glowy', hillaac: 'glowy' };
const card = (w) => el(`<button class="card" data-id="${w.id}">${pic(w.id)}</button>`);

async function cards(st, lesson, box) {
  const ws = lesson.words;
  box.innerHTML = '<div class="cast"></div><div class="choices"></div>';
  const cast = $('.cast', box), choices = $('.choices', box);
  const total = ws.length + 1; let done = 0;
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
}

// After the story, a short test on its five words.
export async function story(st, unit, lesson, box) {
  st.range = [0, 0.6]; await (lesson.tale ? tale(st, box) : cards(st, lesson, box));
  st.range = [0.6, 1]; box.className = 'box storytest'; await test(st, shuffle(lesson.words), box, lesson.words);
  st.confetti(); await st.sleep(500);
}
