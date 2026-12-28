// Nirig, the baby camel. One drawing, animated with CSS classes on the wrapper:
// .walk  .happy  .talk  .think
export function camel(cls = '', extra = '') {
  const F = '#E9C08A', D = '#D6A56B', DD = '#C08E56', C = '#FAEAD0', K = '#4B3728';
  const leg = (x, c, k) => `<g class="cm-leg ${k}"><path d="M${x} 176 L${x} 226" stroke="${c}" stroke-width="17" stroke-linecap="round"/><path d="M${x - 10} 234 q1 -11 11 -11 q12 0 13 11 q0 3 -3 3 h-18 q-3 0 -3 -3z" fill="${K}" opacity=".85"/></g>`;
  return `<svg class="camel ${cls}" viewBox="0 0 270 250" aria-hidden="true">
  <ellipse class="cm-shadow" cx="122" cy="238" rx="78" ry="8" fill="#1F3F4A" opacity=".13"/>
  <g class="cm-all">
    <g class="cm-tail"><path d="M62 150 Q42 158 46 186" fill="none" stroke="${D}" stroke-width="7" stroke-linecap="round"/><path d="M46 180 q-9 12 -2 20 q9 -3 8 -19z" fill="${DD}"/></g>
    ${leg(98, D, 'l1')}${leg(160, D, 'l2')}
    <path d="M58 158 C58 128 78 126 88 116 C96 96 124 94 134 114 C142 126 176 124 182 152 C186 184 160 196 120 196 C78 196 58 188 58 158Z" fill="${F}"/>
    <path d="M66 172 C78 192 166 194 180 164 C182 188 156 196 120 196 C88 196 70 190 66 172Z" fill="${D}" opacity=".55"/>
    <path d="M88 117 C96 96 124 94 134 115 C126 108 120 112 112 107 C104 112 96 108 88 117Z" fill="${DD}" opacity=".75"/>
    ${leg(80, F, 'l2')}${leg(142, F, 'l1')}
    <g class="cm-head">
      <path d="M162 156 Q190 142 186 100" fill="none" stroke="${F}" stroke-width="36" stroke-linecap="round"/>
      <g class="cm-ear"><path d="M160 62 q-22 -10 -26 4 q6 14 28 10z" fill="${F}"/><path d="M157 65 q-13 -5 -17 1 q5 7 18 5z" fill="#E8A58E" opacity=".7"/></g>
      <path d="M150 78 C150 46 176 38 198 42 C222 46 232 62 233 78 C254 80 260 92 256 104 C252 119 232 122 216 118 C204 124 188 126 174 118 C158 110 150 96 150 78Z" fill="${F}"/>
      <path d="M222 78 C246 76 262 88 257 104 C252 119 232 122 218 118 C206 112 204 82 222 78Z" fill="${C}"/>
      <path class="cm-tuft" d="M166 50 C160 32 174 26 180 34 C182 20 198 20 199 33 C208 24 218 34 209 46 C196 40 180 42 166 50Z" fill="${DD}"/>
      <ellipse cx="243" cy="88" rx="3" ry="2.2" fill="${K}"/>
      <path class="cm-smile" d="M226 104 Q236 113 249 104" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round"/>
      <path class="cm-open" d="M225 102 Q238 106 249 102 Q246 118 236 117 Q227 116 225 102Z" fill="#8E4A44"/>
      <g class="cm-eye"><ellipse cx="203" cy="78" rx="10.5" ry="12.5" fill="${K}"/><circle cx="207" cy="73" r="4" fill="#fff"/><circle cx="200" cy="83" r="2" fill="#fff" opacity=".8"/>
        <path d="M190 73 Q196 61 209 65 M191 72 q-6 0 -8 -5" fill="none" stroke="${K}" stroke-width="3.2" stroke-linecap="round"/></g>
      <path class="cm-lid" d="M192 80 Q203 88 214 80" fill="none" stroke="${K}" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="190" cy="99" rx="9" ry="6" fill="#EE9A82" opacity=".5"/>
    </g>
    <g class="cm-scarf"><path d="M150 134 Q172 152 204 128 L207 143 Q176 168 148 150Z" fill="#2F6F77"/><path d="M152 143 Q176 158 205 136" fill="none" stroke="#E9B872" stroke-width="3" stroke-dasharray="5 6" stroke-linecap="round"/>
      <path d="M160 152 l-6 30 q10 6 19 1 l2 -29z" fill="#3A8089"/><path d="M155 178 q9 5 18 1" stroke="#E9B872" stroke-width="3" fill="none"/></g>
    ${extra}
  </g></svg>`;
}
// The mother camel at the end of the journey
export const mother = () => camel('mother').replace(/#2F6F77/g, '#C8795A').replace(/#3A8089/g, '#D48B6C');
