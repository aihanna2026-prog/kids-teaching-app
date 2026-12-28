// The stories, one per lesson, written as small scripts. js/chapters.js plays them.
//
// { set, cast, go, start, beats, end }
//   set    the backdrop: day, dawn, eve, night, room or river (two can be combined: 'night room')
//   cast   somebody who is there the whole time: [picture, how far from the middle, size]
//   brief  the cast only opens the story, and leaves room for the words
//   go     Nirig walks on after every word
//   start  first what happened, then what Nirig says about it
//   beats  [word, how it appears, ...what happens then]. The word is always said first, in its sentence.
//          how: hide (in a bush), door, box, walk, drop, fly, grow, count, "from X" (inside picture X), "by X" (X brings it, and speaks as B),
//          splash (out of the water), mud (covered in mud)
// A line is "who:text". N is Nirig, T is the one who just appeared, * is the storyteller, anything else is a picture from the cast.
// "!something" is an action.
export const STORIES = {
  animals: [
    null, // the first story has its own file, tale.js
    { set: 'day', go: true, start: ['*:Nirig wuxuu maqlay cod.', 'N:Yaa khuuraya?'], // who is snoring?
      beats: [['daanyeer', 'drop', 'T:Aniga ma aha!'], ['geri', 'hide', 'T:Aniga ma aha!'], ['maroodi', 'hide', '!quake', 'T:Aniga ma aha!'], ['shabeel', 'hide', 'T:Aniga ma aha!'], ['libaax', 'hide', '!snore', '!startle']],
      end: 'N:Shhh! Libaaxu wuu hurdaa.' },
    { set: 'day', go: true, start: ['*:Xayawaanku way ordayaan!', 'N:Maxaad u ordaysaan?'], // everybody runs away from... a cat who wants to play
      beats: [['jiir', 'walk', 'T:Orod!', '!run'], ['bakayle', 'walk', 'T:Orod!', '!run'], ['digaagad', 'walk', 'T:Orod!', '!run'], ['ey', 'walk', 'T:Orod!', '!run'], ['bisad', 'hide', '!startle', 'T:Aan ciyaarno!', '!hop']],
      end: 'N:Aan ciyaarno!' },
    { set: 'day river', start: ['*:Nirig wuxuu yimid webi.', 'N:Sidee baan webiga uga gudbaa?'], // a bridge with teeth
      beats: [['shimbir', 'fly', 'T:Duul!', '!tumble', 'N:Ma duuli karo!'], ['kalluun', 'splash', 'T:Dabbaalo!', 'N:Ma dabbaalan karo!'], ['balanbaalis', 'fly', 'T:Duul!', 'N:Ma duuli karo!'], ['mas', 'hide', '!startle'], ['yaxaas', 'splash', '!startle', 'T:Kaalay!', '!ride']],
      end: 'N:Mahadsanid, yaxaas!' },
  ],
  colors: [
    { set: 'day', cast: ['ayeeyo', 10, 34], brief: true, start: ['!blow', '*:Dabayl baa timid!', 'ayeeyo:Dabayshu midabadii bay qaadday!'], bag: 'rug', // the wind took the colors off the rug
      beats: [['casaan', 'from tufaax'], ['buluug', 'from shaati'], ['jaalle', 'from muus'], ['cagaar', 'from caleen'], ['madow', 'from habeen']],
      end: 'ayeeyo:Mahadsanid, Nirig!' },
    { set: 'day', start: ['*:Rinjigii baa daatay!', 'N:Midabkee baan ahay?'], // the paint falls on Nirig himself
      beats: [['caddaan', 'from rinji', '!tint', 'N:Kani aniga ma aha!'], ['basali', 'from rinji', '!tint', 'N:Kani aniga ma aha!'], ['oranji', 'from rinji', '!tint'], ['dambasi', 'from rinji', '!tint', 'N:Kani aniga ma aha!'], ['bunni', 'from rinji', '!untint', '!hop']],
      end: 'N:Waa aniga!' },
    { set: 'day', start: ['*:Nirig guri ma haysto.', 'N:Aan guri sawirno!'], build: true, // the shapes become a house
      beats: [['labajibbaarane', 'fly', '!place 6 0 34'], ['saddexagal', 'fly', '!place 1 23 44'], ['leydi', 'fly', '!place 16 4 14 up'], ['goobo', 'fly', '!place 18 31 10'], ['xiddig', 'drop', '!place 16 59 14']],
      end: 'N:Waa guri qurux badan!' },
    { set: 'day', start: ['*:Nirig wuxuu helay rinji.', 'N:Aan rinjiyeyno!'], // spilled paint becomes a rainbow
      beats: [['buraash', 'box'], ['dhibic', 'fly'], ['xariiq', 'fly'], ['rinji', 'walk', '!tumble', '!splash', 'N:Waan daadiyay!'], ['qaansoroobaad', 'grow', '!hop']],
      end: 'N:Waa qurux!' },
  ],
  family: [
    { set: 'room', start: ['*:Qoysku wuu dhuumanayaa!', 'N:Xaggee joogtaan?'], // hide and seek, and then a party
      beats: [['hooyo', 'door', 'T:Waad i heshay!'], ['walaal', 'box', 'T:Waad i heshay!'], ['gabar', 'door', 'T:Waad i heshay!'], ['aabbe', 'door', 'T:Waad i heshay!'], ['wiil', 'box', '!startle', '!crowd']],
      end: '*:Soo dhowow, Nirig!' },
    { set: 'room', start: ['*:Timirtii way dhammaatay!', 'N:Yaa timirtii cunay?'], // who ate the dates?
      beats: [['awoowe', 'door', 'T:Aniga ma aha!'], ['ayeeyo', 'door', 'T:Aniga ma aha!'], ['nin', 'door', 'T:Aniga ma aha!'], ['naag', 'door', 'T:Aniga ma aha!'], ['ilmo', 'box', '!crumbs', '!startle']],
      end: '*:Ilmaha ayaa cunay!' },
    { set: 'room', start: ['*:Nirig baa guriga jooga.', 'N:Yaa albaabka garaacaya?'], // the house gets fuller and fuller
      beats: [['adeer', 'door', 'N:Soo dhowow!'], ['eeddo', 'door', 'N:Soo dhowow!'], ['abti', 'door', 'N:Soo dhowow!'], ['habaryar', 'door', 'N:Soo dhowow!'], ['saaxiib', 'door', '!crowd', '!quake']],
      end: 'N:Gurigu waa buuxaa!' },
    { set: 'day', go: true, start: ['!tumble', '*:Nirig wuu dhacay!', 'N:Lugtu way i xanuunaysaa!'], // looking for a doctor
      beats: [['macallin', 'walk', 'N:Ma dhakhtar baad tahay?', 'T:Maya!'], ['beeraley', 'walk', 'N:Ma dhakhtar baad tahay?', 'T:Maya!'], ['kalluumayste', 'walk', 'N:Ma dhakhtar baad tahay?', 'T:Maya!'], ['darawal', 'walk', 'T:Aan tagno!', '!rush'], ['dhakhtar', 'door', 'N:Ma dhakhtar baad tahay?', 'T:Haa!', '!hop']],
      end: 'N:Waan bogsaday!' },
  ],
  food: [
    { set: 'day', start: ['*:Nirig maanta wax ma cunin.', 'N:Waan gaajaysnahay!'], // he eats and grows, until a lion wants the meat
      beats: [['biyo', 'walk', '!eat'], ['caano', 'walk', '!eat', 'N:Wali waan gaajaysnahay!'], ['rooti', 'walk', '!eat'], ['bariis', 'walk', '!eat', 'N:Wali waan gaajaysnahay!'], ['hilib', 'by libaax', '!startle']],
      end: 'N:Waan dhergay!' },
    { set: 'day', start: ['*:Daanyeer baa geedka saaran.', 'N:Waan gaajaysnahay!'], // a monkey takes everything, and then shares
      beats: [['muus', 'drop', '!steal', 'N:Daanyeerow!'], ['tufaax', 'drop', '!steal', 'N:Daanyeerow!'], ['cambe', 'drop', '!steal', '!startle'], ['canab', 'drop', '!steal', 'N:Daanyeerow!'], ['liin', 'by daanyeer', '!hop']],
      end: 'daanyeer:Aan wada cunno!' },
    { set: 'room', cast: ['dheri', 12, 32], pot: true, start: ['*:Saaxiibbadu way imanayaan.', 'N:Aan maraq karinno!'], // the watermelon does not fit
      beats: [['yaanyo', 'drop', '!pot'], ['karooto', 'drop', '!pot'], ['basal', 'drop', '!cry', 'N:Waan ooyayaa!', '!pot'], ['baradho', 'drop', '!pot'], ['qare', 'grow', 'N:Aad buu u weyn yahay!', '!splash']],
      end: 'N:Waa macaan!' },
    { set: 'dawn room', start: ['*:Waa subax.', 'N:Subax wanaagsan!'], // the egg moves
      beats: [['canjeero', 'walk', '!eat'], ['malab', 'walk', '!eat'], ['shaah', 'walk', 'N:Waa kulul!', '!shiver'], ['timir', 'walk', '!eat'], ['ukun', 'walk', '!quake', 'N:Ukuntu way dhaqaaqday!', '!hatch']],
      end: 'digaagad:Subax wanaagsan!' },
  ],
  numbers: [
    { set: 'day', item: 'timir', start: ['*:Nirig wuxuu helay timir.', 'N:Aan tirinno!'], beats: [['n1', 'count'], ['n2', 'count'], ['n3', 'count'], ['n4', 'count'], ['n5', 'count', '!steal', 'N:Daanyeerow!']], end: 'daanyeer:Waa macaan!' },
    { set: 'night', item: 'xiddig', start: ['*:Waa habeen.', 'N:Ma seexan karo!'], beats: [['n6', 'count'], ['n7', 'count'], ['n8', 'count'], ['n9', 'count'], ['n10', 'count', '!sleep']], end: '*:Habeen wanaagsan!' },
    { set: 'day', item: 'shimbir', start: ['*:Nirig wuxuu arkay shimbiro.', 'N:Shimbiro badan!'], beats: [['n11', 'count'], ['n12', 'count'], ['n13', 'count'], ['n14', 'count'], ['n15', 'count', '!tumble']], end: 'N:Duul!' },
    { set: 'eve', item: 'balanbaalis', start: ['*:Qorraxdu way dhacaysaa.', 'N:Aan tirinno!'], beats: [['n16', 'count'], ['n17', 'count'], ['n18', 'count'], ['n19', 'count'], ['n20', 'count', '!hop']], end: 'N:Labaatan balanbaalis!' },
  ],
  body: [
    { set: 'day river', start: ['!tumble', '*:Nirig dhoobo buu ku dhacay!', 'N:Aan maydhanno!'], beats: [['madax', 'mud', '!splash'], ['il', 'mud', '!splash'], ['dheg', 'mud', '!splash'], ['san', 'mud', '!splash'], ['af', 'mud', '!splash', '!shiver']], end: 'N:Waa nadiif!' },
    { set: 'day', start: ['*:Muusig baa socda.', 'N:Aan ciyaarno!'], beats: [['gacan', 'fly', '!hop'], ['far', 'fly', '!hop'], ['lug', 'fly', 'N:Hal, laba, saddex!', '!hop'], ['cag', 'fly', '!hop'], ['jilib', 'fly', '!tumble']], end: 'N:Mar kale!' },
    { set: 'room', cast: ['muraayad', 10, 32], brief: true, start: ['*:Nirig wuxuu helay muraayad.', 'N:Muraayadda fiiri!'], beats: [['timo', 'fly', '!hop'], ['ilig', 'fly'], ['carrab', 'fly', '!shiver'], ['qoor', 'fly', '!hop'], ['calool', 'fly', '!quake']], end: 'N:Waan gaajaysnahay!' },
    { set: 'room', cast: ['dhakhtar', 10, 34], brief: true, start: ['*:Dhakhtarkii baa yimid.', 'dhakhtar:Aan ku eego!'], beats: [['garab', 'fly'], ['suxul', 'fly', '!hop'], ['dhaban', 'fly'], ['ciddi', 'fly'], ['wadne', 'fly', '!quake', 'dhakhtar:Dug! Dug! Dug!']], end: 'dhakhtar:Waad fiican tahay!' },
  ],
  home: [
    { set: 'day', start: ['*:Nirig wuxuu yimid magaalada.', 'N:Guri cusub!'], beats: [['guri', 'grow'], ['albaab', 'walk', '!room'], ['daaqad', 'fly'], ['miis', 'walk'], ['kursi', 'walk', '!break', 'N:Kursigii wuu jabay!']], end: 'N:Raalli ahow!' },
    { set: 'eve room', start: ['*:Nirig wuu daallan yahay.', 'N:Ma seexan karo!'], beats: [['fure', 'box'], ['sariir', 'walk'], ['barkin', 'drop'], ['buste', 'drop'], ['nal', 'walk', '!sleep']], end: '*:Habeen wanaagsan!' },
    { set: 'room', start: ['*:Nirig wuu caajisay.', 'N:Aan muusig samayno!'], beats: [['koob', 'box', '!drum'], ['saxan', 'box', '!drum'], ['qaaddo', 'box', '!drum'], ['fargeeto', 'box', '!drum'], ['dheri', 'box', '!drum', '!quake', '!startle']], end: '*:Buuq badan!' },
    { set: 'room', start: ['*:Wax baa dhawaaqaya!', 'N:Maxaa dhawaaqaya?'], beats: [['saacad', 'box', '!drum'], ['buug', 'box'], ['qalin', 'box'], ['muraayad', 'box', '!startle'], ['taleefan', 'box', '!drum', 'N:Hooyo, waa aniga!']], end: '*:Waan ku jeclahay, Nirig!' },
  ],
  clothes: [
    { set: 'day', go: true, start: ['!blow', '*:Dabayshu dharkii bay qaadday.', 'N:Aaway dharkaygii?'], // the animals are wearing his clothes
      beats: [['shaati', 'by ri', 'B:Raalli ahow!'], ['surwaal', 'by dameer', 'B:Raalli ahow!'], ['kabo', 'by digaagad', 'B:Raalli ahow!'], ['sigisaan', 'by jiir', 'B:Raalli ahow!'], ['koofiyad', 'by geri', 'B:Raalli ahow!']],
      end: 'N:Waan helay!' },
    { set: 'day', start: ['*:Qof walba dhar cusub buu xirtay.', 'N:Waa Ciid!'], beats: [['goonno', 'by gabar'], ['dirac', 'by hooyo', 'B:Ciid wanaagsan!'], ['guntiino', 'by ayeeyo'], ['macawis', 'by awoowe', 'B:Ciid wanaagsan!'], ['garbasaar', 'by habaryar']], end: '*:Ciid wanaagsan!' },
    { set: 'day', start: ['!blow', '*:Dabayl qabow baa timid.', '!shiver', 'N:Waa qabow!'], beats: [['funaanad', 'drop', '!shiver'], ['jaakad', 'drop', '!shiver'], ['suun', 'box'], ['dacas', 'box'], ['xijaab', 'by hooyo', '!sweat']], end: 'N:Waa kulul!' },
    { set: 'day', go: true, start: ['*:Nirig safar buu galayaa.', 'N:Aan safarno!'], beats: [['ookiyaale', 'box'], ['kaatun', 'hide'], ['silsilad', 'hide'], ['dallad', 'drop', '!float', 'N:Waan duulayaa!'], ['boorso', 'grow']], end: 'N:Boorsadu way buuxdaa!' },
  ],
  nature: [
    { set: 'day', start: ['*:Nirig cirka buu fiirinayaa.', 'N:Cirka fiiri!'], beats: [['daruur', 'fly'], ['roob', 'drop', '!wet', '!shiver'], ['dabayl', 'fly', '!blow'], ['qorrax', 'grow', '!hop'], ['dayax', 'fly', '!sleep']], end: '*:Habeen wanaagsan!' },
    { set: 'day', start: ['*:Nirig beer buu leeyahay.', 'N:Aan wax beerno!'], beats: [['geed', 'grow'], ['ubax', 'grow'], ['caws', 'grow', '!eat', 'N:Waa macaan!'], ['caleen', 'drop'], ['dhagax', 'walk', '!quake', '!startle']], end: 'N:Dhagaxu wuu dhaqaaqay!' },
    { set: 'day', go: true, start: ['*:Nirig hooyo buu xiisay.', 'N:Aan guriga tagno!'], beats: [['lamadegaan', 'walk'], ['buur', 'grow', '!hop'], ['webi', 'walk', '!splash'], ['bad', 'walk', '!splash'], ['jasiirad', 'walk']], end: 'N:Waan dhownahay!' },
    { set: 'eve', start: ['*:Gurigu waa dhow yahay.', 'N:Aan guriga tagno!'], beats: [['hillaac', 'drop', '!quake', '!startle'], ['baraf', 'drop', '!shiver'], ['dab', 'grow'], ['habeen', 'fly', '!sleep'], ['maalin', 'fly', '!wake']], end: 'N:Hooyo, waan imid!', mother: true },
  ],
};

// Every spoken line in a story, without the speaker.
export const storyLines = (s) => [...s.start, ...s.beats.flatMap((b) => b.slice(2)), s.end].filter((x) => !x.startsWith('!')).map((x) => x.slice(x.indexOf(':') + 1));
