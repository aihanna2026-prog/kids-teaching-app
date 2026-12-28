// Portraits of the family, all from one drawing so they look related.
const S = { a: ['#8D5A3B', '#7A4B30'], b: ['#A56C48', '#8F5A3A'], c: ['#6F4530', '#5D3826'] };
export function person(o = {}) {
  const [sk, sh] = S[o.skin || 'a'];
  const kid = o.kid, ry = kid ? 24 : 25, cy = kid ? 48 : 45, rx = kid ? 24 : 22;
  const hair = o.hair || '#2B211D', cl = o.top || '#2F6F77';
  let back = '', front = '', body = `<path d="M14 100 C14 78 32 72 50 72 C68 72 86 78 86 100Z" fill="${cl}"/>`;
  if (o.hijab) {
    back = `<path d="M50 12 C26 12 20 34 21 54 C22 74 16 84 18 92 C34 100 66 100 82 92 C84 84 78 74 79 54 C80 34 74 12 50 12Z" fill="${o.hijab}"/>`;
    front = `<path d="M50 14 C28 14 24 34 25 52 C27 70 38 77 50 77 C62 77 73 70 75 52 C76 34 72 14 50 14Z M50 25 C62 25 69 36 68 49 C67 62 59 69 50 69 C41 69 33 62 32 49 C31 36 38 25 50 25Z" fill="${o.hijab}" fill-rule="evenodd"/><path d="M27 62 Q50 92 76 66 Q70 90 40 90 Q28 80 27 62Z" fill="#000" opacity=".08"/>`;
  } else if (o.braids) {
    back = `<path d="M50 16 C26 16 22 40 24 52 L18 78 q6 7 12 1 L32 50 L68 50 L70 79 q6 6 12 -1 L76 52 C78 40 74 16 50 16Z" fill="${hair}"/><circle cx="23" cy="70" r="4.5" fill="#E9B872"/><circle cx="77" cy="70" r="4.5" fill="#E9B872"/>`;
    front = `<path d="M28 44 C30 24 44 22 50 27 C56 22 70 24 72 44 C66 36 58 33 50 33 C42 33 34 36 28 44Z" fill="${hair}"/>`;
  } else if (o.bald !== true) {
    front = `<path d="M27 ${cy - 2} C24 14 76 14 73 ${cy - 2} C69 ${cy - 14} 62 ${cy - 15} 50 ${cy - 15} C38 ${cy - 15} 31 ${cy - 14} 27 ${cy - 2}Z" fill="${hair}"/>`;
  }
  const ears = o.hijab ? '' : `<circle cx="${50 - rx}" cy="${cy + 3}" r="5" fill="${sh}"/><circle cx="${50 + rx}" cy="${cy + 3}" r="5" fill="${sh}"/>`;
  const beard = o.beard ? `<path d="M29 ${cy + 4} C29 ${cy + 34} 71 ${cy + 34} 71 ${cy + 4} C68 ${cy + 14} 60 ${cy + 11} 50 ${cy + 11} C40 ${cy + 11} 32 ${cy + 14} 29 ${cy + 4}Z" fill="${o.beard}"/>` : '';
  const cap = o.cap ? `<path d="M29 34 C29 16 71 16 71 34 Q50 27 29 34Z" fill="${o.cap}"/><path d="M31 31 Q50 24 69 31" stroke="#E9B872" stroke-width="2.4" stroke-dasharray="3 3" fill="none"/>` : '';
  const hat = o.straw ? `<ellipse cx="50" cy="31" rx="36" ry="7" fill="#DDB36A"/><path d="M32 30 C33 10 67 10 68 30Z" fill="#E9C784"/><path d="M32 28 Q50 34 68 28" stroke="#C8795A" stroke-width="3" fill="none"/>` : '';
  const gl = o.glasses ? `<g fill="none" stroke="#39464B" stroke-width="2"><circle cx="41" cy="${cy + 2}" r="7"/><circle cx="59" cy="${cy + 2}" r="7"/><path d="M48 ${cy + 1} h4"/></g>` : '';
  const old = o.old ? `<path d="M33 ${cy + 13} q3 3 6 2 M67 ${cy + 13} q-3 3 -6 2" stroke="${sh}" stroke-width="1.6" fill="none"/>` : '';
  const brow = `<path d="M37 ${cy - 6} q4 -3 8 0 M55 ${cy - 6} q4 -3 8 0" stroke="${o.old ? '#D9D6D0' : '#2B211D'}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  return `${back}${body}<rect x="42" y="62" width="16" height="16" rx="7" fill="${sh}"/>${ears}
  <ellipse cx="50" cy="${cy}" rx="${rx}" ry="${ry}" fill="${sk}"/>${beard}
  <circle cx="41" cy="${cy + 2}" r="3.1" fill="#231A16"/><circle cx="59" cy="${cy + 2}" r="3.1" fill="#231A16"/><circle cx="42" cy="${cy + 1}" r="1" fill="#fff"/><circle cx="60" cy="${cy + 1}" r="1" fill="#fff"/>
  ${brow}<ellipse cx="34" cy="${cy + 10}" rx="4" ry="2.6" fill="#D9745E" opacity=".35"/><ellipse cx="66" cy="${cy + 10}" rx="4" ry="2.6" fill="#D9745E" opacity=".35"/>
  <path d="M42 ${cy + 13} Q50 ${cy + 21} 58 ${cy + 13}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>${old}${front}${cap}${hat}${gl}${o.add || ''}`;
}
const mini = (o, x) => `<g transform="translate(${x} 62) scale(.36)"><circle cx="50" cy="50" r="52" fill="#fff"/><circle cx="50" cy="50" r="48" fill="#DCEBEA"/><svg x="2" y="2" width="96" height="96" viewBox="0 0 100 100">${person(o)}</svg></g>`;
const MUM = { hijab: '#C8795A', top: '#A95F43' }, DAD = { beard: '#2B211D', top: '#2F6F77', skin: 'a' };
export const PEOPLE = {
  hooyo: person(MUM),
  aabbe: person(DAD),
  walaal: `<g transform="translate(-16 2) scale(.82)">${person({ kid: 1, top: '#E9B872' })}</g><g transform="translate(36 22) scale(.72)">${person({ kid: 1, top: '#5B9AA0', skin: 'b' })}</g>`,
  gabar: person({ kid: 1, braids: 1, top: '#EFA0B4' }),
  wiil: person({ kid: 1, top: '#5FA86B' }),
  ayeeyo: person({ hijab: '#7D8FB3', top: '#66779A', glasses: 1, old: 1, skin: 'b' }),
  awoowe: person({ beard: '#EDEAE4', hair: '#EDEAE4', cap: '#F7F3EA', top: '#CBB892', old: 1 }),
  ilmo: `<path d="M12 100 C8 70 28 62 50 62 C72 62 92 70 88 100Z" fill="#BFDAD9"/><circle cx="50" cy="46" r="29" fill="#A56C48"/><circle cx="21" cy="49" r="5" fill="#8F5A3A"/><circle cx="79" cy="49" r="5" fill="#8F5A3A"/><path d="M40 20 q10 -10 14 0 q8 -5 6 4 q-10 -4 -20 -4z" fill="#2B211D"/><circle cx="39" cy="47" r="4" fill="#231A16"/><circle cx="61" cy="47" r="4" fill="#231A16"/><circle cx="40.500" cy="45.500" r="1.300" fill="#fff"/><circle cx="62.500" cy="45.500" r="1.300" fill="#fff"/><ellipse cx="30" cy="57" rx="5" ry="3" fill="#E9806A" opacity=".45"/><ellipse cx="70" cy="57" rx="5" ry="3" fill="#E9806A" opacity=".45"/><circle cx="50" cy="61" r="8" fill="#E9B872"/><circle cx="50" cy="61" r="3.500" fill="#fff"/><path d="M14 86 Q50 72 86 86" stroke="#fff" stroke-width="4" fill="none" opacity=".7"/>`,
  nin: person({ top: '#66779A', skin: 'c' }),
  naag: person({ hijab: '#5FA08A', top: '#4C8571', skin: 'c' }),
  adeer: person({ beard: '#3A2C25', top: '#4F8C92', cap: '#2F6F77' }) + mini(DAD, 64),
  eeddo: person({ hijab: '#2F6F77', top: '#24585F' }) + mini(DAD, 64),
  abti: person({ top: '#D08A5F', skin: 'b' }) + mini(MUM, 64),
  habaryar: person({ hijab: '#E0A05A', top: '#C98743', skin: 'b' }) + mini(MUM, 64),
  saaxiib: `<g transform="translate(-13 14) scale(.74)">${person({ kid: 1, top: '#4A8FC7' })}</g><g transform="translate(39 14) scale(.74)">${person({ kid: 1, top: '#E9B872', skin: 'c' })}</g><path d="M50 4 c-4 -6 -13 -1 -8 6 l8 8 l8 -8 c5 -7 -4 -12 -8 -6z" fill="#E07A6B"/>`,
  macallin: `<rect x="4" y="6" width="92" height="58" rx="6" fill="#2F6F77"/><rect x="4" y="6" width="92" height="58" rx="6" fill="none" stroke="#C99A5B" stroke-width="4"/><path d="M12 26 h10 M12 36 h8 M78 24 h10 M80 34 h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>${person({ glasses: 1, top: '#F1E3C8', skin: 'a' })}`,
  dhakhtar: person({ top: '#FFFFFF', skin: 'c', add: '<path d="M34 74 Q34 92 48 92 M66 74 Q68 84 62 88" stroke="#39464B" stroke-width="3" fill="none"/><circle cx="50" cy="92" r="4.500" fill="#8CA3A8"/><rect x="68" y="86" width="12" height="4" rx="1" fill="#D9534F"/><rect x="72" y="82" width="4" height="12" rx="1" fill="#D9534F"/>' }),
  beeraley: person({ straw: 1, top: '#5FA86B', skin: 'c', add: '<path d="M84 100 V66" stroke="#5FA86B" stroke-width="3"/><path d="M84 78 q-12 -2 -12 -12 q12 0 12 12 M84 72 q0 -12 12 -12 q0 12 -12 12" fill="#7CC285"/>' }),
  kalluumayste: person({ cap: '#4A8FC7', top: '#66A5A8', beard: '#3A2C25', add: '<path d="M82 100 L92 20 Q98 22 97 56" stroke="#8A6A45" stroke-width="2.500" fill="none"/><path d="M88 66 q9 -8 16 0 q-7 9 -16 0z M89 66 l-6 -5 v10z" fill="#5C9ED0"/>' }),
  darawal: person({ top: '#2E3F55', skin: 'b', add: '<circle cx="50" cy="96" r="19" fill="none" stroke="#39464B" stroke-width="5"/><path d="M31 95 h38 M50 95 v10" stroke="#39464B" stroke-width="4"/><circle cx="31" cy="91" r="5" fill="#A56C48"/><circle cx="69" cy="91" r="5" fill="#A56C48"/>' }),
};
