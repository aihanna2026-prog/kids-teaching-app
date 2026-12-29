// The stories, one per lesson, written as small scripts. js/chapters.js plays them.
//
// { set, cast, go, start, beats, end }
//   set    the backdrop: day, dawn, eve, night, room or river (two can be combined: 'night room')
//   cast   somebody who is there the whole time: [picture, how far from the middle, size]
//   brief  the cast only opens the story, and leaves room for the words
//   go     Nirig walks on after every word
//   start  what happens first. Short: the pictures tell the story, and the voice says only words that matter.
//   end    the last line, or nothing
//   beats  [word, how it appears, ...what happens then]. The word is always said first, in its sentence.
//          how: hide (in a bush), door, box, walk, drop, fly, grow, count, "from X" (inside picture X), "by X" (X brings it, and speaks as B),
//          splash (out of the water), mud (covered in mud)
// A line is "who:text". N is Nirig, T is the one who just appeared, * is the storyteller, anything else is a picture from the cast.
// "!something" is an action.
export const STORIES = {
  animals: [
    null, // the first story has its own file, tale.js
    { set: 'day', go: true, start: ['N:Yaa khuuraya?'], // who is snoring?
      beats: [['daanyeer', 'drop', 'T:Maya!'], ['geri', 'hide', 'T:Maya!'], ['maroodi', 'hide', '!quake', 'T:Maya!'], ['shabeel', 'hide', 'T:Maya!'], ['libaax', 'hide', '!snore', '!startle']] },
    { set: 'day', go: true, start: ['!startle'], // everybody runs away from... a cat who wants to play
      beats: [['jiir', 'walk', 'T:Orod!', '!run'], ['bakayle', 'walk', 'T:Orod!', '!run'], ['digaagad', 'walk', 'T:Orod!', '!run'], ['ey', 'walk', 'T:Orod!', '!run'], ['bisad', 'hide', '!startle', 'T:Aan ciyaarno!', '!hop']] },
    { set: 'day river', start: ['!hop'], // a bridge with teeth
      beats: [['shimbir', 'fly', 'T:Duul!', '!tumble'], ['kalluun', 'splash', 'T:Dabbaalo!', 'N:Maya!'], ['balanbaalis', 'fly', 'T:Duul!', '!tumble'], ['mas', 'hide', '!startle'], ['yaxaas', 'splash', '!startle', 'T:Kaalay!', '!ride']],
      end: 'N:Mahadsanid!' },
  ],
  colors: [
    { set: 'day', cast: ['ayeeyo', 10, 34], brief: true, start: ['!blow', '*:Dabayl baa timid!'], bag: 'rug', // the wind took the colors off the rug
      beats: [['casaan', 'from tufaax'], ['buluug', 'from shaati'], ['jaalle', 'from muus'], ['cagaar', 'from caleen'], ['madow', 'from habeen']],
      end: 'ayeeyo:Mahadsanid!' },
    { set: 'day', start: ['N:Midabkee baan ahay?'], // the paint falls on Nirig himself
      beats: [['caddaan', 'from rinji', '!tint', 'N:Maya!'], ['basali', 'from rinji', '!tint', 'N:Maya!'], ['oranji', 'from rinji', '!tint'], ['dambasi', 'from rinji', '!tint', 'N:Maya!'], ['bunni', 'from rinji', '!untint', '!hop']],
      end: 'N:Waa aniga!' },
    { set: 'day', start: ['N:Aan guri sawirno!'], build: true, // the shapes become a house
      beats: [['labajibbaarane', 'fly', '!place 6 0 34'], ['saddexagal', 'fly', '!place 1 23 44'], ['leydi', 'fly', '!place 16 4 14 up'], ['goobo', 'fly', '!place 18 31 10'], ['xiddig', 'drop', '!place 16 59 14']],
      end: 'N:Waa qurux!' },
    { set: 'day', start: ['!hop'], // spilled paint becomes a rainbow
      beats: [['buraash', 'box'], ['dhibic', 'fly'], ['xariiq', 'fly'], ['rinji', 'walk', '!tumble', '!splash'], ['qaansoroobaad', 'grow', '!hop']],
      end: 'N:Waa qurux!' },
  ],
  family: [
    { set: 'room', start: ['N:Xaggee joogtaan?'], // hide and seek, and then a party
      beats: [['hooyo', 'door', 'T:Waad i heshay!'], ['walaal', 'box'], ['gabar', 'door', 'T:Waad i heshay!'], ['aabbe', 'door'], ['wiil', 'box', '!startle', '!crowd']],
      end: '*:Soo dhowow!' },
    { set: 'room', start: ['N:Yaa timirtii cunay?'], // who ate the dates?
      beats: [['awoowe', 'door', 'T:Maya!'], ['ayeeyo', 'door', 'T:Maya!'], ['nin', 'door', 'T:Maya!'], ['naag', 'door', 'T:Maya!'], ['ilmo', 'box', '!crumbs', '!startle']],
      end: '*:Ilmo!' },
    { set: 'room', start: ['!quake'], // the house gets fuller and fuller
      beats: [['adeer', 'door', 'N:Soo dhowow!'], ['eeddo', 'door', 'N:Soo dhowow!'], ['abti', 'door', 'N:Soo dhowow!'], ['habaryar', 'door', 'N:Soo dhowow!'], ['saaxiib', 'door', '!crowd', '!quake']],
      end: 'N:Soo dhowow!' },
    { set: 'day', go: true, start: ['!tumble', '!cry'], // Nirig fell and looks for a doctor
      beats: [['macallin', 'walk', 'N:Dhakhtar?', 'T:Maya!'], ['beeraley', 'walk', 'N:Dhakhtar?', 'T:Maya!'], ['kalluumayste', 'walk', 'N:Dhakhtar?', 'T:Maya!'], ['darawal', 'walk', 'T:Aan tagno!', '!rush'], ['dhakhtar', 'door', '!hop']],
      end: 'N:Mahadsanid!' },
  ],
  food: [
    { set: 'day', start: ['N:Waan gaajaysnahay!'], // he eats and grows, until a lion wants the meat
      beats: [['biyo', 'walk', '!eat'], ['caano', 'walk', '!eat'], ['rooti', 'walk', '!eat'], ['bariis', 'walk', '!eat'], ['hilib', 'by libaax', '!startle']],
      end: 'N:Waan dhergay!' },
    { set: 'day', start: ['N:Waan gaajaysnahay!'], // a monkey takes everything, and then shares
      beats: [['muus', 'drop', '!steal', 'N:Daanyeer!'], ['tufaax', 'drop', '!steal', 'N:Daanyeer!'], ['cambe', 'drop', '!steal', '!startle'], ['canab', 'drop', '!steal', 'N:Daanyeer!'], ['liin', 'by daanyeer', '!hop']],
      end: 'daanyeer:Kaalay!' },
    { set: 'room', cast: ['dheri', 12, 32], pot: true, start: ['N:Aan maraq karinno!'], // the watermelon does not fit
      beats: [['yaanyo', 'drop', '!pot'], ['karooto', 'drop', '!pot'], ['basal', 'drop', '!cry', '!pot'], ['baradho', 'drop', '!pot'], ['qare', 'grow', '!startle', '!splash']],
      end: 'N:Waa macaan!' },
    { set: 'dawn room', start: ['N:Subax wanaagsan!'], // the egg moves
      beats: [['canjeero', 'walk', '!eat'], ['malab', 'walk', '!eat'], ['shaah', 'walk', 'N:Wuu kululyahay!', '!shiver'], ['timir', 'walk', '!eat'], ['ukun', 'walk', '!quake', '!startle', '!hatch']],
      end: 'digaagad:Subax wanaagsan!' },
  ],
  numbers: [
    { set: 'day', item: 'timir', start: ['N:Aan tirinno!'], beats: [['n1', 'count'], ['n2', 'count'], ['n3', 'count'], ['n4', 'count'], ['n5', 'count', '!steal', 'N:Daanyeer!']], end: 'daanyeer:Waa macaan!' },
    { set: 'night', item: 'xiddig', start: ['N:Aan tirinno!'], beats: [['n6', 'count'], ['n7', 'count'], ['n8', 'count'], ['n9', 'count'], ['n10', 'count', '!sleep']], end: '*:Habeen wanaagsan!' },
    { set: 'day', item: 'shimbir', start: ['N:Aan tirinno!'], beats: [['n11', 'count'], ['n12', 'count'], ['n13', 'count'], ['n14', 'count'], ['n15', 'count', '!tumble']], end: 'N:Duul!' },
    { set: 'eve', item: 'balanbaalis', start: ['N:Aan tirinno!'], beats: [['n16', 'count'], ['n17', 'count'], ['n18', 'count'], ['n19', 'count'], ['n20', 'count', '!hop']], end: 'N:Waa qurux!' },
  ],
  body: [
    { set: 'day river', start: ['!tumble', 'N:Aan maydhanno!'], beats: [['madax', 'mud', '!splash'], ['il', 'mud', '!splash'], ['dheg', 'mud', '!splash'], ['san', 'mud', '!splash'], ['af', 'mud', '!splash', '!shiver']], end: 'N:Waa qurux!' },
    { set: 'day', start: ['N:Aan ciyaarno!'], beats: [['gacan', 'fly', '!hop'], ['far', 'fly', '!hop'], ['lug', 'fly', '!hop'], ['cag', 'fly', '!hop'], ['jilib', 'fly', '!tumble']] },
    { set: 'room', cast: ['muraayad', 10, 32], brief: true, start: ['!hop', '!startle'], beats: [['timo', 'fly', '!hop'], ['ilig', 'fly'], ['carrab', 'fly', '!shiver'], ['qoor', 'fly', '!hop'], ['calool', 'fly', '!quake']], end: 'N:Waan gaajaysnahay!' },
    { set: 'room', cast: ['dhakhtar', 10, 34], brief: true, start: ['dhakhtar:Kaalay!'], beats: [['garab', 'fly'], ['suxul', 'fly', '!hop'], ['dhaban', 'fly'], ['ciddi', 'fly'], ['wadne', 'fly', '!quake']], end: 'dhakhtar:Hagaag!' },
  ],
  home: [
    { set: 'day', start: ['N:Guri!'], beats: [['guri', 'grow'], ['albaab', 'walk', '!room'], ['daaqad', 'fly'], ['miis', 'walk'], ['kursi', 'walk', '!break']], end: 'N:Raalli ahow!' },
    { set: 'eve room', start: ['!shiver'], beats: [['fure', 'box'], ['sariir', 'walk'], ['barkin', 'drop'], ['buste', 'drop'], ['nal', 'walk', '!sleep']], end: '*:Habeen wanaagsan!' },
    { set: 'room', start: ['N:Aan ciyaarno!'], beats: [['koob', 'box', '!drum'], ['saxan', 'box', '!drum'], ['qaaddo', 'box', '!drum'], ['fargeeto', 'box', '!drum'], ['dheri', 'box', '!drum', '!quake', '!startle']] },
    { set: 'room', start: ['!quake', '!startle'], beats: [['saacad', 'box', '!drum'], ['buug', 'box'], ['qalin', 'box'], ['muraayad', 'box', '!startle'], ['taleefan', 'box', '!drum', 'N:Hooyo!']], end: '*:Waan ku jeclahay!' },
  ],
  clothes: [
    { set: 'day', go: true, start: ['!blow', 'N:Aaway dharkaygii?'], // the animals are wearing his clothes
      beats: [['shaati', 'by ri', 'B:Raalli ahow!'], ['surwaal', 'by dameer'], ['kabo', 'by digaagad', 'B:Raalli ahow!'], ['sigisaan', 'by jiir'], ['koofiyad', 'by geri', 'B:Raalli ahow!']],
      end: 'N:Mahadsanid!' },
    { set: 'day', start: ['*:Ciid wanaagsan!'], beats: [['goonno', 'by gabar'], ['dirac', 'by hooyo'], ['guntiino', 'by ayeeyo'], ['macawis', 'by awoowe'], ['garbasaar', 'by habaryar']], end: '*:Ciid wanaagsan!' },
    { set: 'day', start: ['!blow', '!shiver', 'N:Waa qabow!'], beats: [['funaanad', 'drop', '!shiver'], ['jaakad', 'drop', '!shiver'], ['suun', 'box'], ['dacas', 'box'], ['xijaab', 'by hooyo', '!sweat']], end: 'N:Way kulushahay!' },
    { set: 'day', go: true, start: ['N:Aan tagno!'], beats: [['ookiyaale', 'box'], ['kaatun', 'hide'], ['silsilad', 'hide'], ['dallad', 'drop', '!float', 'N:Duul!'], ['boorso', 'grow']], end: 'N:Aan tagno!' },
  ],
  nature: [
    { set: 'day', start: ['!hop'], beats: [['daruur', 'fly'], ['roob', 'drop', '!wet', '!shiver'], ['dabayl', 'fly', '!blow'], ['qorrax', 'grow', '!hop'], ['dayax', 'fly', '!sleep']], end: '*:Habeen wanaagsan!' },
    { set: 'day', start: ['!hop'], beats: [['geed', 'grow'], ['ubax', 'grow'], ['caws', 'grow', '!eat'], ['caleen', 'drop'], ['dhagax', 'walk', '!quake', '!startle']], end: 'N:Waa qurux!' },
    { set: 'day', go: true, start: ['N:Aan tagno!'], beats: [['lamadegaan', 'walk'], ['buur', 'grow', '!hop'], ['webi', 'walk', '!splash'], ['bad', 'walk', '!splash'], ['jasiirad', 'walk']], end: 'N:Aan tagno!' },
    { set: 'eve', start: ['N:Aan tagno!'], beats: [['hillaac', 'drop', '!quake', '!startle'], ['baraf', 'drop', '!shiver'], ['dab', 'grow'], ['habeen', 'fly', '!sleep'], ['maalin', 'fly', '!wake']], end: 'N:Hooyo, waan imid!', mother: true },
  ],
};

// Every spoken line in a story, without the speaker.
export const storyLines = (s) => [...s.start, ...s.beats.flatMap((b) => b.slice(2)), s.end || '!'].filter((x) => !x.startsWith('!')).map((x) => x.slice(x.indexOf(':') + 1));
