// The big child used for the body unit. Hot spots are [x, y, radius] in a 400 x 640 box.
const SK = '#A56C48', SD = '#8F5A3A', HR = '#2B211D';
export const SPOTS = {
  madax: [200, 92, 58], il: [153, 172, 34], dheg: [322, 186, 34], san: [200, 204, 25], af: [200, 248, 32],
  gacan: [54, 262, 44], far: [77, 222, 24], lug: [240, 512, 38], cag: [158, 614, 38], jilib: [162, 536, 30],
  timo: [200, 66, 52], ilig: [190, 239, 20], carrab: [202, 262, 20], qoor: [200, 298, 26], calool: [200, 402, 48],
  garab: [272, 324, 36], suxul: [333, 398, 32], dhaban: [120, 226, 30], ciddi: [77, 210, 18], wadne: [226, 350, 30],
};
export const VIEW = { 1: [60, 20, 280, 280], 2: [0, 170, 400, 480], 3: [40, 20, 320, 440], 4: [0, 130, 400, 320] };
// Where there is room, the head is never cut off.
export const ROOMY = { 2: [0, 20, 400, 630], 4: [0, 20, 400, 430] };
export function bodyFig() {
  const finger = (x1, y1, x2, y2) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${SK}" stroke-width="15" stroke-linecap="round"/><ellipse cx="${x2}" cy="${y2 - 2}" rx="4.500" ry="5.500" fill="#F0C7AE"/>`;
  return `
  <ellipse cx="200" cy="632" rx="100" ry="9" fill="#1F3F4A" opacity=".12"/>
  <path d="M165 470 L162 600" stroke="${SK}" stroke-width="44" stroke-linecap="round"/><path d="M235 470 L238 600" stroke="${SK}" stroke-width="44" stroke-linecap="round"/>
  <path d="M148 533 q14 10 28 0 M224 533 q14 10 28 0" stroke="${SD}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M186 606 C186 592 140 590 124 612 C118 626 126 630 136 630 L180 630 Q188 630 186 606Z" fill="${SK}"/><path d="M214 606 C214 592 260 590 276 612 C282 626 274 630 264 630 L220 630 Q212 630 214 606Z" fill="${SK}"/>
  <path d="M129 618 q3 -5 6 0 M138 613 q3 -5 6 0 M265 618 q3 -5 6 0 M256 613 q3 -5 6 0" stroke="${SD}" stroke-width="3" fill="none"/>
  <path d="M140 430 h120 l6 62 q-30 12 -58 2 l-8 -30 l-8 30 q-28 10 -58 -2z" fill="#2F6F77"/>
  <path d="M268 330 Q322 352 334 398 Q342 432 336 462" stroke="${SK}" stroke-width="32" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="337" cy="474" r="22" fill="${SK}"/><path d="M328 480 v18 M338 484 v18 M348 480 v16" stroke="${SK}" stroke-width="11" stroke-linecap="round"/>
  <path d="M132 330 Q86 352 74 330 Q62 312 58 284" stroke="${SK}" stroke-width="32" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="56" cy="266" r="26" fill="${SK}"/>${finger(38, 252, 24, 222)}${finger(48, 246, 41, 209)}${finger(60, 246, 60, 204)}${finger(70, 250, 78, 212)}<path d="M76 270 L98 254" stroke="${SK}" stroke-width="15" stroke-linecap="round"/>
  <rect x="180" y="270" width="40" height="50" rx="16" fill="${SD}"/>
  <path d="M182 306 Q200 322 218 306 L262 316 Q278 324 276 346 L266 440 Q200 456 134 440 L124 346 Q122 324 138 316Z" fill="#E9B872"/>
  <path d="M182 306 Q200 322 218 306" fill="none" stroke="#D39E55" stroke-width="5"/>
  <path d="M226 342 c-6 -9 -20 -2 -13 9 l13 13 l13 -13 c7 -11 -7 -18 -13 -9z" fill="#D9534F"/>
  <path d="M170 416 q30 14 60 0" stroke="#D39E55" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="80" cy="186" r="22" fill="${SD}"/><circle cx="320" cy="186" r="22" fill="${SD}"/><circle cx="82" cy="186" r="11" fill="${SK}"/><circle cx="318" cy="186" r="11" fill="${SK}"/>
  <ellipse cx="200" cy="172" rx="120" ry="114" fill="${SK}"/>
  <path d="M80 160 C70 60 140 36 200 36 C260 36 330 60 320 160 C312 118 280 104 200 104 C120 104 88 118 80 160Z" fill="${HR}"/>
  <g fill="${HR}"><circle cx="120" cy="80" r="24"/><circle cx="156" cy="56" r="26"/><circle cx="200" cy="46" r="28"/><circle cx="244" cy="56" r="26"/><circle cx="280" cy="80" r="24"/></g>
  <path d="M132 142 q20 -14 40 0 M228 142 q20 -14 40 0" stroke="${HR}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <ellipse cx="153" cy="174" rx="19" ry="21" fill="#fff"/><ellipse cx="247" cy="174" rx="19" ry="21" fill="#fff"/><circle cx="155" cy="176" r="13" fill="#231A16"/><circle cx="245" cy="176" r="13" fill="#231A16"/><circle cx="160" cy="170" r="4.500" fill="#fff"/><circle cx="250" cy="170" r="4.500" fill="#fff"/>
  <path d="M188 206 q12 12 24 0" stroke="${SD}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <ellipse cx="120" cy="222" rx="18" ry="12" fill="#D9745E" opacity=".45"/><ellipse cx="280" cy="222" rx="18" ry="12" fill="#D9745E" opacity=".45"/>
  <path d="M160 232 Q200 240 240 232 Q236 278 200 278 Q164 278 160 232Z" fill="#7C3A36"/><path d="M168 234 Q200 241 232 234 L230 246 Q200 252 170 246Z" fill="#fff"/><path d="M184 236 v12 M200 238 v12 M216 236 v12" stroke="#D8DEE0" stroke-width="2"/><ellipse cx="201" cy="266" rx="22" ry="11" fill="#EE8E8A"/>`;
}
export function bodyPic(id) {
  const [x, y, r] = SPOTS[id]; const s = Math.max(r * 2.9, 88);
  return `<svg class="pic" viewBox="${x - s} ${y - s} ${s * 2} ${s * 2}" aria-hidden="true"><defs><mask id="m-${id}"><rect x="-300" y="-300" width="1200" height="1400" fill="#fff"/><circle cx="${x}" cy="${y}" r="${r}" fill="#000"/></mask></defs><rect x="${x - s}" y="${y - s}" width="${s * 2}" height="${s * 2}" rx="${s * .2}" fill="#E3EFEE"/>${bodyFig()}<rect x="${x - s}" y="${y - s}" width="${s * 2}" height="${s * 2}" fill="#F1F6F6" opacity=".55" mask="url(#m-${id})"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="${s * .1}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#E0962F" stroke-width="${s * .055}"/></svg>`;
}
