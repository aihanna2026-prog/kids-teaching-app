// All Somali content lives in this one file.
// A word is [id, Somali, English, gender, definite form (only where a game line needs it)]
// Gender: m = "kani", f = "tani", p = plural "kuwani".

import { STORIES, storyLines } from './stories.js';

const STORIES_READY = false; // the other stories stay hidden until they have been checked

export const APP_NAME = 'Nirig'; // working title, change it here and in manifest.webmanifest + index.html

const W = (id, so, en, g = 'm', def = null) => ({ id, so, en, g, def });

export const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// ---------------------------------------------------------------- Unit 1
// [letter id, how it is written, example word]
const L = (id, up, w) => ({ id: 'l-' + id, letter: id, up, low: up.toLowerCase(), word: w, so: up, en: 'Letter ' + up, isLetter: true });

export const LETTERS = [
  L('b', 'B', W('baabuur', 'baabuur', 'car')),
  L('t', 'T', W('tufaax', 'tufaax', 'apple')),
  L('j', 'J', W('jiir', 'jiir', 'mouse')),
  L('x', 'X', W('xiddig', 'xiddig', 'star', 'f')),
  L('kh', 'KH', W('khudaar', 'khudaar', 'vegetables', 'f')),
  L('d', 'D', W('dab', 'dab', 'fire')),
  L('r', 'R', W('ri', 'ri', 'goat', 'f')),
  L('s', 'S', W('sac', 'sac', 'cow')),
  L('sh', 'SH', W('shimbir', 'shimbir', 'bird', 'f')),
  L('dh', 'DH', W('dhagax', 'dhagax', 'stone')),
  L('c', 'C', W('cambe', 'cambe', 'mango')),
  L('g', 'G', W('geel', 'geel', 'camel')),
  L('f', 'F', W('faras', 'faras', 'horse')),
  L('q', 'Q', W('qorrax', 'qorrax', 'sun', 'f')),
  L('k', 'K', W('koob', 'koob', 'cup')),
  L('l', 'L', W('libaax', 'libaax', 'lion')),
  L('m', 'M', W('muus', 'muus', 'banana')),
  L('n', 'N', W('nal', 'nal', 'lamp')),
  L('w', 'W', W('wiil', 'wiil', 'boy')),
  L('h', 'H', W('hooyo', 'hooyo', 'mother', 'f')),
  L('y', 'Y', W('yaxaas', 'yaxaas', 'crocodile')),
  L('a', 'A', W('albaab', 'albaab', 'door')),
  L('e', 'E', W('ey', 'ey', 'dog')),
  L('i', 'I', W('il', 'il', 'eye', 'f')),
  L('o', 'O', W('ookiyaale', 'ookiyaale', 'glasses')),
  L('u', 'U', W('ubax', 'ubax', 'flower')),
];

const kani = (w) => ({ m: 'Kani', f: 'Tani', p: 'Kuwani' })[w.g] + ' waa';

// lesson = { words:[5], end } (end is only used in Letters). The stories are in stories.js.
const lesson = (words, end) => ({ words, end });

export const UNITS = [
  {
    id: 'letters', so: 'Xarfaha', en: 'Letters', place: 'Lamadegaanka', letters: true,
    lessons: [[0, 5], [5, 10], [10, 15], [15, 20], [20, 26]].map(([a, b], i) => lesson(LETTERS.slice(a, b),
      ['Waa sax!', 'Shaqo fiican!', 'Aad baad u fiican tahay!', 'Nirig wuu farxay!', 'Xarfihii oo dhan baan barannay!'][i])),
    frame: null,
  },
  {
    id: 'animals', so: 'Xayawaanka', en: 'Animals', place: 'Reer guuraaga', game: 'seek', how: 'Xayawaanku way dhuumanayaan!',
    frame: kani, ask: (w) => `Raadi ${w.so}!`,
    lessons: [
      lesson([W('geel', 'geel', 'camel'), W('sac', 'sac', 'cow'), W('ri', 'ri', 'goat', 'f'), W('dameer', 'dameer', 'donkey'), W('faras', 'faras', 'horse')]),
      lesson([W('libaax', 'libaax', 'lion'), W('shabeel', 'shabeel', 'leopard'), W('maroodi', 'maroodi', 'elephant'), W('geri', 'geri', 'giraffe'), W('daanyeer', 'daanyeer', 'monkey')]),
      lesson([W('bisad', 'bisad', 'cat', 'f'), W('ey', 'ey', 'dog'), W('digaagad', 'digaagad', 'hen', 'f'), W('bakayle', 'bakayle', 'rabbit'), W('jiir', 'jiir', 'mouse')]),
      lesson([W('shimbir', 'shimbir', 'bird', 'f'), W('kalluun', 'kalluun', 'fish'), W('mas', 'mas', 'snake'), W('yaxaas', 'yaxaas', 'crocodile'), W('balanbaalis', 'balanbaalis', 'butterfly', 'f')]),
    ],
  },
  {
    id: 'colors', so: 'Midabada', en: 'Colors', place: 'Teendhada dharka', game: 'weave', how: 'Aan samayno roog!',
    frame: (w) => (w.color ? 'Midabkani waa' : kani(w)), ask: (w) => `Keen ${w.so}!`,
    lessons: [
      lesson([{ ...W('casaan', 'casaan', 'red'), color: '#D9534F' }, { ...W('buluug', 'buluug', 'blue'), color: '#4A8FC7' }, { ...W('jaalle', 'jaalle', 'yellow'), color: '#F2C744' }, { ...W('cagaar', 'cagaar', 'green'), color: '#5FA86B', mix: ['buluug', 'jaalle'] }, { ...W('madow', 'madow', 'black'), color: '#2E3338' }]),
      lesson([{ ...W('caddaan', 'caddaan', 'white'), color: '#FFFFFF' }, { ...W('oranji', 'oranji', 'orange'), color: '#EE9440', mix: ['casaan', 'jaalle'] }, { ...W('bunni', 'bunni', 'brown'), color: '#95694A', mix: ['casaan', 'cagaar'] }, { ...W('basali', 'basali', 'pink'), color: '#EFA0B4', mix: ['casaan', 'caddaan'] }, { ...W('dambasi', 'dambasi', 'grey'), color: '#9BA5AB', mix: ['madow', 'caddaan'] }]),
      lesson([W('goobo', 'goobo', 'circle', 'f'), W('saddexagal', 'saddexagal', 'triangle'), W('labajibbaarane', 'laba jibbaarane', 'square'), W('leydi', 'leydi', 'rectangle'), W('xiddig', 'xiddig', 'star', 'f')]),
      lesson([W('rinji', 'rinji', 'paint'), W('buraash', 'buraash', 'brush'), W('dhibic', 'dhibic', 'dot', 'f'), W('xariiq', 'xariiq', 'line', 'f'), W('qaansoroobaad', 'qaansoroobaad', 'rainbow', 'f')]),
    ],
  },
  {
    id: 'family', so: 'Qoyska', en: 'Family', place: 'Guriga qoyska', game: 'doors', how: 'Albaabka garaac!',
    frame: kani, ask: (w, gift) => `${w.def} sii ${gift}!`,
    lessons: [
      lesson([W('hooyo', 'hooyo', 'mother', 'f', 'Hooyo'), W('aabbe', 'aabbe', 'father', 'm', 'Aabbe'), W('walaal', 'walaal', 'brother', 'm', 'Walaalka'), W('gabar', 'gabar', 'girl', 'f', 'Gabadha'), W('wiil', 'wiil', 'boy', 'm', 'Wiilka')]),
      lesson([W('ayeeyo', 'ayeeyo', 'grandmother', 'f', 'Ayeeyo'), W('awoowe', 'awoowe', 'grandfather', 'm', 'Awoowe'), W('ilmo', 'ilmo', 'baby', 'm', 'Ilmaha'), W('nin', 'nin', 'man', 'm', 'Ninka'), W('naag', 'naag', 'woman', 'f', 'Naagta')]),
      lesson([W('adeer', 'adeer', "father's brother", 'm', 'Adeer'), W('eeddo', 'eeddo', "father's sister", 'f', 'Eeddo'), W('abti', 'abti', "mother's brother", 'm', 'Abti'), W('habaryar', 'habaryar', "mother's sister", 'f', 'Habaryar'), W('saaxiib', 'saaxiib', 'friend', 'm', 'Saaxiibka')]),
      lesson([W('macallin', 'macallin', 'teacher', 'm', 'Macallinka'), W('dhakhtar', 'dhakhtar', 'doctor', 'm', 'Dhakhtarka'), W('beeraley', 'beeraley', 'farmer', 'm', 'Beeraleyga'), W('kalluumayste', 'kalluumayste', 'fisherman', 'm', 'Kalluumaystaha'), W('darawal', 'darawal', 'driver', 'm', 'Darawalka')]),
    ],
  },
  {
    id: 'food', so: 'Cuntada', en: 'Food', place: 'Suuqa', game: 'market', how: 'Suuqa ku soo dhowow!',
    frame: () => 'Waxaan rabaa', ask: (w) => `Waxaan rabaa ${w.so}.`,
    lessons: [
      lesson([W('biyo', 'biyo', 'water', 'p'), W('caano', 'caano', 'milk', 'p'), W('rooti', 'rooti', 'bread'), W('bariis', 'bariis', 'rice'), W('hilib', 'hilib', 'meat')]),
      lesson([W('muus', 'muus', 'banana'), W('tufaax', 'tufaax', 'apple'), W('cambe', 'cambe', 'mango'), W('canab', 'canab', 'grapes'), W('liin', 'liin', 'orange', 'f')]),
      lesson([W('yaanyo', 'yaanyo', 'tomato', 'f'), W('basal', 'basal', 'onion', 'f'), W('baradho', 'baradho', 'potato', 'f'), W('karooto', 'karooto', 'carrot', 'f'), W('qare', 'qare', 'watermelon')]),
      lesson([W('ukun', 'ukun', 'egg', 'f'), W('shaah', 'shaah', 'tea'), W('canjeero', 'canjeero', 'flat pancake', 'f'), W('malab', 'malab', 'honey'), W('timir', 'timir', 'dates', 'f')]),
    ],
  },
  {
    id: 'numbers', so: 'Tirooyinka', en: 'Numbers', place: 'Ceelka', game: 'count', how: 'Aan tirinno timirta!',
    frame: () => 'Tiradani waa', ask: (w) => `Tiri ilaa ${w.so}!`,
    lessons: [
      ['kow', 'laba', 'saddex', 'afar', 'shan'],
      ['lix', 'toddoba', 'siddeed', 'sagaal', 'toban'],
      ['kow iyo toban', 'laba iyo toban', 'saddex iyo toban', 'afar iyo toban', 'shan iyo toban'],
      ['lix iyo toban', 'toddoba iyo toban', 'siddeed iyo toban', 'sagaal iyo toban', 'labaatan'],
    ].map((ws, i) => lesson(
      ws.map((so, k) => ({ ...W('n' + (i * 5 + k + 1), so, String(i * 5 + k + 1), 'f'), n: i * 5 + k + 1 })),
    )),
  },
  {
    id: 'body', so: 'Jirka', en: 'Body', place: 'Webiga', game: 'wash', how: 'Aan maydhanno!',
    frame: kani, ask: (w) => (w.id === 'wadne' ? 'Wadnaha taabo!' : `${w.def} dhaq!`),
    lessons: [
      lesson([W('madax', 'madax', 'head', 'm', 'Madaxa'), W('il', 'il', 'eye', 'f', 'Isha'), W('dheg', 'dheg', 'ear', 'f', 'Dhegta'), W('san', 'san', 'nose', 'm', 'Sanka'), W('af', 'af', 'mouth', 'm', 'Afka')]),
      lesson([W('gacan', 'gacan', 'hand', 'f', 'Gacanta'), W('far', 'far', 'finger', 'f', 'Farta'), W('lug', 'lug', 'leg', 'f', 'Lugta'), W('cag', 'cag', 'foot', 'f', 'Cagta'), W('jilib', 'jilib', 'knee', 'm', 'Jilibka')]),
      lesson([W('timo', 'timo', 'hair', 'p', 'Timaha'), W('ilig', 'ilig', 'tooth', 'm', 'Iligga'), W('carrab', 'carrab', 'tongue', 'm', 'Carrabka'), W('qoor', 'qoor', 'neck', 'f', 'Qoorta'), W('calool', 'calool', 'belly', 'f', 'Caloosha')]),
      lesson([W('garab', 'garab', 'shoulder', 'm', 'Garabka'), W('suxul', 'suxul', 'elbow', 'm', 'Suxulka'), W('dhaban', 'dhaban', 'cheek', 'm', 'Dhabanka'), W('ciddi', 'ciddi', 'fingernail', 'f', 'Ciddida'), W('wadne', 'wadne', 'heart', 'm', 'Wadnaha')]),
    ],
  },
  {
    id: 'home', so: 'Guriga', en: 'Home', place: 'Magaalada', game: 'torch', how: 'Nalkii baa damay!',
    frame: () => 'Waxaan arkaa', ask: (w) => `Raadi ${w.so}!`,
    lessons: [
      lesson([W('guri', 'guri', 'house'), W('albaab', 'albaab', 'door'), W('daaqad', 'daaqad', 'window', 'f'), W('kursi', 'kursi', 'chair'), W('miis', 'miis', 'table')]),
      lesson([W('sariir', 'sariir', 'bed', 'f'), W('barkin', 'barkin', 'pillow', 'f'), W('buste', 'buste', 'blanket'), W('nal', 'nal', 'lamp'), W('fure', 'fure', 'key')]),
      lesson([W('koob', 'koob', 'cup'), W('saxan', 'saxan', 'plate'), W('qaaddo', 'qaaddo', 'spoon', 'f'), W('fargeeto', 'fargeeto', 'fork', 'f'), W('dheri', 'dheri', 'cooking pot')]),
      lesson([W('saacad', 'saacad', 'clock', 'f'), W('buug', 'buug', 'book'), W('qalin', 'qalin', 'pencil'), W('taleefan', 'taleefan', 'telephone'), W('muraayad', 'muraayad', 'mirror', 'f')]),
    ],
  },
  {
    id: 'clothes', so: 'Dharka', en: 'Clothes', place: 'Dukaanka dharka', game: 'line', how: 'Dharka ururi!',
    frame: () => 'Waxaan haystaa', ask: (w) => `Soo qaado ${w.so}!`,
    lessons: [
      lesson([W('shaati', 'shaati', 'shirt'), W('surwaal', 'surwaal', 'trousers'), W('kabo', 'kabo', 'shoes', 'p'), W('koofiyad', 'koofiyad', 'hat', 'f'), W('sigisaan', 'sigisaan', 'socks')]),
      lesson([W('goonno', 'goonno', 'skirt', 'f'), W('dirac', 'dirac', 'dirac dress'), W('guntiino', 'guntiino', 'guntiino wrap', 'f'), W('macawis', 'macawis', 'sarong', 'f'), W('garbasaar', 'garbasaar', 'shawl', 'f')]),
      lesson([W('jaakad', 'jaakad', 'jacket', 'f'), W('funaanad', 'funaanad', 'T-shirt', 'f'), W('suun', 'suun', 'belt'), W('dacas', 'dacas', 'sandals'), W('xijaab', 'xijaab', 'hijab')]),
      lesson([W('boorso', 'boorso', 'bag', 'f'), W('dallad', 'dallad', 'umbrella', 'f'), W('kaatun', 'kaatun', 'ring'), W('silsilad', 'silsilad', 'necklace', 'f'), W('ookiyaale', 'ookiyaale', 'glasses')]),
    ],
  },
  {
    id: 'nature', so: 'Dabeecadda', en: 'Weather and nature', place: 'Buuraha iyo badda', game: 'world', how: 'Aan samayno adduun!',
    frame: () => 'Waxaan arkaa', ask: (w) => `Samee ${w.so}!`,
    lessons: [
      lesson([W('qorrax', 'qorrax', 'sun', 'f'), W('dayax', 'dayax', 'moon'), W('daruur', 'daruur', 'cloud', 'f'), W('roob', 'roob', 'rain'), W('dabayl', 'dabayl', 'wind', 'f')]),
      lesson([W('geed', 'geed', 'tree'), W('ubax', 'ubax', 'flower'), W('caws', 'caws', 'grass'), W('caleen', 'caleen', 'leaf', 'f'), W('dhagax', 'dhagax', 'stone')]),
      lesson([W('webi', 'webi', 'river'), W('buur', 'buur', 'mountain', 'f'), W('lamadegaan', 'lamadegaan', 'desert'), W('bad', 'bad', 'sea', 'f'), W('jasiirad', 'jasiirad', 'island', 'f')]),
      lesson([W('hillaac', 'hillaac', 'lightning'), W('baraf', 'baraf', 'snow'), W('dab', 'dab', 'fire'), W('habeen', 'habeen', 'night'), W('maalin', 'maalin', 'day', 'f')]),
    ],
  },
];

UNITS.forEach((u, ui) => {
  u.index = ui;
  u.words = u.lessons.flatMap((l) => l.words);
  u.lessons.forEach((l, li) => { l.index = li; l.unit = u; l.story = STORIES[u.id]?.[li] || null; l.told = (u.id === 'animals' && li === 0) || (STORIES_READY && !!l.story); });
});

// ---------------------------------------------------------------- Shared lines
export const SAY = {
  hello: 'Kaalay! Nirig baa ku sugaya.',
  map: 'Taabo meesha iftiimaysa!',
  pick: 'Sheeko mise ciyaar?',
  retry: 'Mar kale isku day!',
  test: 'Buuxi meesha bannaan!',
  testDone: 'Meel cusub baa furantay!',
  lessonDone: 'Waad dhammaysay casharka!',
  hint: 'Nirig baa ku caawinaya.',
  streak: 'Tilmaan bilaash ah baad heshay!',
  welcome: 'Soo dhowow!',
  soon: 'Dhowaan!',
  mix: 'Aan soo celinno!',
  find: 'Raadi xarafka!',
  unlock: 'Sheekooyinka iyo ciyaaraha waa la furay!',
};
// The first story: Nirig looks for his mother
export const TALE = {
  sleep: 'Nirig wuu hurdaa.', wake: 'Taabo Nirig!', where: 'Hooyo, xaggee joogtaa?', follow: 'Raadka raac!', what: 'Waa maxay?', mum: 'Hooyo?', no: 'Hooyadaa ma ihi!',
  cowNo: 'Muu! Hooyadaa ma ihi!', lick: 'Sac baa Nirig leefay!', scarf: 'Yaa dharkayga cunaya?', pull: 'Soo jiid!', goatNo: 'Mee! Hooyadaa ma ihi!', hungry: 'Waan gaajaysnahay!',
  ears: 'Dhego dhaadheer baan arkaa!', loud: 'Hii-hoo! Hii-hoo!',
  rock: 'Dhagax weyn baa jidka yaal.', call: 'Saaxiibbada u yeer!', callCow: 'Sac, kaalay!', callGoat: 'Ri, kaalay!', callDonkey: 'Dameer, kaalay!', push: 'Riix! Riix!',
  horseWho: 'Yaa i toosiyay?', ride: 'Aan tagno!', run: 'Orod, faras, orod!',
  hill: 'Waa buur weyn!', moved: 'Buurtu way dhaqaaqday!', notHill: 'Buur ma aha! Waa geel!', mumYes: 'Hooyo!', breakfast: 'Quraac baan kuu keenay!', love: 'Waan ku jeclahay, hooyo!',
};
export const iAm = (word) => `Anigu waxaan ahay ${word}.`;
export const PRAISE = ['Waa sax!', 'Aad baad u fiican tahay!', 'Shaqo fiican!', 'Hagaag!'];

export const GIFTS = [['ubax', 'ubax'], ['buug', 'buug'], ['biyo', 'biyo'], ['timir', 'timir'], ['shaah', 'shaah']];

export const mixLine = (a, b) => `${cap(a.so)} iyo ${b.so}.`;
export const wordLine = (w) => cap(w.so);
export const sentence = (u, w) => `${u.frame(w)} ${w.so}.`;
export const orderLine = (a, b) => `Waxaan rabaa ${a.so} iyo ${b.so}.`;
export const ORDER_PAIRS = [[0, 1], [2, 3], [4, 0], [1, 2], [3, 4]];

export const wordById = (id) => ALL_WORDS.get(id);
export const ALL_WORDS = new Map();
UNITS.forEach((u) => u.words.forEach((w) => ALL_WORDS.set(w.id, w)));
LETTERS.forEach((l) => { if (!ALL_WORDS.has(l.word.id)) ALL_WORDS.set(l.word.id, l.word); });
const ALL_WORDS_SAID = new Set([...ALL_WORDS.values()].map(wordLine));

// Every line the voice has to speak. Letters are not here: those are recorded separately.
// A line with `parts` does not need its own clip. The app joins shorter clips, "Kani waa" + "Geel",
// so each word is recorded once. If the whole line is recorded too, the app uses that instead.
export function allPhrases() {
  const out = new Map();
  const add = (text, kind, parts) => { if (text && !out.has(text)) out.set(text, { kind, parts }); };
  const join = (text, kind, parts) => { parts.forEach((t) => { if (!ALL_WORDS_SAID.has(t)) add(t, 'opener'); }); add(text, kind, parts); };
  const opener = (text, w) => text.slice(0, text.indexOf(w.so)).trim();
  ALL_WORDS.forEach((w) => { if (!w.isLetter) add(wordLine(w), 'word'); });
  Object.values(SAY).forEach((t) => add(t, 'line'));
  PRAISE.forEach((t) => add(t, 'line'));
  Object.values(TALE).forEach((t) => add(t, 'story'));
  UNITS.forEach((u) => {
    add(cap(u.so), 'word');
    add(u.how, 'line');
    u.lessons.forEach((l) => {
      if (u.letters) { add(l.end, 'story'); return; }
      if (l.story) storyLines(l.story).forEach((t) => add(t, 'story'));
      l.words.forEach((w, i) => {
        if (u.id === 'animals' || u.id === 'family') join(iAm(w.so), 'story', ['Anigu waxaan ahay', wordLine(w)]);
        join(sentence(u, w), 'sentence', [u.frame(w), wordLine(w)]);
        // Family and Body change the end of the word ("Madaxa dhaq!"), so without a full clip only the word is said.
        if (u.id === 'family') join(u.ask(w, GIFTS[i][1]), 'line', [wordLine(w)]);
        else if (u.id === 'body') join(u.ask(w), 'line', [wordLine(w)]);
        else join(u.ask(w), 'line', [opener(u.ask(w), w), wordLine(w)]);
        if (w.mix) { const [a, b] = w.mix.map((id) => ALL_WORDS.get(id)); join(mixLine(a, b), 'line', [wordLine(a), 'iyo', wordLine(b)]); }
      });
      if (u.id === 'food') ORDER_PAIRS.forEach(([a, b]) => join(orderLine(l.words[a], l.words[b]), 'line', [u.frame(), wordLine(l.words[a]), 'iyo', wordLine(l.words[b])]));
    });
  });
  return [...out].map(([text, p]) => ({ text, ...p, file: clipName(text) }));
}

export function clipName(text) {
  const slug = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
  let h = 5381;
  for (const c of text) h = ((h * 33) ^ c.codePointAt(0)) >>> 0;
  return `${slug}-${h.toString(36)}`;
}
