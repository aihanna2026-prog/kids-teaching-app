import { ICONS } from './icons.js';
import { PEOPLE } from './people.js';
import { bodyPic, SPOTS } from './bodyfig.js';
import { ALL_WORDS } from './content.js';

const T = '#2F6F77', G = '#E9B872', M = '#BFDAD9';
const blob = (c) => `<path d="M50 10 C74 6 92 24 90 48 C92 74 74 92 50 90 C24 93 8 74 11 49 C8 24 26 7 50 10Z" fill="${c}" ${c === '#FFFFFF' ? 'stroke="#C9D8D8" stroke-width="3"' : ''}/><path d="M28 34 Q34 20 50 20" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity="${c === '#FFFFFF' ? 0 : .45}"/>${c === '#FFFFFF' ? '<path d="M66 78 Q78 72 80 58" stroke="#DCE7E7" stroke-width="7" stroke-linecap="round" fill="none"/>' : ''}`;
const date = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="6.500" ry="10" fill="#8A4B2A"/><path d="M-2.500 -5 q-2 5 0 9" stroke="#C98A5C" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-3 -9 q3 -3 6 0" stroke="#D9B26A" stroke-width="2.500" fill="none"/></g>`;
export const datePic = () => `<svg viewBox="-10 -14 20 28" aria-hidden="true">${date(0, 0)}</svg>`;

function numberPic(n) {
  let d = ''; const rows = Math.ceil(n / 5), h = 13;
  for (let i = 0; i < n; i++) { const r = Math.floor(i / 5); const inRow = Math.min(5, n - r * 5); d += `<circle cx="${50 + ((i % 5) - (inRow - 1) / 2) * 13}" cy="${(rows > 2 ? 61 : 68) + r * (rows > 2 ? 10.5 : h)}" r="${rows > 2 ? 4.4 : 5.2}" fill="${r % 2 ? G : T}"/>`; }
  return `<rect x="4" y="4" width="92" height="92" rx="22" fill="#F1F6F6"/><text x="50" y="47" text-anchor="middle" font-size="46" font-weight="700" font-family="Quicksand" fill="#1F3F4A">${n}</text>${d}`;
}

const CUSTOM = {
  biyo: '<path d="M26 16 h48 l-6 66 q-1 8 -9 8 h-18 q-8 0 -9 -8z" fill="#E6F2F6"/><path d="M28 36 q11 -6 22 0 t22 0 l-4 44 q-1 7 -8 7 h-20 q-7 0 -8 -7z" fill="#6DB7DC"/><path d="M28 36 q11 -6 22 0 t22 0 l-.6 7 q-10 5 -21 0 t-20 0z" fill="#9AD2EC"/><path d="M36 46 l3 30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>',
  canjeero: '<ellipse cx="50" cy="58" rx="44" ry="30" fill="#DDE8E8"/><ellipse cx="50" cy="54" rx="42" ry="28" fill="#fff"/><ellipse cx="50" cy="51" rx="35" ry="23" fill="#E8BE7C"/><path d="M50 51 m0 0 c4 -4 9 0 6 5 c-5 6 -17 3 -17 -6 c0 -11 18 -14 26 -4 c8 13 -10 22 -26 18 c-18 -6 -16 -26 2 -31" fill="none" stroke="#C99350" stroke-width="3" stroke-linecap="round"/><g fill="#C99350"><circle cx="28" cy="48" r="1.700"/><circle cx="70" cy="58" r="1.700"/><circle cx="60" cy="36" r="1.700"/><circle cx="36" cy="64" r="1.700"/></g>',
  timir: `<ellipse cx="50" cy="72" rx="44" ry="18" fill="#DDE8E8"/><ellipse cx="50" cy="68" rx="42" ry="16" fill="#fff"/>${date(26, 56, 1.5, 62)}${date(74, 56, 1.5, -62)}${date(50, 62, 1.6, 90)}${date(38, 38, 1.5, 28)}${date(63, 37, 1.5, -28)}`,
  khudaar: `<svg x="8" y="4" width="46" height="46" viewBox="0 0 32 32">${ICONS.broccoli}</svg><svg x="46" y="2" width="48" height="48" viewBox="0 0 32 32">${ICONS.karooto}</svg><svg x="26" y="14" width="46" height="46" viewBox="0 0 32 32">${ICONS.yaanyo}</svg><path d="M8 48 h84 l-9 38 q-2 8 -10 8 h-46 q-8 0 -10 -8z" fill="#D9A65E"/><path d="M12 60 h76 M15 74 h70 M30 48 l5 46 M50 48 v46 M70 48 l-5 46" stroke="#B98443" stroke-width="3"/><rect x="4" y="44" width="92" height="9" rx="4.500" fill="#E9BE7C"/>`,
  miis: '<rect x="6" y="30" width="88" height="13" rx="6" fill="#C98F57"/><path d="M17 43 l-4 44 M83 43 l4 44" stroke="#A97240" stroke-width="9" stroke-linecap="round"/><path d="M20 52 h60" stroke="#B98049" stroke-width="7"/><path d="M12 34 h50" stroke="#E0AE79" stroke-width="3" stroke-linecap="round"/>',
  barkin: '<path d="M12 28 Q50 18 88 28 Q95 50 88 72 Q50 82 12 72 Q5 50 12 28Z" fill="#fff" stroke="#C9DEDD" stroke-width="3"/><path d="M12 28 l-6 -7 M88 28 l6 -7 M12 72 l-6 7 M88 72 l6 7" stroke="#E9B872" stroke-width="5" stroke-linecap="round"/><path d="M30 34 q20 7 40 0 M30 66 q20 -7 40 0" stroke="#D5E5E4" stroke-width="4" fill="none" stroke-linecap="round"/>',
  buste: '<path d="M12 20 h76 v52 q0 14 -14 14 h-62z" fill="#5B9AA0"/><path d="M12 34 h76 M12 48 h76 M12 62 h76" stroke="#E9B872" stroke-width="4" stroke-dasharray="7 5"/><path d="M12 86 q0 -16 16 -16 h60 q0 16 -16 16z" fill="#3F7C83"/><path d="M14 86 v7 M24 86 v7 M34 86 v7 M44 86 v7 M54 86 v7 M64 86 v7" stroke="#E9B872" stroke-width="3" stroke-linecap="round"/>',
  koob: '<path d="M70 38 h10 q14 2 12 17 q-2 16 -22 16" stroke="#3F8A93" stroke-width="8" fill="none"/><path d="M14 24 h60 v46 q0 18 -18 18 h-24 q-18 0 -18 -18z" fill="#4F9AA2"/><ellipse cx="44" cy="25" rx="30" ry="7" fill="#2F6F77"/><path d="M14 48 h60 v9 h-60z" fill="#E9B872"/><path d="M23 38 v34" stroke="#fff" stroke-width="5" opacity=".35" stroke-linecap="round"/>',
  saxan: '<circle cx="50" cy="50" r="43" fill="#fff" stroke="#CFE0DF" stroke-width="3"/><circle cx="50" cy="50" r="36" fill="none" stroke="#4F9AA2" stroke-width="4" stroke-dasharray="8 5"/><circle cx="50" cy="50" r="26" fill="#EDF5F5"/>',
  fargeeto: '<path d="M50 52 V90" stroke="#90A6AC" stroke-width="10" stroke-linecap="round"/><path d="M32 10 v24 q0 20 18 20 q18 0 18 -20 v-24" fill="none" stroke="#A9BCC1" stroke-width="7" stroke-linecap="round"/><path d="M44 10 v26 M56 10 v26" stroke="#A9BCC1" stroke-width="7" stroke-linecap="round"/><path d="M34 38 h32 q-2 16 -16 16 q-14 0 -16 -16z" fill="#A9BCC1"/>',
  dheri: '<path d="M14 40 h72 q4 48 -20 50 h-32 q-24 -2 -20 -50z" fill="#5C6B72"/><rect x="8" y="33" width="84" height="11" rx="5.500" fill="#77888F"/><path d="M22 33 q28 -20 56 0z" fill="#8FA0A6"/><circle cx="50" cy="19" r="6" fill="#E9B872"/><path d="M14 52 h-8 M86 52 h8" stroke="#77888F" stroke-width="8" stroke-linecap="round"/><path d="M26 54 q0 20 8 27" stroke="#8FA0A6" stroke-width="5" fill="none" stroke-linecap="round"/>',
  shaati: '<path d="M34 12 L10 26 L16 50 L26 47 V88 q24 5 48 0 V47 L84 50 L90 26 L66 12 L50 24Z" fill="#6FA9D6"/><path d="M34 12 L50 24 L66 12 L61 8 Q50 14 39 8Z" fill="#fff"/><path d="M50 24 V90" stroke="#4F8BBB" stroke-width="3"/><g fill="#fff"><circle cx="50" cy="38" r="2.600"/><circle cx="50" cy="54" r="2.600"/><circle cx="50" cy="70" r="2.600"/></g><rect x="58" y="42" width="12" height="13" rx="3" fill="#5897C8"/>',
  goonno: '<rect x="30" y="12" width="40" height="11" rx="5" fill="#C06D86"/><path d="M31 23 h38 L90 82 Q50 98 10 82Z" fill="#E08DA4"/><path d="M42 24 L32 90 M50 24 V92 M58 24 L68 90" stroke="#C97089" stroke-width="3" fill="none"/><path d="M12 77 Q50 93 88 77" stroke="#fff" stroke-width="4" fill="none" stroke-dasharray="3 6" stroke-linecap="round"/>',
  dirac: '<path d="M38 10 Q50 20 62 10 L94 40 L84 56 L76 52 L88 88 Q50 98 12 88 L24 52 L16 56 L6 40Z" fill="#8E6BB0"/><path d="M38 10 Q50 20 62 10 L58 30 Q50 36 42 30Z" fill="#F0CD85"/><path d="M14 82 Q50 92 86 82" stroke="#F0CD85" stroke-width="6" fill="none"/><g fill="#C9AEE0"><circle cx="38" cy="50" r="4"/><circle cx="62" cy="50" r="4"/><circle cx="50" cy="66" r="4"/><circle cx="30" cy="70" r="4"/><circle cx="70" cy="70" r="4"/></g>',
  guntiino: '<path d="M30 14 L48 12 Q44 34 74 40 L86 88 Q50 98 14 88 L28 42 Z" fill="#D9643F"/><path d="M30 14 L48 12 Q46 38 74 40 L78 54 Q34 52 30 14Z" fill="#EE8B4E"/><path d="M29 44 Q50 52 77 52" stroke="#F6D38E" stroke-width="4" fill="none"/><path d="M20 66 Q50 76 81 66 M17 77 Q50 88 84 77" stroke="#F6D38E" stroke-width="4" fill="none" stroke-dasharray="6 4"/><circle cx="37" cy="13" r="8" fill="#F6D38E"/>',
  macawis: '<path d="M22 14 h56 l6 72 q-34 9 -68 0z" fill="#3F8F88"/><path d="M20 30 h60 M19 46 h62 M17 62 h66 M16 78 h68" stroke="#F0CD85" stroke-width="4"/><path d="M34 14 l-4 76 M50 14 v77 M66 14 l4 76" stroke="#7CC3B8" stroke-width="4"/><path d="M20 12 h60 q3 0 3 5 t-3 5 h-60 q-3 0 -3 -5 t3 -5z" fill="#2F6F69"/>',
  garbasaar: '<path d="M6 20 Q50 6 94 20 Q86 58 50 88 Q14 58 6 20Z" fill="#E3A24C"/><path d="M16 27 Q50 15 84 27 Q76 54 50 76 Q24 54 16 27Z" fill="none" stroke="#fff" stroke-width="3.500" stroke-dasharray="5 5"/><g fill="#C5602F"><circle cx="50" cy="36" r="6"/><circle cx="34" cy="38" r="3.500"/><circle cx="66" cy="38" r="3.500"/><circle cx="50" cy="55" r="3.500"/></g><g stroke="#C5602F" stroke-width="3" stroke-linecap="round"><path d="M10 34 l-5 8 M17 48 l-6 8 M27 62 l-5 9 M38 74 l-3 10 M50 85 v11 M62 74 l3 10 M73 62 l5 9 M83 48 l6 8 M90 34 l5 8"/></g>',
  suun: '<path d="M10 50 a40 27 0 1 1 80 0 a40 27 0 1 1 -80 0z M20 50 a30 17 0 1 0 60 0 a30 17 0 1 0 -60 0z" fill="#9A6238" fill-rule="evenodd"/><rect x="34" y="61" width="30" height="22" rx="5" fill="none" stroke="#E9B872" stroke-width="6"/><path d="M50 72 h16" stroke="#E9B872" stroke-width="5" stroke-linecap="round"/><g fill="#6F4324"><circle cx="74" cy="66" r="2.500"/><circle cx="81" cy="60" r="2.500"/></g>',
  silsilad: '<path d="M16 14 Q18 66 50 72 Q82 66 84 14" fill="none" stroke="#E9B872" stroke-width="5" stroke-dasharray="1 8" stroke-linecap="round"/><path d="M16 14 Q18 66 50 72 Q82 66 84 14" fill="none" stroke="#D49B45" stroke-width="2"/><path d="M50 68 l13 13 l-13 14 l-13 -14z" fill="#3F9AA6"/><path d="M50 68 l5 13 l-5 14 l-5 -14z" fill="#7CC9D2"/>',
  dabayl: '<g fill="none" stroke-linecap="round" stroke-width="8"><path d="M8 38 H58 q16 0 16 -13 q0 -12 -12 -12 q-10 0 -11 9" stroke="#7FB4C4"/><path d="M8 54 H78 q14 0 14 12 q0 11 -11 11 q-9 0 -10 -8" stroke="#A5CEDA"/><path d="M16 70 H44 q11 0 11 9 q0 9 -9 9" stroke="#7FB4C4"/></g>',
  caws: '<path d="M6 90 Q50 78 94 90 V96 H6Z" fill="#A98555"/><g fill="#6CB36E"><path d="M14 90 Q10 56 4 44 Q22 58 24 90Z"/><path d="M30 90 Q28 40 20 24 Q42 46 42 90Z"/><path d="M58 90 Q60 40 76 22 Q74 50 70 90Z"/><path d="M78 90 Q80 60 96 46 Q92 66 90 90Z"/></g><g fill="#4F9A58"><path d="M20 90 Q24 50 32 38 Q34 60 34 90Z"/><path d="M42 90 Q46 34 52 14 Q60 44 60 90Z"/><path d="M66 90 Q74 56 86 40 Q84 66 80 90Z"/></g>',
  caleen: '<path d="M18 84 C8 40 40 10 88 12 C92 60 62 94 18 84Z" fill="#6CB36E"/><path d="M18 84 C14 60 40 30 88 12 C62 40 40 60 18 84Z" fill="#83C785"/><path d="M8 94 Q40 56 84 16 M38 62 v-22 M38 62 h24 M56 44 v-18 M56 44 h20" stroke="#3F7F4A" stroke-width="4" fill="none" stroke-linecap="round"/>',
  webi: '<rect x="4" y="8" width="92" height="84" rx="20" fill="#8FC48F"/><path d="M58 8 C20 30 84 44 40 62 C22 70 24 82 26 92 H72 C68 78 82 72 84 58 C88 36 54 34 82 8Z" fill="#5FAED8"/><path d="M58 24 q6 -4 12 0 M56 48 q7 -4 14 0 M40 74 q8 -5 16 0" stroke="#fff" stroke-width="3.500" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="22" cy="36" r="9" fill="#4F9A58"/><circle cx="86" cy="80" r="7" fill="#4F9A58"/><circle cx="16" cy="66" r="6" fill="#6CB36E"/>',
  habeen: '<rect x="4" y="4" width="92" height="92" rx="22" fill="#26375C"/><path d="M64 20 a22 22 0 1 0 14 36 a19 19 0 0 1 -14 -36z" fill="#F6DC97"/><g fill="#fff"><circle cx="24" cy="26" r="2.600"/><circle cx="36" cy="44" r="1.800"/><circle cx="20" cy="54" r="2"/><circle cx="84" cy="22" r="2"/></g><path d="M4 78 Q30 60 54 74 T96 70 V76 Q96 96 76 96 H24 Q4 96 4 76Z" fill="#17233F"/>',
  maalin: '<rect x="4" y="4" width="92" height="92" rx="22" fill="#A9DBF0"/><circle cx="50" cy="42" r="17" fill="#FFD25E"/><g stroke="#FFD25E" stroke-width="5" stroke-linecap="round"><path d="M50 12 v6 M50 66 v4 M20 42 h6 M74 42 h6 M29 21 l4 4 M71 21 l-4 4"/></g><path d="M4 78 Q30 60 54 74 T96 70 V76 Q96 96 76 96 H24 Q4 96 4 76Z" fill="#7CC285"/>',
  goobo: `<circle cx="50" cy="50" r="38" fill="${T}"/>`,
  saddexagal: `<path d="M50 12 L90 82 H10Z" fill="${G}" stroke="${G}" stroke-width="8" stroke-linejoin="round"/>`,
  labajibbaarane: '<rect x="14" y="14" width="72" height="72" rx="8" fill="#D48B6C"/>',
  leydi: '<rect x="6" y="28" width="88" height="46" rx="7" fill="#6FA9D6"/>',
  xiddig: '<path d="M50 9 L62 37 L92 40 L69 60 L76 90 L50 74 L24 90 L31 60 L8 40 L38 37Z" fill="#F2C35B" stroke="#F2C35B" stroke-width="6" stroke-linejoin="round"/>',
  dhibic: `<rect x="4" y="4" width="92" height="92" rx="22" fill="#fff"/><circle cx="50" cy="50" r="11" fill="${T}"/>`,
  xariiq: `<rect x="4" y="4" width="92" height="92" rx="22" fill="#fff"/><path d="M20 66 L80 34" stroke="${T}" stroke-width="8" stroke-linecap="round"/>`,
  rinji: '<path d="M22 34 Q50 2 78 34" fill="none" stroke="#8CA0A6" stroke-width="5"/><path d="M18 34 h64 l-5 50 q-1 8 -9 8 h-36 q-8 0 -9 -8z" fill="#C4D3D6"/><ellipse cx="50" cy="35" rx="32" ry="9" fill="#EE9440"/><path d="M24 38 v18 q5 8 9 0 v-6 q4 -5 8 0 v22 q5 8 10 0 V44z" fill="#EE9440"/>',
};
for (let n = 1; n <= 20; n++) CUSTOM['n' + n] = numberPic(n);
Object.assign(CUSTOM, PEOPLE);

const svg = (vb, inner) => `<svg class="pic" viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const XIJAAB = PEOPLE.naag;

export function pic(id) {
  const w = ALL_WORDS.get(id);
  if (w && w.color) return svg('0 0 100 100', blob(w.color));
  if (id !== 'il' && SPOTS[id]) return bodyPic(id);
  if (id === 'il') return bodyPic('il');
  if (id === 'xijaab') return svg('0 0 100 100', XIJAAB.replace(/#5FA08A/g, '#6C86B8').replace(/#4C8571/g, '#566E9C'));
  if (CUSTOM[id]) return svg('0 0 100 100', CUSTOM[id]);
  if (ICONS[id]) return svg('0 0 32 32', ICONS[id]);
  console.error('no picture for', id);
  return svg('0 0 100 100', '<circle cx="50" cy="50" r="30" fill="#ccc"/>');
}
const LINE_ICONS = {
  home: '<path d="M12 50 L50 16 L88 50"/><path d="M24 44 V84 H76 V44"/>',
  back: '<path d="M62 20 L32 50 L62 80"/>',
  sound: '<path d="M16 40 h16 l22 -18 v56 l-22 -18 h-16z" fill="currentColor"/><path d="M68 36 q10 14 0 28 M80 26 q18 24 0 48"/>',
  check: '<path d="M20 54 L42 76 L82 28"/>',
  lock: '<rect x="24" y="44" width="52" height="40" rx="10" fill="currentColor"/><path d="M36 44 V32 q0 -14 14 -14 t14 14 V44"/>',
  parent: '<circle cx="50" cy="34" r="15"/><path d="M20 84 q2 -26 30 -26 t30 26"/>',
  book: '<path d="M50 26 Q34 16 14 20 V76 Q34 72 50 82 Q66 72 86 76 V20 Q66 16 50 26 V82"/>',
  play: '<path d="M34 22 L78 50 L34 78Z" fill="currentColor"/>',
  cards: '<rect x="36" y="12" width="48" height="58" rx="11"/><path d="M22 30 Q16 32 16 40 V76 Q16 88 28 88 H60"/><circle cx="60" cy="41" r="9"/>',
  down: '<path d="M22 38 L50 64 L78 38"/>',
  again: '<path d="M78 40 A32 32 0 1 0 82 56"/><path d="M82 20 V42 H60"/>',
};
export const icon = (n) => `<svg class="icon" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${LINE_ICONS[n]}</svg>`;
export const STAR = (on) => `<svg class="star ${on ? 'on' : ''}" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 9 L62 37 L92 40 L69 60 L76 90 L50 74 L24 90 L31 60 L8 40 L38 37Z" stroke-width="8" stroke-linejoin="round"/></svg>`;
