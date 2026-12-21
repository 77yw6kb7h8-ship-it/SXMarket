// My Island, côté touriste : le passeport SXM (défis à tamponner pour découvrir l'île).
import { state } from '../store.js';
import { t, L, esc, fmtKm } from '../i18n.js';
import { icon } from '../icons.js';
import { PLACES, PASSPORT, LEVELS, STAMP_RADIUS_KM } from '../data.js';
import { placePhoto, placeCard } from '../ui.js';
import { byDistance, distOf } from '../geo.js';

const inChallenge = (c) => PLACES.filter((p) => c.cats.includes(p.cat));
const got = (list) => list.filter((p) => state.stamps.includes(p.id));

export function level(n = totalStamps()) {
  let i = 0;
  LEVELS.forEach((l, k) => { if (n >= l.min) i = k; });
  return { i, cur: LEVELS[i], next: LEVELS[i + 1] };
}
export const totalStamps = () => PASSPORT.reduce((s, c) => s + got(inChallenge(c)).length, 0);

function cover() {
  const n = totalStamps();
  const { i, cur, next } = level(n);
  const pct = next ? Math.round(((n - cur.min) / (next.min - cur.min)) * 100) : 100;
  const badges = PASSPORT.filter((c) => got(inChallenge(c)).length >= c.goal).length;
  return `<section class="passport-cover">
    <p class="passport-cover__top">${icon('passport', 26)} <span>${t('passport_name')}</span></p>
    <p class="passport-cover__lvl">${t('level_n', { n: i + 1 })} · <b>${esc(L(cur.label))}</b></p>
    <div class="passport-cover__stats">
      <p><b>${n}</b><span>${t('stamps_word')}</span></p>
      <p><b>${badges} / ${PASSPORT.length}</b><span>${t('badges_word')}</span></p>
    </div>
    <div class="progress progress--light" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${t('next_level')}"><span style="width:${pct}%"></span></div>
    <p class="passport-cover__next">${next ? t('next_level_txt', { n: next.min - n, label: esc(L(next.label)) }) : t('max_level')}</p>
  </section>`;
}

function challenge(c) {
  const list = byDistance(inChallenge(c));
  const n = got(list).length;
  const done = n >= c.goal;
  return `<section class="challenge paper ${done ? 'is-done' : ''}">
    <div class="challenge__head">
      <span class="challenge__ico">${icon(c.icon, 26)}</span>
      <h3 class="challenge__title">${esc(L(c.label))}</h3>
      <span class="challenge__count">${Math.min(n, c.goal)} / ${c.goal}</span>
    </div>
    ${done ? `<p class="challenge__badge"><span class="stamp">${icon('check', 18)} ${t('badge_unlocked')}</span></p>` : `<p class="muted small">${t('challenge_goal', { n: c.goal })}</p>`}
    <ul class="pstamps">${list.map((p, i) => {
      const on = state.stamps.includes(p.id);
      return `<li><a class="pstamp ${on ? 'is-on' : ''}" href="#place/${p.id}" style="--r:${[-6, 4, -2, 7, -4, 3][i % 6]}deg">
        <span class="pstamp__img">${placePhoto(p)}</span>
        ${on ? `<span class="pstamp__ink" aria-hidden="true">${icon('check', 22)}</span>` : ''}
        <span class="pstamp__name">${esc(L(p.short || p.name))}</span>
        <span class="pstamp__d">${on ? t('stamp_got') : fmtKm(distOf(p))}</span></a></li>`;
    }).join('')}</ul>
  </section>`;
}

export function passport() {
  const todo = byDistance(PLACES.filter((p) => PASSPORT.some((c) => c.cats.includes(p.cat)) && !state.stamps.includes(p.id)));
  const onSite = todo.filter((p) => distOf(p) <= STAMP_RADIUS_KM);
  return `${cover()}
  ${onSite.length ? `<a class="onsite paper" href="#place/${onSite[0].id}">${icon('stamp', 28)}<span><b>${t('onsite_title')}</b><br>${esc(L(onSite[0].name))}</span>${icon('chevron', 22)}</a>` : ''}
  <div class="sec-head"><h2 class="section-title">${icon('locate', 24)} ${t('next_discoveries')}</h2></div>
  <p class="muted">${t('next_discoveries_txt')}</p>
  <div class="list">${todo.slice(0, 3).map(placeCard).join('')}</div>
  <h2 class="section-title">${t('challenges')}</h2>
  <p class="muted">${t('challenges_txt')}</p>
  <div class="stack">${PASSPORT.map(challenge).join('')}</div>`;
}
