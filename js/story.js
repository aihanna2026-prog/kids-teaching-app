// Sheeko: a short story, then a short test on its five words.
import { shuffle } from './lib.js';
import { tale } from './tale.js';
import { chapter } from './chapters.js';
import { test } from './test.js';

export async function story(st, unit, lesson, box) {
  st.range = [0, 0.6]; await (lesson.story ? chapter(st, unit, lesson, box) : tale(st, box));
  st.range = [0.6, 1]; box.className = 'box storytest'; await test(st, shuffle(lesson.words), box, lesson.words);
  st.confetti(); await st.sleep(500);
}
