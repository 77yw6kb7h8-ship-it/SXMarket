// Onglet My Island (SXM) : entraide, marché local, associations, carnet de voyage.
import { state, toggleIn } from '../store.js';
import { t, tn, L, esc, money, fmtNum } from '../i18n.js';
import { icon } from '../icons.js';
import { art } from '../art.js';
import { POSTS, PRODUCTS, ADS, ASSOS, AREAS, MUST, byId } from '../data.js';
import { topbar, toast, rubric, placeCard, mi } from '../ui.js';
import { paidTicket } from './cart.js';

const SECTIONS = [
  { id: 'help', icon: 'users', key: 'sec_help' },
  { id: 'market', icon: 'store', key: 'sec_market' },
  { id: 'assos', icon: 'heart', key: 'sec_assos' },
  { id: 'journal', icon: 'book', key: 'sec_journal' },
];

const TYPES = [
  { id: 'need', icon: 'hand', key: 'ft_need' },
  { id: 'offer', icon: 'heart', key: 'ft_offer' },
  { id: 'ride', icon: 'car', key: 'ft_ride' },
  { id: 'sell', icon: 'tag', key: 'ft_sell' },
];

const blankForm = (type = 'need', step = 1) => ({ step, type, title: '', area: 'Marigot', when: '', price: '', error: '' });
let form = blankForm();

// Appelé par le routeur quand on arrive sur une nouvelle adresse.
export function enter(r) {
  if (r.parts[1] === 'new') {
    const type = TYPES.some((x) => x.id === r.parts[2]) ? r.parts[2] : null;
    form = blankForm(type || 'need', type ? 2 : 1);
  }
}

export function render(r) {
  const s = r.parts[1] || 'help';
  if (s === 'new') return renderForm();
  const body = { help, market, assos, journal }[s] || help;
  return `${topbar({ title: t('tab_island_long'), note: t('island_note') })}
  <nav class="segnav" aria-label="${t('island_sections')}">${SECTIONS.map((x) =>
    `<a class="segnav__item" href="#island/${x.id}" ${s === x.id || (!SECTIONS.some((y) => y.id === s) && x.id === 'help') ? 'aria-current="page"' : ''}>${icon(x.icon, 22)}<span>${t(x.key)}</span></a>`).join('')}</nav>
  ${body()}`;
}

/* ---------- Entraide ---------- */
function postCard(p) {
  const helping = state.helping.includes(p.id);
  const n = (p.helpers || 0) + (helping ? 1 : 0);
  const typeIcon = { need: 'hand', offer: 'heart', ride: 'car' }[p.type];
  const cta = {
    need: [t('i_can_help'), t('helping_yes')],
    offer: [t('interested'), t('interested_yes')],
    ride: [t('book_seat'), t('seat_yes')],
  }[p.type];
  return `<li class="post paper">
    <p class="badges"><span class="badge-type badge-type--${p.type}">${icon(typeIcon, 18)} ${t(`type_${p.type}`)}</span>
      ${p.timebank ? `<span class="badge-type badge-type--time">${icon('clock', 18)} ${t('timebank')}</span>` : ''}</p>
    <h3 class="post__title">${esc(L(p.title))}</h3>
    <p class="meta">${mi('pin', esc(p.area))} ${mi('clock', esc(L(p.when)))} ${mi('user', `${esc(p.author)}${p.mine ? ` (${t('you')})` : ''}`)}</p>
    <p class="post__count hand">${n ? tn('n_people', n) : t('no_people')}</p>
    ${p.mine
      ? `<button class="btn btn-ghost btn-block" data-act="deletePost" data-id="${p.id}">${icon('trash')} ${t('delete_post')}</button>`
      : `<button class="btn ${helping ? 'btn-done' : 'btn-lagoon'} btn-block" data-act="toggleHelp" data-id="${p.id}" aria-pressed="${helping}">
          ${helping ? icon('check') : icon(typeIcon)} ${helping ? cta[1] : cta[0]}</button>`}
  </li>`;
}

function help() {
  const posts = [...state.posts, ...POSTS];
  return `<section class="paper intro tape">
    <h2 class="section-title section-title--sm">${t('help_title')}</h2>
    <p>${t('help_text')}</p>
    <div class="btn-stack">
      <a class="btn btn-primary btn-block" href="#island/new/need">${icon('hand')} ${t('ask_help')}</a>
      <a class="btn btn-lagoon btn-block" href="#island/new/offer">${icon('heart')} ${t('offer_help')}</a>
    </div>
  </section>
  <h2 class="section-title">${t('near_you')}</h2>
  <ul class="posts">${posts.map(postCard).join('')}</ul>`;
}

/* ---------- Marché ---------- */
function market() {
  const ads = [...state.market, ...ADS];
  return `<h2 class="section-title">${t('local_products')} <span class="hand hand--note">${t('made_here')}</span></h2>
  <div class="grid-2">${PRODUCTS.map((m) => `<article class="product paper">
      <span class="product__img">${art(m.art)}</span>
      <h3 class="product__name">${esc(L(m.name))}</h3>
      <p class="meta">${esc(m.seller)}</p>
      <p class="price">${money(m.price)}</p>
      <button class="btn btn-primary btn-block" data-act="addProduct" data-id="${m.id}">${icon('basket')} ${t('add')}</button>
    </article>`).join('')}</div>
  <h2 class="section-title">${t('classifieds')}</h2>
  <a class="btn btn-ghost btn-block" href="#island/new/sell">${icon('plus')} ${t('post_ad')}</a>
  <ul class="ads">${ads.map((a) => `<li class="ad paper">
      <h3 class="post__title">${esc(L(a.title))}</h3>
      <p class="meta">${mi('pin', esc(a.area))} ${mi('user', `${esc(a.author)}${a.mine ? ` (${t('you')})` : ''}`)}</p>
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
  const got = MUST.filter((id) => state.stamps.includes(id));
  const favs = state.favs.map(byId).filter(Boolean);
  const name = (p) => L(p.short || p.name);
  return `<section class="paper journal-head tape">
    <h2 class="section-title section-title--sm">${t('journal_title')}</h2>
    <p class="hand hand--big">${t('journal_hand', { n: got.length, total: MUST.length })}</p>
  </section>
  <h2 class="section-title">${t('my_stamps')} <span class="muted small">${got.length} / ${MUST.length}</span></h2>
  <ul class="stamps">${MUST.map((id, i) => {
    const p = byId(id);
    const on = state.stamps.includes(id);
    return `<li><a class="stamp-cell ${on ? 'is-on' : ''}" href="#place/${id}" style="--r:${[-6, 4, -2, 7, -4, 3][i % 6]}deg">
      <span class="stamp-cell__ring">${icon(rubric(p.cat).icon, 28)}</span>
      <span class="stamp-cell__name">${esc(name(p))}</span>
      <span class="sr-only">: ${on ? t('stamp_got') : t('stamp_missing')}</span></a></li>`;
  }).join('')}</ul>
  <h2 class="section-title">${t('my_bookings')}</h2>
  ${state.paid.length ? `<ul class="tickets">${state.paid.map(paidTicket).join('')}</ul>` : `<p class="paper empty">${t('no_bookings')}</p>`}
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

function preview() {
  const sell = form.type === 'sell';
  const price = Number(form.price) || 0;
  return `<div class="post paper">
    <p class="badges"><span class="badge-type badge-type--${sell ? 'ride' : form.type}">${icon(TYPES.find((x) => x.id === form.type).icon, 18)} ${t(`ft_${form.type}`)}</span></p>
    <h3 class="post__title">${esc(form.title.trim())}</h3>
    <p class="meta">${mi('pin', esc(form.area))}${sell ? '' : ` ${mi('clock', esc(form.when.trim() || t('flexible')))}`}</p>
    ${sell ? `<p class="price price--big">${price ? money(price) : t('free_give')}</p>` : ''}
  </div>`;
}

function renderForm() {
  const head = `${topbar({ title: t('form_title'), back: form.type === 'sell' ? '#island/market' : '#island/help' })}${steps()}`;
  if (form.step === 1) {
    return `${head}<h2 class="section-title">${t('form_s1')}</h2>
    <div class="choice-list">${TYPES.map((tp) => `<button class="choice ${form.type === tp.id ? 'is-on' : ''}" data-act="formType" data-type="${tp.id}" aria-pressed="${form.type === tp.id}">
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
  formType(d) { form.type = d.type; },
  formNext() {
    if (form.step === 2 && form.title.trim().length < 3) { form.error = t('err_title'); return; }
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
      state.posts.unshift({ id, type: form.type, title: form.title.trim(), area: form.area, when: form.when.trim() || t('flexible'), author: t('me'), mine: true, helpers: 0 });
      location.hash = '#island/help';
    }
    form = blankForm();
    toast(`${icon('check', 22)}<span>${t('published')}</span>`);
    return false;
  },
  toggleHelp(d) { if (toggleIn(state.helping, d.id)) toast(`${icon('heart', 22)}<span>${t('thanks_help')}</span>`); },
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
  toggleVolunteer(d) { if (toggleIn(state.volunteer, d.id)) toast(`${icon('users', 22)}<span>${t('volunteer_thanks')}</span>`); },
};
