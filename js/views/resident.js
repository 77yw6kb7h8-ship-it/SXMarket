// My Island, côté résident : entraide, anti-gaspi, points citoyens et classement.
import { state, toggleIn, addPoints } from '../store.js';
import { t, tn, L, esc, money, fmtNum, fmtCur, fmtKm } from '../i18n.js';
import { icon } from '../icons.js';
import { POSTS, GASPI, GASPI_PTS, GASPI_KG, HELP_PAID_PTS, REWARDS, LEADERBOARD, ASSOS, PTS_EURO, CASH_STEP, DONATE_STEP } from '../data.js';
import { toast, mi, photo, dist } from '../ui.js';
import { byDistance, distOf, nearestArea } from '../geo.js';

let helpFilter = 'all';
let board = 'island';

const TYPE_ICON = { need: 'hand', offer: 'heart', ride: 'car' };
const allPosts = () => [...state.posts, ...POSTS];
const euro = (pts) => fmtCur(Math.round(pts * PTS_EURO * 100) / 100, 'EUR');

/* ---------- Entraide ---------- */
function reward(p) {
  if (p.pay) return `<span class="reward reward--pay">${icon('coin', 18)} ${t('paid_help', { amount: money(p.pay) })}</span>`;
  if (p.pts) return `<span class="reward reward--pts">${icon('star', 18)} ${t('free_help_pts', { n: p.pts })}</span>`;
  return `<span class="reward">${icon('heart', 18)} ${t('free_help')}</span>`;
}

function postCard(p) {
  const helping = state.helping.includes(p.id);
  const done = state.helped.includes(p.id);
  const n = (p.helpers || 0) + (helping || done ? 1 : 0);
  const cta = { need: [t('i_can_help'), t('helping_yes')], offer: [t('interested'), t('interested_yes')], ride: [t('book_seat'), t('seat_yes')] }[p.type];
  const gain = p.pay ? t('done_gain_pay', { amount: money(p.pay), n: HELP_PAID_PTS }) : t('done_gain_pts', { n: p.pts || 0 });
  let actionsHtml;
  if (p.mine) {
    actionsHtml = `<button class="btn btn-ghost btn-block" data-act="deletePost" data-id="${p.id}">${icon('trash')} ${t('delete_post')}</button>`;
  } else if (done) {
    actionsHtml = `<p class="done-line">${icon('check', 22)} ${t('help_done', { gain })}</p>`;
  } else if (helping && p.type === 'need') {
    actionsHtml = `<div class="btn-stack">
      <button class="btn btn-primary btn-block" data-act="helpDone" data-id="${p.id}">${icon('check')} ${t('help_mark_done', { gain })}</button>
      <button class="btn btn-ghost btn-block" data-act="toggleHelp" data-id="${p.id}">${icon('x')} ${t('help_cancel')}</button></div>`;
  } else {
    actionsHtml = `<button class="btn ${helping ? 'btn-done' : 'btn-lagoon'} btn-block" data-act="toggleHelp" data-id="${p.id}" aria-pressed="${helping}">
      ${helping ? icon('check') : icon(TYPE_ICON[p.type])} ${helping ? cta[1] : cta[0]}</button>`;
  }
  return `<li class="post paper">
    <p class="badges"><span class="badge-type badge-type--${p.type}">${icon(TYPE_ICON[p.type], 18)} ${t(`type_${p.type}`)}</span>${p.type === 'need' ? reward(p) : ''}</p>
    <h3 class="post__title">${esc(L(p.title))}</h3>
    <p class="meta">${mi('pin', esc(p.area))} ${dist(p)} ${mi('clock', esc(L(p.when)))} ${mi('user', `${esc(p.author)}${p.mine ? ` (${t('you')})` : ''}`)}</p>
    <p class="post__count hand">${n ? tn('n_people', n) : t('no_people')}</p>
    ${actionsHtml}
  </li>`;
}

export function help() {
  const f = { all: () => true, free: (p) => p.type === 'need' && !p.pay, paid: (p) => !!p.pay, ride: (p) => p.type === 'ride', offer: (p) => p.type === 'offer' }[helpFilter];
  const posts = byDistance(allPosts().filter(f));
  return `<section class="paper intro tape">
    <h2 class="section-title section-title--sm">${t('help_title')}</h2>
    <p>${t('help_text_res')}</p>
    <p class="pts-pill">${icon('coin', 20)} ${t('my_points', { n: fmtNum(state.points) })} <a href="#island/points">${t('see')}</a></p>
    <div class="btn-stack">
      <a class="btn btn-primary btn-block" href="#island/new/need">${icon('hand')} ${t('ask_help')}</a>
      <a class="btn btn-lagoon btn-block" href="#island/new/offer">${icon('heart')} ${t('offer_help')}</a>
    </div>
  </section>
  <div class="sec-head"><h2 class="section-title">${t('near_you')}</h2><span class="hand hand--note">${t('closest_first')}</span></div>
  <div class="chips" role="group" aria-label="${t('filters')}">${[['all', 'f_all'], ['free', 'f_free'], ['paid', 'f_paid'], ['ride', 'type_ride'], ['offer', 'f_offers']].map(([id, k]) =>
    `<button class="chip" data-act="helpFilter" data-f="${id}" aria-pressed="${helpFilter === id}">${t(k)}</button>`).join('')}</div>
  ${posts.length ? `<ul class="posts">${posts.map(postCard).join('')}</ul>` : `<p class="paper empty">${t('no_results_filter')}</p>`}`;
}

/* ---------- Anti-gaspi ---------- */
export const gaspiLeft = (g) => g.left - (state.gaspiTaken[g.id] || 0) - (state.cart.find((i) => i.type === 'gaspi' && i.id === g.id)?.qty || 0);

function gaspiCard(g) {
  const left = gaspiLeft(g);
  const inCart = state.cart.find((i) => i.type === 'gaspi' && i.id === g.id);
  const pct = Math.round((1 - g.price / g.was) * 100);
  return `<li class="gaspi paper ${left <= 0 && !inCart ? 'is-out' : ''}">
    <span class="gaspi__img">${photo(g.ph, { fallback: 'market' })}<span class="gaspi__off">−${pct} %</span></span>
    <div class="gaspi__body">
      <p class="kicker">${esc(L(g.kind))} · ${esc(g.shop)}</p>
      <h3 class="post__title">${esc(L(g.title))}</h3>
      <p class="meta">${mi('pin', esc(g.area))} ${dist(g)}</p>
      <p class="meta">${mi('clock', t('pickup_today', { h: g.pickup }))}</p>
      <p class="gaspi__price"><s>${money(g.was)}</s> <b class="price price--big">${money(g.price)}</b>
        <span class="gaspi__left ${left <= 1 ? 'is-low' : ''}">${left > 0 ? tn('left_n', left) : t('sold_out')}</span></p>
      ${inCart
        ? `<a class="btn btn-done btn-block" href="#cart">${icon('check')} ${t('gaspi_in_cart')}</a>`
        : `<button class="btn btn-primary btn-block" data-act="gaspiAdd" data-id="${g.id}" ${left <= 0 ? 'disabled' : ''}>${icon('leaf')} ${t('gaspi_book', { amount: money(g.price) })}</button>`}
    </div>
  </li>`;
}

export function gaspi() {
  const saved = Object.values(state.gaspiTaken).reduce((a, b) => a + b, 0);
  return `<section class="paper intro tape tape--lagoon">
    <h2 class="section-title section-title--sm">${icon('leaf', 24)} ${t('gaspi_title')}</h2>
    <p>${t('gaspi_text', { n: GASPI_PTS })}</p>
    <div class="kpis">
      <p class="kpi"><b>${saved}</b><span>${t('kpi_bags')}</span></p>
      <p class="kpi"><b>${(saved * GASPI_KG).toLocaleString(state.lang === 'fr' ? 'fr-FR' : 'en-US', { maximumFractionDigits: 1 })} kg</b><span>${t('kpi_kg')}</span></p>
      <p class="kpi"><b>${(48 + saved).toLocaleString()}</b><span>${t('kpi_island')}</span></p>
    </div>
  </section>
  <div class="sec-head"><h2 class="section-title">${t('gaspi_near')}</h2><span class="hand hand--note">${t('closest_first')}</span></div>
  <ul class="gaspi-list">${byDistance(GASPI).map(gaspiCard).join('')}</ul>`;
}

/* ---------- Points citoyens ---------- */
const earnedTotal = () => state.pointsLog.filter((l) => l.pts > 0).reduce((s, l) => s + l.pts, 0);

function leaderboard() {
  const myArea = state.loc?.area || nearestArea();
  const meRow = { name: t('you_cap'), area: myArea, pts: earnedTotal(), me: true };
  let rows = [...LEADERBOARD, meRow];
  if (board === 'area') rows = rows.filter((r) => r.area === myArea);
  rows.sort((a, b) => b.pts - a.pts);
  const medal = ['🥇', '🥈', '🥉'];
  return `<div class="sec-head"><h2 class="section-title">${icon('trophy', 24)} ${t('board_title')}</h2></div>
  <div class="seg" role="group" aria-label="${t('board_title')}">
    <button class="seg__btn" data-act="boardTab" data-v="island" aria-pressed="${board === 'island'}">${t('board_island')}</button>
    <button class="seg__btn" data-act="boardTab" data-v="area" aria-pressed="${board === 'area'}">${esc(myArea)}</button>
  </div>
  <ol class="board">${rows.map((r, i) => `<li class="board__row ${r.me ? 'is-me' : ''}">
    <span class="board__rank">${medal[i] ? `<span aria-hidden="true">${medal[i]}</span><span class="sr-only">${i + 1}</span>` : i + 1}</span>
    <span class="board__who"><b>${esc(r.name)}</b><span class="muted">${esc(r.area)}</span></span>
    <span class="board__pts">${fmtNum(r.pts)} <small>pts</small></span></li>`).join('')}</ol>
  ${rows.length === 1 ? `<p class="muted">${t('board_alone')}</p>` : ''}
  <p class="muted small">${t('board_note')}</p>`;
}

function logLine(l) {
  const label = t(l.key, l.vars ? Object.fromEntries(Object.entries(l.vars).map(([k, v]) => [k, typeof v === 'object' ? L(v) : v])) : undefined);
  return `<li class="log__row"><span>${esc(label)}</span><b class="${l.pts >= 0 ? 'is-plus' : 'is-minus'}">${l.pts >= 0 ? '+' : '−'}${fmtNum(Math.abs(l.pts))}</b></li>`;
}

export function points() {
  const p = state.points;
  return `<section class="points-card">
    <p class="points-card__label">${t('points_title')}</p>
    <p class="points-card__big">${fmtNum(p)} <span>pts</span></p>
    <p class="points-card__value">${t('points_value', { amount: euro(p) })}</p>
    ${state.wallet ? `<p class="points-card__wallet">${icon('wallet', 20)} ${t('wallet_line', { amount: fmtCur(state.wallet, 'EUR') })}</p>` : ''}
  </section>
  <section class="paper earn">
    <h2 class="section-title section-title--sm">${t('earn_title')}</h2>
    <ul class="earn__list">
      <li>${icon('hand', 22)}<span>${t('earn_help')}</span><b>+30 à +80</b></li>
      <li>${icon('leaf', 22)}<span>${t('earn_gaspi')}</span><b>+${GASPI_PTS}</b></li>
      <li>${icon('coin', 22)}<span>${t('earn_paid')}</span><b>+${HELP_PAID_PTS}</b></li>
    </ul>
    <a class="btn btn-lagoon btn-block" href="#island/help">${icon('hand')} ${t('find_help')}</a>
  </section>

  <h2 class="section-title">${icon('gift', 24)} ${t('rewards_title')}</h2>
  <ul class="rewards">${REWARDS.map((r) => `<li class="reward-card paper">
    <span class="reward-card__ico">${icon(r.icon, 26)}</span>
    <span class="reward-card__txt"><b>${esc(L(r.title))}</b><span class="muted">${fmtNum(r.cost)} pts</span></span>
    <button class="btn btn-primary" data-act="redeem" data-id="${r.id}" ${p < r.cost ? 'disabled' : ''}>${t('redeem')}</button></li>`).join('')}</ul>

  <section class="paper spaced">
    <h2 class="section-title section-title--sm">${icon('wallet', 22)} ${t('cash_title')}</h2>
    <p>${t('cash_text', { pts: CASH_STEP, amount: euro(CASH_STEP) })}</p>
    <button class="btn btn-primary btn-block" data-act="cashOut" ${p < CASH_STEP ? 'disabled' : ''}>${icon('coin')} ${t('cash_btn', { pts: CASH_STEP, amount: euro(CASH_STEP) })}</button>
  </section>

  <section class="paper spaced">
    <h2 class="section-title section-title--sm">${icon('heart', 22)} ${t('give_pts_title')}</h2>
    <p>${t('give_pts_text', { pts: DONATE_STEP, amount: euro(DONATE_STEP) })}</p>
    <div class="btn-stack">${ASSOS.map((s) => `<button class="btn btn-ghost btn-block" data-act="givePoints" data-id="${s.id}" ${p < DONATE_STEP ? 'disabled' : ''}>${icon('heart')} ${esc(s.name)}</button>`).join('')}</div>
  </section>

  ${leaderboard()}

  <h2 class="section-title">${t('history')}</h2>
  <ul class="log paper">${state.pointsLog.slice(0, 8).map(logLine).join('')}</ul>`;
}

function voucherCode() { return `BON-${Math.random().toString(36).slice(2, 6).toUpperCase()}`; }

export const actions = {
  helpFilter(d) { helpFilter = d.f; },
  toggleHelp(d) { if (toggleIn(state.helping, d.id)) toast(`${icon('heart', 22)}<span>${t('thanks_help')}</span>`); },
  helpDone(d) {
    const p = allPosts().find((x) => x.id === d.id);
    if (!p || state.helped.includes(d.id)) return;
    state.helped.push(d.id);
    state.helping = state.helping.filter((x) => x !== d.id);
    if (p.pay) {
      addPoints(HELP_PAID_PTS, 'log_help_paid', { title: p.title });
      toast(`${icon('coin', 22)}<span>${t('toast_paid_help', { amount: money(p.pay), n: HELP_PAID_PTS })}</span>`);
    } else {
      addPoints(p.pts || 30, 'log_help', { title: p.title });
      toast(`${icon('star', 22)}<span>${t('toast_pts', { n: p.pts || 30 })}</span><a class="toast__link" href="#island/points">${t('see')}</a>`);
    }
  },
  gaspiAdd(d) {
    const g = GASPI.find((x) => x.id === d.id);
    if (!g || gaspiLeft(g) <= 0) return;
    state.cart.push({ type: 'gaspi', id: g.id, qty: 1 });
    toast(`${icon('leaf', 22)}<span>${t('gaspi_added')}</span><a class="toast__link" href="#cart">${t('see_cart')}</a>`);
  },
  redeem(d) {
    const r = REWARDS.find((x) => x.id === d.id);
    if (!r || state.points < r.cost) return;
    addPoints(-r.cost, 'log_redeem', { title: r.title });
    state.vouchers.unshift({ id: r.id, code: voucherCode(), at: new Date().toISOString() });
    toast(`${icon('gift', 22)}<span>${t('redeemed')}</span><a class="toast__link" href="#island/journal">${t('see')}</a>`);
  },
  cashOut() {
    if (state.points < CASH_STEP) return;
    addPoints(-CASH_STEP, 'log_cash');
    state.wallet = Math.round((state.wallet + CASH_STEP * PTS_EURO) * 100) / 100;
    toast(`${icon('wallet', 22)}<span>${t('cashed', { amount: euro(CASH_STEP) })}</span>`);
  },
  givePoints(d) {
    const s = ASSOS.find((x) => x.id === d.id);
    if (!s || state.points < DONATE_STEP) return;
    addPoints(-DONATE_STEP, 'log_give', { name: s.name });
    state.donations[s.id] = (state.donations[s.id] || 0) + DONATE_STEP * PTS_EURO;
    toast(`${icon('heart', 22)}<span>${t('gave_pts', { name: esc(s.name) })}</span>`);
  },
  boardTab(d) { board = d.v; },
};
