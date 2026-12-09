// Illustrations maison façon carnet de voyage (aucune photo tierce).
// Chaque appel génère des identifiants uniques pour les dégradés.
let uid = 0;
const C = {
  night: '#0B1F3A', navy: '#12355B', deep: '#1E5A8C', orange: '#F26B1D', sun: '#FF9A4D',
  lagoon: '#1FA7A3', foam: '#BFE8E4', sand: '#F3E3C3', cream: '#FBF6EC', coral: '#C8382E',
  leaf: '#2F6B4F', leaf2: '#4E8F62', trunk: '#7A5230', kraft: '#E9DCC3',
};

const wrap = (inner, label = '') =>
  `<svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;

const sky = (id, a, b) =>
  `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="220" fill="url(#${id})"/>`;

const palm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M0 110 C8 74 14 34 26 0" stroke="${C.trunk}" stroke-width="7" fill="none" stroke-linecap="round"/>
  <g fill="${C.leaf}">
    <path d="M26 0 C10 -16 -16 -14 -30 0 C-10 -6 8 -4 26 0Z"/>
    <path d="M26 0 C30 -22 54 -32 76 -20 C54 -18 40 -12 26 0Z"/>
    <path d="M26 0 C46 -6 70 4 78 22 C60 10 44 6 26 0Z"/>
    <path d="M26 0 C8 4 -10 20 -12 40 C0 24 12 12 26 0Z"/>
    <path d="M26 0 C20 -18 24 -38 40 -48 C32 -30 30 -16 26 0Z"/>
  </g></g>`;

const waves = (y, color, op = 1) =>
  `<path d="M0 ${y} q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="${color}" stroke-width="3" fill="none" stroke-linecap="round" opacity="${op}"/>`;

const ART = {
  beach(id) {
    return sky(id, '#FFD6AE', '#FFF3E2') +
      `<circle cx="236" cy="70" r="34" fill="${C.sun}"/>
      <rect y="112" width="320" height="40" fill="${C.navy}"/>
      <path d="M0 128 Q80 118 160 130 T320 126 V170 H0Z" fill="${C.lagoon}"/>
      ${waves(140, C.foam, .9)}
      <path d="M0 158 Q70 146 140 158 T320 152 V220 H0Z" fill="${C.sand}"/>
      <path d="M0 164 Q70 152 140 164 T320 158" stroke="${C.cream}" stroke-width="4" fill="none"/>
      ${palm(56, 98, .95)}
      <g transform="translate(206 168)"><path d="M0 0 L46 -26" stroke="${C.navy}" stroke-width="3"/><path d="M14 -30 a34 34 0 0 1 64 8 z" fill="${C.orange}"/><path d="M14 -30 a34 34 0 0 1 20 -10 l12 28z" fill="${C.cream}"/></g>`;
  },
  mountain(id) {
    return sky(id, '#CFE9F1', '#FFF3E2') +
      `<circle cx="70" cy="62" r="26" fill="${C.sun}"/>
      <path d="M0 150 L70 92 L120 120 L190 52 L250 104 L320 80 V220 H0Z" fill="${C.deep}" opacity=".55"/>
      <path d="M0 170 L60 128 L130 150 L200 96 L270 138 L320 120 V220 H0Z" fill="${C.leaf}"/>
      <path d="M0 196 Q80 160 160 184 T320 176 V220 H0Z" fill="${C.leaf2}"/>
      <path d="M150 210 C170 186 160 168 186 150 S 196 112 200 98" stroke="${C.cream}" stroke-width="3" stroke-dasharray="6 7" fill="none" stroke-linecap="round"/>
      <path d="M200 98 V70" stroke="${C.night}" stroke-width="3"/><path d="M200 70 L222 77 L200 84Z" fill="${C.orange}"/>`;
  },
  boat(id) {
    return sky(id, '#FFB47D', '#FFE6CC') +
      `<circle cx="160" cy="118" r="44" fill="${C.orange}"/>
      <rect y="118" width="320" height="102" fill="${C.navy}"/>
      ${waves(140, C.lagoon, .8)}${waves(168, C.lagoon, .55)}${waves(196, C.lagoon, .35)}
      <g transform="translate(96 52)">
        <path d="M60 0 L60 84 L10 84Z" fill="${C.cream}"/>
        <path d="M66 10 L66 84 L112 84Z" fill="${C.cream}" opacity=".92"/>
        <path d="M60 52 L60 64 L28 64Z" fill="${C.orange}"/>
        <path d="M0 92 H130 L118 104 H12Z" fill="${C.night}"/>
        <path d="M60 0 V92" stroke="${C.night}" stroke-width="3"/>
      </g>`;
  },
  food(id) {
    return sky(id, '#F9CFA6', '#F6B98A') +
      `<g fill="${C.cream}" opacity=".35">${[20, 80, 140, 200, 260].map((x, i) => `<circle cx="${x + (i % 2) * 20}" cy="${30 + (i % 3) * 70}" r="8"/>`).join('')}</g>
      <path d="M40 200 C90 120 230 110 290 190 C230 170 120 176 40 200Z" fill="${C.leaf}"/>
      <ellipse cx="160" cy="132" rx="92" ry="62" fill="${C.cream}"/>
      <ellipse cx="160" cy="132" rx="70" ry="46" fill="#FFFDF7" stroke="#EADBC0" stroke-width="3"/>
      <g fill="#C9782E">${[[136, 120], [160, 112], [184, 124], [148, 140], [174, 144]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13"/>`).join('')}</g>
      <g fill="#E3A15A">${[[132, 116], [156, 108], [180, 120], [144, 136], [170, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>
      <circle cx="206" cy="150" r="14" fill="#8CC152"/><circle cx="206" cy="150" r="9" fill="#C8E59A"/>
      <path d="M262 40 V120 M252 40 V70 M272 40 V70 M252 70 Q262 80 272 70" stroke="${C.navy}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  },
  flower(id) {
    const petal = (r) => `<path d="M0 0 C-30 -20 -34 -66 0 -78 C34 -66 30 -20 0 0Z" transform="rotate(${r})"/>`;
    return sky(id, '#FDE7D6', '#F9D2BC') +
      `<g transform="translate(70 170) rotate(-30)" fill="${C.leaf2}"><path d="M0 0 C20 -40 70 -50 100 -30 C70 -10 30 0 0 0Z"/></g>
      <g transform="translate(250 60) rotate(150)" fill="${C.leaf}"><path d="M0 0 C20 -40 70 -50 100 -30 C70 -10 30 0 0 0Z"/></g>
      <g transform="translate(160 112)" fill="${C.orange}">${[0, 72, 144, 216, 288].map(petal).join('')}</g>
      <g transform="translate(160 112)" fill="${C.coral}" opacity=".55">${[36, 108, 180, 252, 324].map((r) => `<path d="M0 0 C-10 -10 -10 -30 0 -36 C10 -30 10 -10 0 0Z" transform="rotate(${r})"/>`).join('')}</g>
      <path d="M160 112 C170 92 186 76 204 70" stroke="#FFE08A" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="204" cy="70" r="7" fill="#FFE08A"/><circle cx="160" cy="112" r="9" fill="${C.coral}"/>`;
  },
  kaz(id) {
    return sky(id, '#CDEBF0', '#FFF3E2') +
      `<circle cx="262" cy="52" r="22" fill="${C.sun}"/>
      <rect y="176" width="320" height="44" fill="${C.leaf2}"/>
      <g transform="translate(78 60)">
        <path d="M-14 54 L82 0 L178 54Z" fill="${C.coral}"/>
        <rect x="0" y="54" width="164" height="70" fill="${C.lagoon}"/>
        <rect x="0" y="54" width="164" height="8" fill="${C.cream}" opacity=".7"/>
        <rect x="66" y="76" width="32" height="48" fill="${C.navy}"/><circle cx="91" cy="102" r="2.5" fill="${C.sun}"/>
        <g fill="${C.cream}"><rect x="16" y="76" width="34" height="28"/><rect x="114" y="76" width="34" height="28"/></g>
        <g fill="${C.orange}"><rect x="8" y="76" width="8" height="28"/><rect x="50" y="76" width="8" height="28"/><rect x="106" y="76" width="8" height="28"/><rect x="148" y="76" width="8" height="28"/></g>
        <path d="M8 54 L82 14 L156 54" stroke="${C.cream}" stroke-width="3" stroke-dasharray="2 6" fill="none"/>
      </g>
      ${palm(20, 92, .78)}`;
  },
  event(id) {
    const flags = [];
    for (let i = 0; i < 9; i++) {
      const x = 14 + i * 36, y = 48 + Math.sin(i / 8 * Math.PI) * 22;
      flags.push(`<path d="M${x} ${y} l28 2 l-14 30z" fill="${[C.orange, C.cream, C.lagoon][i % 3]}"/>`);
    }
    return sky(id, C.night, C.navy) +
      `<path d="M0 44 Q160 96 320 44" stroke="${C.cream}" stroke-width="2" fill="none" opacity=".6"/>${flags.join('')}
      <g fill="${C.cream}">${[[40, 140], [90, 170], [260, 150], [300, 110], [200, 186], [130, 120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>
      <g fill="${C.sun}">${[[70, 120], [230, 120], [170, 160], [280, 190], [30, 196]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="8" transform="rotate(30 ${x} ${y})"/>`).join('')}</g>
      <g transform="translate(160 156)"><ellipse rx="54" ry="22" fill="#C9CED6"/><ellipse rx="46" ry="16" fill="#9AA3B0"/><circle cx="-16" cy="-2" r="7" fill="#C9CED6"/><circle cx="12" cy="-4" r="9" fill="#C9CED6"/><circle cx="2" cy="7" r="5" fill="#C9CED6"/></g>`;
  },
  fort(id) {
    return sky(id, '#CFE9F1', '#FFF3E2') +
      `<rect y="140" width="320" height="80" fill="${C.navy}"/>${waves(170, C.lagoon, .7)}
      <path d="M0 150 Q60 70 150 84 T320 120 V150 H0Z" fill="${C.leaf}"/>
      <g transform="translate(96 48)" fill="#CDB68C">
        <path d="M0 48 H128 V70 H0Z"/>
        ${[0, 24, 48, 72, 96, 116].map((x) => `<rect x="${x}" y="38" width="12" height="12"/>`).join('')}
        <path d="M40 10 H88 V48 H40Z"/><path d="M64 10 V-14" stroke="${C.night}" stroke-width="3"/>
      </g>
      <path d="M160 34 L182 40 L160 46Z" fill="${C.orange}"/>
      <g fill="#A99066"><rect x="104" y="104" width="12" height="8"/><rect x="146" y="104" width="12" height="8"/><rect x="188" y="104" width="12" height="8"/></g>`;
  },
  market(id) {
    return sky(id, '#F1E4CB', '#E5D3B1') +
      `<g stroke="${C.trunk}" stroke-width="2" opacity=".25">${[30, 70, 110, 150, 190].map((y) => `<line x1="0" y1="${y}" x2="320" y2="${y}"/>`).join('')}</g>
      <circle cx="122" cy="98" r="26" fill="${C.orange}"/><circle cx="168" cy="92" r="24" fill="#8CC152"/><circle cx="208" cy="104" r="22" fill="${C.sun}"/>
      <path d="M100 90 C110 60 150 52 176 70" stroke="#F4C542" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path d="M70 110 H250 L232 192 H88Z" fill="#B98546"/>
      <g stroke="#8E6330" stroke-width="3">${[128, 148, 168].map((y) => `<line x1="${76 + (y - 110) * .2}" y1="${y}" x2="${244 - (y - 110) * .2}" y2="${y}"/>`).join('')}</g>
      <path d="M100 110 C100 40 220 40 220 110" stroke="#8E6330" stroke-width="6" fill="none"/>`;
  },
  shell(id) {
    return sky(id, '#FDEBDD', '#F6D8C2') +
      `<g transform="translate(160 118)">
        <path d="M0 -70 C50 -60 80 -10 70 40 C40 70 -40 70 -70 40 C-80 -10 -50 -60 0 -70Z" fill="#F7B89A"/>
        ${[-48, -24, 0, 24, 48].map((x) => `<path d="M0 -66 C${x * .6} -20 ${x} 20 ${x * 1.1} 52" stroke="#E08F6C" stroke-width="4" fill="none"/>`).join('')}
        <path d="M-30 58 H30 L20 74 H-20Z" fill="#E08F6C"/>
      </g>
      <g fill="${C.navy}">${[60, 80, 100, 220, 240, 260].map((x, i) => `<circle cx="${x}" cy="${180 + (i % 2) * 8}" r="5"/>`).join('')}</g>
      <path d="M50 180 C100 200 220 200 270 180" stroke="${C.navy}" stroke-width="2" fill="none"/>`;
  },
  asso(id) {
    return sky(id, '#D3F0EC', '#BFE8E4') +
      `<g transform="translate(120 60)">
        <path d="M0 30 C0 0 40 0 40 30 C40 0 80 0 80 30 C80 60 40 80 40 96 C40 80 0 60 0 30Z" fill="${C.orange}"/></g>
      <g transform="translate(60 130)"><rect width="26" height="60" rx="8" fill="#9ED8F0"/><rect x="6" y="-10" width="14" height="12" rx="3" fill="${C.navy}"/></g>
      <g transform="translate(234 120)"><rect width="26" height="70" rx="8" fill="#9ED8F0"/><rect x="6" y="-10" width="14" height="12" rx="3" fill="${C.navy}"/></g>
      <g transform="translate(200 150)"><rect width="22" height="44" rx="7" fill="#B8E3F4"/><rect x="5" y="-8" width="12" height="10" rx="3" fill="${C.navy}"/></g>
      <rect y="194" width="320" height="26" fill="${C.sand}"/>`;
  },
  turtle(id) {
    return sky(id, '#BFE8E4', '#1FA7A3') +
      `${waves(40, '#FFFFFF', .5)}${waves(70, '#FFFFFF', .35)}
      <g transform="translate(160 124) rotate(-18)">
        <ellipse cx="0" cy="-58" rx="16" ry="14" fill="#6FAF7E"/>
        <path d="M-40 -20 C-80 -40 -90 -10 -70 0 Z M40 -20 C80 -40 90 -10 70 0Z M-34 30 C-60 50 -50 64 -30 50Z M34 30 C60 50 50 64 30 50Z" fill="#6FAF7E"/>
        <ellipse rx="48" ry="56" fill="#5C4A2E"/>
        <ellipse rx="40" ry="48" fill="#8A6A3C"/>
        <path d="M0 -48 V48 M-36 -12 H36 M-30 22 H30" stroke="#5C4A2E" stroke-width="4"/>
      </g>`;
  },
};

export function art(type, label = '') {
  const fn = ART[type] || ART.beach;
  return wrap(fn(`g${++uid}`), label);
}
