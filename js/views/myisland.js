// Onglet My Island (SXM) : rubriques adaptées au profil (résident ou touriste).
import { state, isResident } from '../store.js';
import { t, L, esc, money, fmtNum, dateLong } from '../i18n.js';
import { icon } from '../icons.js';
import { art } from '../art.js';
import { PRODUCTS, ADS, ASSOS, AREAS, REWARDS, byId } from '../data.js';
import { topbar, toast, placeCard, mi, photo, dist } from '../ui.js';
import { byDistance } from '../geo.js';
import { paidTicket } from './cart.js';
import { tableTicket, upcomingTables } from './booking.js';
import * as Res from './resident.js';
import { passport } from './passport.js';

const SECTIONS = {
  resident: [
    { id: 'help', icon: 'users', key: 'sec_help' },
    { id: 'gaspi', icon: 'leaf', key: 'sec_gaspi' },
    { id: 'points', icon: 'trophy', key: 'sec_points' },
    { id: 'market', icon: 'store', key: 'sec_market' },
    { id: 'assos', icon: 'heart', key: 'sec_assos' },
    { id: 'journal', icon: 'book', key: 'sec_journal' },
  ],
  tourist: [
    { id: 'passport', icon: 'passport', key: 'sec_passport' },
    { id: 'market', icon: 'store', key: 'sec_market' },
    { id: 'assos', icon: 'heart', key: 'sec_assos' },
    { id: 'journal', icon: 'book', key: 'sec_journal' },
  ],
};

const TYPES = [
  { id: 'need', icon: 'hand', key: 'ft_need' },
  { id: 'offer', icon: 'heart', key: 'ft_offer' },
  { id: 'ride', icon: 'car', key: 'ft_ride' },
  { id: 'sell', icon: 'tag', key: 'ft_sell' },
];

const blankForm = (type = 'need', step = 1) => ({ step, type, title: '', area: state.loc?.area && AREAS[state.loc.area] ? state.loc.area : 'Marigot', when: '', price: '', reward: 'free', pay: '', error: '' });
let form = blankForm();

const sections = () => SECTIONS[isResident() ? 'resident' : 'tourist'];

// Appelé par le routeur quand on arrive sur une nouvelle adresse.
export function enter(r) {
  if (r.parts[1] === 'new') {
    const type = TYPES.some((x) => x.id === r.parts[2]) ? r.parts[2] : null;
    form = blankForm(type || 'need', type ? 2 : 1);
  }
}

export function render(r) {
  const list = sections();
  const s = r.parts[1] || list[0].id;
  if (s === 'new') return renderForm();
  const views = { help: Res.help, gaspi: Res.gaspi, points: Res.points, passport, market, assos, journal };
  const body = views[s] || views[list[0].id];
  const cur = views[s] ? s : list[0].id;
  return `${topbar({ title: t('tab_island_long'), note: t(isResident() ? 'island_note_res' : 'island_note_tour') })}
  <nav class="segnav segnav--${list.length}" aria-label="${t('island_sections')}">${list.map((x) =>
    `<a class="segnav__item" href="#island/${x.id}" ${cur === x.id ? 'aria-current="page"' : ''}>${icon(x.icon, 22)}<span>${t(x.key)}</span></a>`).join('')}</nav>
  ${body()}`;
}

/* ---------- Marché ---------- */
function market() {
  const ads = byDistance([...state.market, ...ADS]);
  return `<h2 class="section-title">${t('local_products')} <span class="hand hand--note">${t('made_here')}</span></h2>
  <div class="grid-2">${PRODUCTS.map((m) => `<article class="product paper">
      <span class="product__img">${photo(m.ph, { fallback: m.art })}</span>
      <h3 class="product__name">${esc(L(m.name))}</h3>
      <p class="meta">${esc(m.seller)}</p>
      <p class="price">${money(m.price)}</p>
      <button class="btn btn-primary btn-block" data-act="addProduct" data-id="${m.id}">${icon('basket')} ${t('add')}</button>
    </article>`).join('')}</div>
  <div class="sec-head"><h2 class="section-title">${t('classifieds')}</h2><span class="hand hand--note">${t('closest_first')}</span></div>
  <a class="btn btn-ghost btn-block" href="#island/new/sell">${icon('plus')} ${t('post_ad')}</a>
  <ul class="ads">${ads.map((a) => `<li class="ad paper">
      <h3 class="post__title">${esc(L(a.title))}</h3>
      <p class="meta">${mi('pin', esc(a.area))} ${dist(a)} ${mi('user', `${esc(a.author)}${a.mine ? ` (${t('you')})` : ''}`)}</p>
      <p class="price price--big">${a.price ? money(a.price) : t('free_give')}</p>
      ${a.mine
        ? `<button class="btn btn-ghost btn-block" data-act="deleteAd" data-id="${a.id}">${icon('trash')} ${t('delete_post')}</button>`
        : `<button class="btn btn-ghost btn-block" data-act="contactSeller">${icon('phone')} ${t('contact')}</button>`}
    </li>`).join('')}</ul>`;
}

/* ---------- Associations ---------- */
function assos() {
  return `<div class="stack">${ASSOS.map((s) => {
    const pct = Math.round((s.raised / s.target) * 100);
    const gave = state.donations[s.id] || 0;
    const vol = state.volunteer.includes(s.id);
    return `<article class="asso paper tape tape--lagoon">
      <span class="asso__img">${art(s.art)}</span>
      <h3 class="asso__name">${esc(s.name)}</h3>
      <p class="meta">${mi('pin', esc(s.area))}</p>
      <p>${esc(L(s.goal))}</p>
      <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="${t('progress')}"><span style="width:${pct}%"></span></div>
      <p class="progress__label"><b>${t('pct', { n: pct })}</b> · ${fmtNum(s.raised)} / ${fmtNum(s.target)} ${esc(L(s.unit))}</p>
      ${gave ? `<p class="gave hand">${t('you_gave', { amount: money(gave) })}</p>` : ''}
      <div class="btn-stack">
        <button class="btn btn-primary btn-block" data-act="donate" data-id="${s.id}">${icon('heart')} ${t('donate', { amount: money(5) })}</button>
        <button class="btn ${vol ? 'btn-done' : 'btn-ghost'} btn-block" data-act="toggleVolunteer" data-id="${s.id}" aria-pressed="${vol}">
          ${vol ? icon('check') : icon('users')} ${vol ? t('volunteer_yes') : t('volunteer')}</button>
      </div>
    </article>`;
  }).join('')}</div>`;
}

/* ---------- Carnet ---------- */
function journal() {
  const favs = state.favs.map(byId).filter(Boolean);
  const tables = upcomingTables();
  return `<section class="paper journal-head tape">
    <h2 class="section-title section-title--sm">${t('journal_title')}</h2>
    <p class="hand hand--big">${t('journal_hand_n', { n: state.paid.length })}</p>
    ${isResident() ? '' : `<a class="btn btn-lagoon btn-block" href="#island/passport">${icon('passport')} ${t('see_passport')}</a>`}
  </section>
  ${tables.length ? `<h2 class="section-title">${t('my_tables')}</h2><ul class="tickets">${tables.map(tableTicket).join('')}</ul>` : ''}
  <h2 class="section-title">${t('my_bookings')}</h2>
  ${state.paid.length ? `<ul class="tickets">${state.paid.map(paidTicket).join('')}</ul>` : `<p class="paper empty">${t('no_bookings')}</p>`}
  ${state.vouchers.length ? `<h2 class="section-title">${t('my_vouchers')}</h2>
  <ul class="tickets">${state.vouchers.map((v) => {
    const r = REWARDS.find((x) => x.id === v.id);
    return `<li class="ticket ticket--voucher"><div class="ticket__main"><span class="voucher__ico">${icon(r?.icon || 'gift', 30)}</span>
      <div class="ticket__info"><p class="kicker">${t('voucher')}</p><h3 class="ticket__name">${esc(L(r?.title))}</h3>
      <p class="meta">${mi('calendar', esc(dateLong(v.at.slice(0, 10))))}</p></div></div>
      <div class="ticket__stub ticket__stub--paid"><span class="muted">${t('code')} <b>${esc(v.code)}</b></span></div></li>`;
  }).join('')}</ul>` : ''}
  <h2 class="section-title">${t('my_favs')}</h2>
  ${favs.length ? `<div class="list">${favs.map(placeCard).join('')}</div>` : `<p class="paper empty">${t('no_favs')}</p>`}`;
}

/* ---------- Formulaire en 3 étapes ---------- */
function steps() {
  const lbl = [t('step_type'), t('step_details'), t('step_check')];
  return `<ol class="steps" aria-label="${t('step', { n: form.step })}">${lbl.map((l, i) => {
    const n = i + 1;
    const cls = n < form.step ? 'is-done' : n === form.step ? 'is-on' : '';
    return `<li class="${cls}" ${n === form.step ? 'aria-current="step"' : ''}><span class="steps__dot">${n < form.step ? icon('check', 18) : n}</span><span>${l}</span></li>`;
  }).join('')}</ol>`;
}

const payValue = () => Math.max(0, Math.round(Number(form.pay) || 0));

function preview() {
  const sell = form.type === 'sell';
  const price = Number(form.price) || 0;
  const rewardLine = form.type === 'need'
    ? `<p class="badges">${form.reward === 'paid' && payValue()
      ? `<span class="reward reward--pay">${icon('coin', 18)} ${t('paid_help', { amount: money(payValue()) })}</span>`
      : `<span class="reward reward--pts">${icon('star', 18)} ${t('free_help_pts', { n: 50 })}</span>`}</p>` : '';
  return `<div class="post paper">
    <p class="badges"><span class="badge-type badge-type--${sell ? 'ride' : form.type}">${icon(TYPES.find((x) => x.id === form.type).icon, 18)} ${t(`ft_${form.type}`)}</span></p>
    <h3 class="post__title">${esc(form.title.trim())}</h3>
    <p class="meta">${mi('pin', esc(form.area))}${sell ? '' : ` ${mi('clock', esc(form.when.trim() || t('flexible')))}`}</p>
    ${rewardLine}
    ${sell ? `<p class="price price--big">${price ? money(price) : t('free_give')}</p>` : ''}
  </div>`;
}

function renderForm() {
  const back = form.type === 'sell' ? '#island/market' : '#island/help';
  const head = `${topbar({ title: t('form_title'), back })}${steps()}`;
  const types = isResident() ? TYPES : TYPES.filter((x) => x.id === 'sell');
  if (form.step === 1) {
    return `${head}<h2 class="section-title">${t('form_s1')}</h2>
    <div class="choice-list">${types.map((tp) => `<button class="choice ${form.type === tp.id ? 'is-on' : ''}" data-act="formType" data-type="${tp.id}" aria-pressed="${form.type === tp.id}">
      <span class="choice__icon">${icon(tp.icon, 28)}</span>
      <span><b>${t(tp.key)}</b><br><span class="muted">${t(`${tp.key}_hint`)}</span></span></button>`).join('')}</div>
    <button class="btn btn-primary btn-block spaced" data-act="formNext">${t('next')} ${icon('chevron', 22)}</button>`;
  }
  if (form.step === 2) {
    const sell = form.type === 'sell';
    return `${head}<section class="paper form">
      <label class="field"><span class="field-label">${t(sell ? 'f_what_sell' : 'f_what')}</span>
        <textarea data-bind="title" rows="3" maxlength="120" placeholder="${t(`f_what_ph_${form.type}`)}" ${form.error ? 'aria-invalid="true" aria-describedby="f-err"' : ''}>${esc(form.title)}</textarea></label>
      ${form.error ? `<p class="field-error" id="f-err" role="alert">${icon('alert', 22)} ${form.error}</p>` : ''}
      <label class="field"><span class="field-label">${t('f_area')}</span>
        <select data-bind="area">${Object.keys(AREAS).map((a) => `<option ${form.area === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select></label>
      ${sell
        ? `<label class="field"><span class="field-label">${t('f_price')}</span><input type="number" inputmode="decimal" min="0" step="1" data-bind="price" value="${esc(form.price)}" placeholder="0"></label>`
        : `<label class="field"><span class="field-label">${t('f_when')}</span><input type="text" data-bind="when" value="${esc(form.when)}" placeholder="${t('f_when_ph')}"></label>`}
      ${form.type === 'need' ? `<p class="field-label" id="rw-l">${t('f_reward')}</p>
        <div class="seg" role="group" aria-labelledby="rw-l">
          <button class="seg__btn" data-act="formReward" data-v="free" aria-pressed="${form.reward === 'free'}">${t('f_reward_free')}</button>
          <button class="seg__btn" data-act="formReward" data-v="paid" aria-pressed="${form.reward === 'paid'}">${t('f_reward_paid')}</button></div>
        <p class="muted small">${form.reward === 'free' ? t('f_reward_free_hint') : t('f_reward_paid_hint')}</p>
        ${form.reward === 'paid' ? `<label class="field"><span class="field-label">${t('f_pay')}</span><input type="number" inputmode="decimal" min="1" step="1" data-bind="pay" value="${esc(form.pay)}" placeholder="20"></label>` : ''}` : ''}
    </section>
    <div class="btn-row">
      <button class="btn btn-ghost" data-act="formBack">${icon('back', 22)} ${t('back')}</button>
      <button class="btn btn-primary" data-act="formNext">${t('next')} ${icon('chevron', 22)}</button>
    </div>`;
  }
  return `${head}<h2 class="section-title">${t('form_recap')}</h2>${preview()}
  <div class="btn-stack spaced">
    <button class="btn btn-primary btn-block" data-act="formPublish">${icon('check')} ${t('publish')}</button>
    <button class="btn btn-ghost btn-block" data-act="formBack">${icon('back', 22)} ${t('edit')}</button>
  </div>`;
}

export function bind(el) {
  form[el.dataset.bind] = el.value;
  if (el.dataset.bind === 'title' && form.error && el.value.trim().length >= 3) {
    form.error = '';
    el.removeAttribute('aria-invalid');
    document.getElementById('f-err')?.remove();
  }
}

export const actions = {
  ...Res.actions,
  formType(d) { form.type = d.type; },
  formReward(d) { form.reward = d.v; },
  formNext() {
    if (form.step === 2 && form.title.trim().length < 3) { form.error = t('err_title'); return; }
    if (form.step === 2 && form.type === 'need' && form.reward === 'paid' && !payValue()) { form.error = t('err_pay'); return; }
    form.error = '';
    form.step = Math.min(3, form.step + 1);
    window.scrollTo(0, 0);
  },
  formBack() { form.step = Math.max(1, form.step - 1); form.error = ''; },
  formPublish() {
    const id = `u${Date.now()}`;
    if (form.type === 'sell') {
      state.market.unshift({ id, title: form.title.trim(), area: form.area, price: Math.max(0, Number(form.price) || 0), author: t('me'), mine: true });
      location.hash = '#island/market';
    } else {
      const paid = form.type === 'need' && form.reward === 'paid';
      state.posts.unshift({ id, type: form.type, title: form.title.trim(), area: form.area, when: form.when.trim() || t('flexible'), author: t('me'), mine: true, helpers: 0,
        ...(paid ? { pay: payValue() } : form.type === 'need' ? { pts: 50 } : {}) });
      location.hash = '#island/help';
    }
    form = blankForm();
    toast(`${icon('check', 22)}<span>${t('published')}</span>`);
    return false;
  },
  deletePost(d) { state.posts = state.posts.filter((p) => p.id !== d.id); },
  deleteAd(d) { state.market = state.market.filter((p) => p.id !== d.id); },
  addProduct(d) {
    const ex = state.cart.find((i) => i.type === 'product' && i.id === d.id);
    if (ex) ex.qty = Math.min(20, ex.qty + 1); else state.cart.push({ type: 'product', id: d.id, qty: 1 });
    toast(`${icon('check', 22)}<span>${t('added_product')}</span><a class="toast__link" href="#cart">${t('see_cart')}</a>`);
  },
  contactSeller() { toast(`${icon('phone', 22)}<span>${t('contacted')}</span>`); return false; },
  donate(d) {
    const ex = state.cart.find((i) => i.type === 'don' && i.id === d.id);
    if (ex) ex.qty = Math.min(20, ex.qty + 1); else state.cart.push({ type: 'don', id: d.id, qty: 1 });
    toast(`${icon('heart', 22)}<span>${t('donated')}</span><a class="toast__link" href="#cart">${t('see_cart')}</a>`);
  },
  toggleVolunteer(d) {
    const on = !state.volunteer.includes(d.id);
    state.volunteer = on ? [...state.volunteer, d.id] : state.volunteer.filter((x) => x !== d.id);
    if (on) toast(`${icon('users', 22)}<span>${t('volunteer_thanks')}</span>`);
  },
};
