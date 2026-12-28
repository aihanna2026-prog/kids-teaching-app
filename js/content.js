// All Somali content lives in this one file.
// A word is [id, Somali, English, gender, definite form (only where a game line needs it)]
// Gender: m = "kani", f = "tani", p = plural "kuwani".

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

// lesson = { words:[5], intro, lines:[5], end }
const lesson = (words, intro, lines, end, tale) => ({ words, intro, lines, end, tale });

export const UNITS = [
  {
    id: 'letters', so: 'Xarfaha', en: 'Letters', place: 'Lamadegaanka', letters: true,
    lessons: [[0, 5], [5, 10], [10, 15], [15, 20], [20, 26]].map(([a, b], i) => lesson(LETTERS.slice(a, b), null, [],
      ['Waa sax!', 'Shaqo fiican!', 'Aad baad u fiican tahay!', 'Nirig wuu farxay!', 'Xarfihii oo dhan baan barannay!'][i])),
    frame: null,
  },
  {
    id: 'animals', so: 'Xayawaanka', en: 'Animals', place: 'Reer guuraaga', game: 'seek', how: 'Xayawaanku way dhuumanayaan!',
    frame: kani, ask: (w) => `Raadi ${w.so}!`,
    lessons: [
      lesson([W('geel', 'geel', 'camel'), W('sac', 'sac', 'cow'), W('ri', 'ri', 'goat', 'f'), W('dameer', 'dameer', 'donkey'), W('faras', 'faras', 'horse')],
        'Nirig hooyadiis buu raadinayaa.',
        ['Nirig wuxuu arkay geel.', 'Sac baa yimid.', 'Ri baa timid.', 'Dameer baa qayliyay.', 'Faras baa orday.'], 'Hooyo halkan ma joogto.', true),
      lesson([W('libaax', 'libaax', 'lion'), W('shabeel', 'shabeel', 'leopard'), W('maroodi', 'maroodi', 'elephant'), W('geri', 'geri', 'giraffe'), W('daanyeer', 'daanyeer', 'monkey')],
        'Nirig wuxuu tegay duurka.',
        ['Libaax baa hurda.', 'Shabeel baa geed fuulay.', 'Maroodi baa biyo cabbay.', 'Geri baa caleen cunay.', 'Daanyeer baa booday.'], 'Duurku wuu qurux badan yahay!'),
      lesson([W('bisad', 'bisad', 'cat', 'f'), W('ey', 'ey', 'dog'), W('digaagad', 'digaagad', 'hen', 'f'), W('bakayle', 'bakayle', 'rabbit'), W('jiir', 'jiir', 'mouse')],
        'Nirig wuxuu yimid guri.',
        ['Bisad baa timid.', 'Ey baa ciyay.', 'Digaagad baa orodday.', 'Bakayle baa booday.', 'Jiir baa dhuuntay.'], 'Saaxiibbo cusub!'),
      lesson([W('shimbir', 'shimbir', 'bird', 'f'), W('kalluun', 'kalluun', 'fish'), W('mas', 'mas', 'snake'), W('yaxaas', 'yaxaas', 'crocodile'), W('balanbaalis', 'balanbaalis', 'butterfly', 'f')],
        'Nirig wuxuu joogaa webiga.',
        ['Shimbir baa duushay.', 'Kalluun baa dabbaashay.', 'Mas baa gurguurtay.', 'Yaxaas baa hurda.', 'Balanbaalis baa duushay.'], 'Nirig wuu farxay!'),
    ],
  },
  {
    id: 'colors', so: 'Midabada', en: 'Colors', place: 'Teendhada dharka', game: 'weave', how: 'Aan samayno roog!',
    frame: (w) => (w.color ? 'Midabkani waa' : kani(w)), ask: (w) => `Keen ${w.so}!`,
    lessons: [
      lesson([{ ...W('casaan', 'casaan', 'red'), color: '#D9534F' }, { ...W('buluug', 'buluug', 'blue'), color: '#4A8FC7' }, { ...W('jaalle', 'jaalle', 'yellow'), color: '#F2C744' }, { ...W('cagaar', 'cagaar', 'green'), color: '#5FA86B', mix: ['buluug', 'jaalle'] }, { ...W('madow', 'madow', 'black'), color: '#2E3338' }],
        'Ayeeyo waxay samaynaysaa roog.',
        ['Tufaaxu waa casaan.', 'Cirku waa buluug.', 'Qorraxdu waa jaalle.', 'Geedku waa cagaar.', 'Habeenku waa madow.'], 'Roogu wuu qurux badan yahay!'),
      lesson([{ ...W('caddaan', 'caddaan', 'white'), color: '#FFFFFF' }, { ...W('oranji', 'oranji', 'orange'), color: '#EE9440', mix: ['casaan', 'jaalle'] }, { ...W('bunni', 'bunni', 'brown'), color: '#95694A', mix: ['casaan', 'cagaar'] }, { ...W('basali', 'basali', 'pink'), color: '#EFA0B4', mix: ['casaan', 'caddaan'] }, { ...W('dambasi', 'dambasi', 'grey'), color: '#9BA5AB', mix: ['madow', 'caddaan'] }],
        'Ayeeyo waxay rabtaa midabbo.',
        ['Caanuhu waa caddaan.', 'Karootadu waa oranji.', 'Nirig waa bunni.', 'Ubaxu waa basali.', 'Maroodigu waa dambasi.'], 'Midabbo qurux badan!'),
      lesson([W('goobo', 'goobo', 'circle', 'f'), W('saddexagal', 'saddexagal', 'triangle'), W('labajibbaarane', 'laba jibbaarane', 'square'), W('leydi', 'leydi', 'rectangle'), W('xiddig', 'xiddig', 'star', 'f')],
        'Aan sawirno!',
        ['Goobo sawir!', 'Saddexagal sawir!', 'Laba jibbaarane sawir!', 'Leydi sawir!', 'Xiddig sawir!'], 'Shaqo fiican!'),
      lesson([W('rinji', 'rinji', 'paint'), W('buraash', 'buraash', 'brush'), W('dhibic', 'dhibic', 'dot', 'f'), W('xariiq', 'xariiq', 'line', 'f'), W('qaansoroobaad', 'qaansoroobaad', 'rainbow', 'f')],
        'Aan rinjiyeyno roogga!',
        ['Rinji keen!', 'Buraash keen!', 'Dhibic sawir!', 'Xariiq sawir!', 'Waa qaansoroobaad!'], 'Roogu wuu dhammaaday!'),
    ],
  },
  {
    id: 'family', so: 'Qoyska', en: 'Family', place: 'Guriga qoyska', game: 'doors', how: 'Albaabka garaac!',
    frame: kani, ask: (w, gift) => `${w.def} sii ${gift}!`,
    lessons: [
      lesson([W('hooyo', 'hooyo', 'mother', 'f', 'Hooyo'), W('aabbe', 'aabbe', 'father', 'm', 'Aabbe'), W('walaal', 'walaal', 'brother', 'm', 'Walaalka'), W('gabar', 'gabar', 'girl', 'f', 'Gabadha'), W('wiil', 'wiil', 'boy', 'm', 'Wiilka')],
        'Nirig wuxuu yimid guri.',
        ['Hooyo baa albaabka furtay.', 'Aabbe baa qoslay.', 'Walaal baa ciyaaray.', 'Gabar baa heestay.', 'Wiil baa orday.'], 'Soo dhowow, Nirig!'),
      lesson([W('ayeeyo', 'ayeeyo', 'grandmother', 'f', 'Ayeeyo'), W('awoowe', 'awoowe', 'grandfather', 'm', 'Awoowe'), W('ilmo', 'ilmo', 'baby', 'm', 'Ilmaha'), W('nin', 'nin', 'man', 'm', 'Ninka'), W('naag', 'naag', 'woman', 'f', 'Naagta')],
        'Waa qoys weyn!',
        ['Ayeeyo baa sheeko sheegtay.', 'Awoowe baa shaah cabbay.', 'Ilmo baa ooyay.', 'Nin baa yimid.', 'Naag baa timid.'], 'Mahadsanid, ayeeyo!'),
      lesson([W('adeer', 'adeer', "father's brother", 'm', 'Adeer'), W('eeddo', 'eeddo', "father's sister", 'f', 'Eeddo'), W('abti', 'abti', "mother's brother", 'm', 'Abti'), W('habaryar', 'habaryar', "mother's sister", 'f', 'Habaryar'), W('saaxiib', 'saaxiib', 'friend', 'm', 'Saaxiibka')],
        'Marti baa timid!',
        ['Adeer baa yimid.', 'Eeddo baa timid.', 'Abti baa qoslay.', 'Habaryar baa heestay.', 'Saaxiib baa ciyaaray.'], 'Waa qoys faraxsan!'),
      lesson([W('macallin', 'macallin', 'teacher', 'm', 'Macallinka'), W('dhakhtar', 'dhakhtar', 'doctor', 'm', 'Dhakhtarka'), W('beeraley', 'beeraley', 'farmer', 'm', 'Beeraleyga'), W('kalluumayste', 'kalluumayste', 'fisherman', 'm', 'Kalluumaystaha'), W('darawal', 'darawal', 'driver', 'm', 'Darawalka')],
        'Yaa magaalada jooga?',
        ['Macallin baa wax dhigay.', 'Dhakhtar baa na caawiyay.', 'Beeraley baa geed beeray.', 'Kalluumayste baa kalluun qabtay.', 'Darawal baa baabuur wata.'], 'Mahadsanidiin!'),
    ],
  },
  {
    id: 'food', so: 'Cuntada', en: 'Food', place: 'Suuqa', game: 'market', how: 'Suuqa ku soo dhowow!',
    frame: () => 'Waxaan rabaa', ask: (w) => `Waxaan rabaa ${w.so}.`,
    lessons: [
      lesson([W('biyo', 'biyo', 'water', 'p'), W('caano', 'caano', 'milk', 'p'), W('rooti', 'rooti', 'bread'), W('bariis', 'bariis', 'rice'), W('hilib', 'hilib', 'meat')],
        'Nirig wuu gaajaysan yahay.',
        ['Nirig wuxuu cabbayaa biyo.', 'Nirig wuxuu cabbayaa caano.', 'Gabadhu waxay cunaysaa rooti.', 'Wiilku wuxuu cunayaa bariis.', 'Aabbe wuxuu cunayaa hilib.'], 'Waa macaan!'),
      lesson([W('muus', 'muus', 'banana'), W('tufaax', 'tufaax', 'apple'), W('cambe', 'cambe', 'mango'), W('canab', 'canab', 'grapes'), W('liin', 'liin', 'orange', 'f')],
        'Nirig wuxuu tegay suuqa.',
        ['Daanyeer wuxuu cunay muus.', 'Hooyo waxay iibsatay tufaax.', 'Nirig wuxuu jecel yahay cambe.', 'Gabadhu waxay cuntay canab.', 'Wiilku wuxuu iibsaday liin.'], 'Waa macaan!'),
      lesson([W('yaanyo', 'yaanyo', 'tomato', 'f'), W('basal', 'basal', 'onion', 'f'), W('baradho', 'baradho', 'potato', 'f'), W('karooto', 'karooto', 'carrot', 'f'), W('qare', 'qare', 'watermelon')],
        'Hooyo maraq bay karinaysaa.',
        ['Ku rid yaanyo!', 'Ku rid basal!', 'Ku rid baradho!', 'Ku rid karooto!', 'Nirig wuxuu cunay qare.'], 'Cuntadu waa diyaar!'),
      lesson([W('ukun', 'ukun', 'egg', 'f'), W('shaah', 'shaah', 'tea'), W('canjeero', 'canjeero', 'flat pancake', 'f'), W('malab', 'malab', 'honey'), W('timir', 'timir', 'dates', 'f')],
        'Waa waqtigii quraacda.',
        ['Hooyo waxay karisay ukun.', 'Ayeeyo waxay cabtay shaah.', 'Aabbe wuxuu cunay canjeero.', 'Ku dar malab!', 'Awoowe wuxuu cunay timir.'], 'Mahadsanid, hooyo!'),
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
      ['Nirig wuxuu tegay ceelka.', 'Nirig timir buu helay.', 'Timir badan!', 'Aan tirinno ilaa labaatan!'][i],
      ws.map((so) => `Nirig wuxuu tiriyay ${so}.`),
      ['Waa sax!', 'Aad baad u fiican tahay!', 'Shaqo fiican!', 'Waan wada tirinnay!'][i],
    )),
  },
  {
    id: 'body', so: 'Jirka', en: 'Body', place: 'Webiga', game: 'wash', how: 'Aan maydhanno!',
    frame: kani, ask: (w) => (w.id === 'wadne' ? 'Wadnaha taabo!' : `${w.def} dhaq!`),
    lessons: [
      lesson([W('madax', 'madax', 'head', 'm', 'Madaxa'), W('il', 'il', 'eye', 'f', 'Isha'), W('dheg', 'dheg', 'ear', 'f', 'Dhegta'), W('san', 'san', 'nose', 'm', 'Sanka'), W('af', 'af', 'mouth', 'm', 'Afka')],
        'Nirig wuu maydhanayaa.',
        ['Taabo madaxaaga!', 'Taabo ishaada!', 'Taabo dhegtaada!', 'Taabo sankaaga!', 'Taabo afkaaga!'], 'Waa nadiif!'),
      lesson([W('gacan', 'gacan', 'hand', 'f', 'Gacanta'), W('far', 'far', 'finger', 'f', 'Farta'), W('lug', 'lug', 'leg', 'f', 'Lugta'), W('cag', 'cag', 'foot', 'f', 'Cagta'), W('jilib', 'jilib', 'knee', 'm', 'Jilibka')],
        'Aan ciyaarno!',
        ['Gacantaada kor u qaad!', 'Fartaada dhaqaaji!', 'Lugtaada dhaqaaji!', 'Taabo cagtaada!', 'Taabo jilibkaaga!'], 'Aad baad u fiican tahay!'),
      lesson([W('timo', 'timo', 'hair', 'p', 'Timaha'), W('ilig', 'ilig', 'tooth', 'm', 'Iligga'), W('carrab', 'carrab', 'tongue', 'm', 'Carrabka'), W('qoor', 'qoor', 'neck', 'f', 'Qoorta'), W('calool', 'calool', 'belly', 'f', 'Caloosha')],
        'Muraayadda fiiri!',
        ['Timahaaga shanlayso!', 'Taabo iliggaaga!', 'Carrabkaaga soo saar!', 'Taabo qoortaada!', 'Taabo calooshaada!'], 'Waa nadiif!'),
      lesson([W('garab', 'garab', 'shoulder', 'm', 'Garabka'), W('suxul', 'suxul', 'elbow', 'm', 'Suxulka'), W('dhaban', 'dhaban', 'cheek', 'm', 'Dhabanka'), W('ciddi', 'ciddi', 'fingernail', 'f', 'Ciddida'), W('wadne', 'wadne', 'heart', 'm', 'Wadnaha')],
        'Jirkaaga fiiri!',
        ['Taabo garabkaaga!', 'Taabo suxulkaaga!', 'Taabo dhabankaaga!', 'Taabo ciddidaada!', 'Taabo wadnahaaga!'], 'Nirig wuu farxay!'),
    ],
  },
  {
    id: 'home', so: 'Guriga', en: 'Home', place: 'Magaalada', game: 'torch', how: 'Nalkii baa damay!',
    frame: () => 'Waxaan arkaa', ask: (w) => `Raadi ${w.so}!`,
    lessons: [
      lesson([W('guri', 'guri', 'house'), W('albaab', 'albaab', 'door'), W('daaqad', 'daaqad', 'window', 'f'), W('kursi', 'kursi', 'chair'), W('miis', 'miis', 'table')],
        'Nirig wuxuu tegay magaalada.',
        ['Waa guri weyn!', 'Albaabka fur!', 'Daaqadda fur!', 'Kursiga ku fadhiiso!', 'Miiska fiiri!'], 'Guri qurux badan!'),
      lesson([W('sariir', 'sariir', 'bed', 'f'), W('barkin', 'barkin', 'pillow', 'f'), W('buste', 'buste', 'blanket'), W('nal', 'nal', 'lamp'), W('fure', 'fure', 'key')],
        'Nirig wuu daallan yahay.',
        ['Sariirta ku seexo!', 'Barkinta keen!', 'Bustaha keen!', 'Nalka dami!', 'Furaha keen!'], 'Habeen wanaagsan!'),
      lesson([W('koob', 'koob', 'cup'), W('saxan', 'saxan', 'plate'), W('qaaddo', 'qaaddo', 'spoon', 'f'), W('fargeeto', 'fargeeto', 'fork', 'f'), W('dheri', 'dheri', 'cooking pot')],
        'Aan wax cunno!',
        ['Koobka buuxi!', 'Saxanka keen!', 'Qaaddada keen!', 'Fargeetada keen!', 'Dheriga fur!'], 'Waa macaan!'),
      lesson([W('saacad', 'saacad', 'clock', 'f'), W('buug', 'buug', 'book'), W('qalin', 'qalin', 'pencil'), W('taleefan', 'taleefan', 'telephone'), W('muraayad', 'muraayad', 'mirror', 'f')],
        'Nirig wuxuu joogaa guriga.',
        ['Saacadda fiiri!', 'Buugga akhri!', 'Qalinka qaado!', 'Taleefanka qabo!', 'Muraayadda fiiri!'], 'Shaqo fiican!'),
    ],
  },
  {
    id: 'clothes', so: 'Dharka', en: 'Clothes', place: 'Dukaanka dharka', game: 'line', how: 'Dharka ururi!',
    frame: () => 'Waxaan haystaa', ask: (w) => `Soo qaado ${w.so}!`,
    lessons: [
      lesson([W('shaati', 'shaati', 'shirt'), W('surwaal', 'surwaal', 'trousers'), W('kabo', 'kabo', 'shoes', 'p'), W('koofiyad', 'koofiyad', 'hat', 'f'), W('sigisaan', 'sigisaan', 'socks')],
        'Dabayshu dharkii bay qaadday.',
        ['Shaatiga xiro!', 'Surwaalka xiro!', 'Kabaha xiro!', 'Koofiyadda xiro!', 'Sigisaanka xiro!'], 'Waad diyaar tahay!'),
      lesson([W('goonno', 'goonno', 'skirt', 'f'), W('dirac', 'dirac', 'dirac dress'), W('guntiino', 'guntiino', 'guntiino wrap', 'f'), W('macawis', 'macawis', 'sarong', 'f'), W('garbasaar', 'garbasaar', 'shawl', 'f')],
        'Waa ciid!',
        ['Goonnada xiro!', 'Diraca xiro!', 'Guntiinada xiro!', 'Macawista xiro!', 'Garbasaarta xiro!'], 'Ciid wanaagsan!'),
      lesson([W('jaakad', 'jaakad', 'jacket', 'f'), W('funaanad', 'funaanad', 'T-shirt', 'f'), W('suun', 'suun', 'belt'), W('dacas', 'dacas', 'sandals'), W('xijaab', 'xijaab', 'hijab')],
        'Waa qabow!',
        ['Jaakadda xiro!', 'Funaanadda xiro!', 'Suunka xiro!', 'Dacaska xiro!', 'Xijaabka xiro!'], 'Aad baad u qurux badan tahay!'),
      lesson([W('boorso', 'boorso', 'bag', 'f'), W('dallad', 'dallad', 'umbrella', 'f'), W('kaatun', 'kaatun', 'ring'), W('silsilad', 'silsilad', 'necklace', 'f'), W('ookiyaale', 'ookiyaale', 'glasses')],
        'Nirig wuu safrayaa.',
        ['Boorsada qaado!', 'Dalladda fur!', 'Kaatunka xiro!', 'Silsiladda xiro!', 'Ookiyaalaha xiro!'], 'Safar wanaagsan!'),
    ],
  },
  {
    id: 'nature', so: 'Dabeecadda', en: 'Weather and nature', place: 'Buuraha iyo badda', game: 'world', how: 'Aan samayno adduun!',
    frame: () => 'Waxaan arkaa', ask: (w) => `Samee ${w.so}!`,
    lessons: [
      lesson([W('qorrax', 'qorrax', 'sun', 'f'), W('dayax', 'dayax', 'moon'), W('daruur', 'daruur', 'cloud', 'f'), W('roob', 'roob', 'rain'), W('dabayl', 'dabayl', 'wind', 'f')],
        'Cirka fiiri!',
        ['Qorrax baa soo baxday.', 'Dayax baa soo baxay.', 'Daruur baa timid.', "Roob baa da'ay.", 'Dabayl baa timid.'], 'Nirig wuu qoyay!'),
      lesson([W('geed', 'geed', 'tree'), W('ubax', 'ubax', 'flower'), W('caws', 'caws', 'grass'), W('caleen', 'caleen', 'leaf', 'f'), W('dhagax', 'dhagax', 'stone')],
        'Dhulku waa cagaar.',
        ['Geed baa baxay.', 'Ubax baa baxay.', 'Nirig wuxuu cunay caws.', 'Caleen baa dhacday.', 'Nirig wuxuu arkay dhagax.'], 'Waa qurux!'),
      lesson([W('webi', 'webi', 'river'), W('buur', 'buur', 'mountain', 'f'), W('lamadegaan', 'lamadegaan', 'desert'), W('bad', 'bad', 'sea', 'f'), W('jasiirad', 'jasiirad', 'island', 'f')],
        'Nirig meel fog buu u socdaa.',
        ['Nirig wuxuu maray webi.', 'Nirig wuxuu fuulay buur.', 'Nirig wuxuu maray lamadegaan.', 'Nirig wuxuu arkay bad.', 'Nirig wuxuu arkay jasiirad.'], 'Guriga waan ku dhownahay!'),
      lesson([W('hillaac', 'hillaac', 'lightning'), W('baraf', 'baraf', 'snow'), W('dab', 'dab', 'fire'), W('habeen', 'habeen', 'night'), W('maalin', 'maalin', 'day', 'f')],
        'Nirig guriga buu ku dhow yahay.',
        ['Nirig wuxuu arkay hillaac.', 'Nirig wuxuu taabtay baraf.', 'Nirig wuxuu arkay dab.', 'Waa habeen.', 'Waa maalin cusub!'], 'Hooyo! Nirig hooyadiis buu helay!'),
    ],
  },
];

UNITS.forEach((u, ui) => {
  u.index = ui;
  u.words = u.lessons.flatMap((l) => l.words);
  u.lessons.forEach((l, li) => { l.index = li; l.unit = u; });
});

// ---------------------------------------------------------------- Shared lines
export const SAY = {
  hello: 'Kaalay! Nirig baa ku sugaya.',
  map: 'Taabo meesha iftiimaysa!',
  pick: 'Sheeko mise ciyaar?',
  choose: 'Dooro!',
  retry: 'Mar kale isku day!',
  test: 'Buuxi meesha bannaan!',
  testDone: 'Meel cusub baa furantay!',
  lessonDone: 'Waad dhammaysay casharka!',
  hint: 'Nirig baa ku caawinaya.',
  streak: 'Tilmaan bilaash ah baad heshay!',
  welcome: 'Soo dhowow!',
  mix: 'Aan soo celinno!',
  trace: 'Qor xarafka!',
  find: 'Raadi xarafka!',
  unlock: 'Sheekooyinka iyo ciyaaraha waa la furay!',
};
// The sample story: Nirig looks for his mother
export const TALE = {
  sleep: 'Nirig wuu hurdaa.', wake: 'Taabo Nirig!', where: 'Hooyo? Hooyo, xaggee joogtaa?', follow: 'Raadka raac!', mum: 'Hooyo?',
  tail: 'Dabo baan arkaa!', cowNo: 'Muu! Hooyadaa ma ihi!', cowIs: 'Anigu waxaan ahay sac.', lick: 'Sac baa Nirig leefay!',
  scarf: 'Yaa dharkayga cunaya?', pull: 'Soo jiid!', goatNo: 'Mee! Hooyadaa ma ihi!', goatIs: 'Anigu waxaan ahay ri.', goatHungry: 'Waan gaajaysnaa!',
  ears: 'Dhego dhaadheer baan arkaa!', donkeyLoud: 'Hii-hoo! Hii-hoo!', donkeyNo: 'Hooyadaa ma ihi!', donkeyIs: 'Anigu waxaan ahay dameer.',
  rock: 'Dhagax weyn baa jidka yaal.', call: 'Saaxiibbada u yeer!', callCow: 'Sac, kaalay!', callGoat: 'Ri, kaalay!', callDonkey: 'Dameer, kaalay!', push: 'Riix! Riix!',
  horseWho: 'Yaa i toosiyay?', horseNo: 'Hooyadaa ma ihi!', horseIs: 'Anigu waxaan ahay faras.', ride: 'I fuul!', run: 'Orod, faras, orod!',
  climb: 'Nirig wuxuu fuulay buur.', moved: 'Buurtu way dhaqaaqday!', notHill: 'Buur ma aha! Waa geel!', mumYes: 'Hooyo!', breakfast: 'Quraac baan kuu keenay!', love: 'Waan ku jeclahay, hooyo!',
};
export const PRAISE = ['Waa sax!', 'Aad baad u fiican tahay!', 'Shaqo fiican!', 'Hagaag!'];

export const GIFTS = [['ubax', 'ubax'], ['buug', 'buug'], ['biyo', 'biyo'], ['timir', 'timir'], ['shaah', 'shaah']];

export const mixLine = (a, b) => `${cap(a.so)} iyo ${b.so}.`;
export const eitherLine = (a, b) => `${cap(a.so)} mise ${b.so}?`;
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
      add(l.end, 'story');
      if (u.letters) return;
      if (!l.tale) { add(l.intro, 'story'); l.lines.forEach((t) => add(t, 'story')); add(eitherLine(l.words[0], l.words[1]), 'story'); }
      l.words.forEach((w, i) => {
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
