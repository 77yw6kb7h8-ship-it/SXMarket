// Onglet Panier : tickets, total, paiement Apple Pay simulé.
import { state, save } from '../store.js';
import { t, tn, L, esc, money, price, fmtCur, dateLong } from '../i18n.js';
import { icon } from '../icons.js';
import { art } from '../art.js';
import { PRODUCTS, ASSOS, UNITS, DONATION, byId } from '../data.js';
import { topbar, toast, rubric, stepper, mi } from '../ui.js';
import { openApplePay } from '../applepay.js';

// Décrit une ligne du panier, quel que soit son type.
export function resolve(item) {
  if (item.type === 'book') {
    const p = byId(item.id);
    return { kind: L(rubric(p.cat).label), name: L(p.name), art: p.art, unit: p.price, unitLabel: L(UNITS[p.unit].per),
      meta: `${mi('calendar', esc(dateLong(item.date)))} ${mi('pin', esc(p.area))}` };
  }
  if (item.type === 'product') {
    const m = PRODUCTS.find((x) => x.id === item.id);
    return { kind: t('kind_product'), name: L(m.name), art: m.art, unit: m.price, unitLabel: t('per_item'),
      meta: mi('store', `${esc(m.seller)} · ${esc(m.area)}`) };
  }
  const s = ASSOS.find((x) => x.id === item.id);
  return { kind: t('kind_don'), name: s.name, art: s.art, unit: DONATION, unitLabel: t('per_don'),
    meta: esc(L(s.goal)) };
}

const lineTotal = (it) => price(resolve(it).unit) * it.qty;
export const cartCount = () => state.cart.reduce((n, i) => n + i.qty, 0);

function ticket(it, i) {
  const r = resolve(it);
  return `<li class="ticket">
    <div class="ticket__main">
      <span class="ticket__art">${art(r.art)}</span>
      <div class="ticket__info">
        <p class="kicker">${esc(r.kind)}</p>
        <h3 class="ticket__name">${esc(r.name)}</h3>
        <p class="meta">${r.meta}</p>
        <p class="muted small">${money(r.unit)} ${r.unitLabel}</p>
      </div>
    </div>
    <div class="ticket__stub">
      ${stepper('cartQty', it.qty, `${t('qty')} : ${r.name}`, `data-i="${i}"`)}
      <b class="ticket__price">${fmtCur(lineTotal(it))}</b>
      <button class="btn-remove" data-act="removeItem" data-i="${i}">${icon('trash', 22)}<span>${t('remove')}</span></button>
    </div>
  </li>`;
}

export function paidTicket(it) {
  const r = resolve(it);
  return `<li class="ticket ticket--paid">
    <span class="stamp stamp--paid" aria-label="${t('paid')}">${t('paid')}</span>
    <div class="ticket__main">
      <span class="ticket__art">${art(r.art)}</span>
      <div class="ticket__info">
        <p class="kicker">${esc(r.kind)}</p>
        <h3 class="ticket__name">${esc(r.name)}</h3>
        <p class="meta">${r.meta}</p>
      </div>
    </div>
    <div class="ticket__stub ticket__stub--paid">
      <span class="muted">${t('ref')} <b>${esc(it.ref)}</b> · ×${it.qty}</span>
      <b class="ticket__price">${fmtCur(it.amount, it.cur)}</b>
    </div>
  </li>`;
}

const seg = (k, v, label) =>
  `<button class="seg__btn" data-act="setPref" data-k="${k}" data-v="${v}" aria-pressed="${state[k] === v}">${label}</button>`;

export function render() {
  const head = topbar({ title: t('tab_cart'), note: t('cart_note') });
  if (!state.cart.length) {
    return `${head}
    <section class="paper empty-state tape">
      <span class="empty-state__art">${art('market')}</span>
      <h2 class="section-title section-title--sm">${t('cart_empty')}</h2>
      <p>${t('cart_empty_text')}</p>
      <a class="btn btn-primary btn-block" href="#discover">${icon('compass')} ${t('go_discover')}</a>
    </section>
    ${state.paid.length ? `<a class="btn btn-ghost btn-block spaced" href="#island/journal">${icon('book')} ${t('see_journal')}</a>` : ''}`;
  }
  const total = state.cart.reduce((s, it) => s + lineTotal(it), 0);
  return `${head}
  <ul class="tickets">${state.cart.map(ticket).join('')}</ul>
  <section class="paper summary">
    <p class="field-label" id="cur-l">${t('currency')}</p>
    <div class="seg" role="group" aria-labelledby="cur-l">${seg('cur', 'EUR', '€ Euro')}${seg('cur', 'USD', '$ Dollar')}</div>
    <p class="total-line total-line--big"><span>${t('total')}</span><b>${fmtCur(total)}</b></p>
    <p class="muted small">${tn('total_note', state.cart.length)}</p>
    <button class="btn btn-applepay btn-block" data-act="applePay">${t('pay_with')} <span class="ap-word">Apple Pay</span></button>
    <p class="sim-note">${icon('info', 18)} ${t('sim_note')}</p>
  </section>
  <a class="btn btn-ghost btn-block spaced" href="#discover">${icon('compass')} ${t('continue')}</a>`;
}

function finalize() {
  const ref = `ANS-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const now = new Date().toISOString();
  for (const it of state.cart) {
    state.paid.unshift({ ...it, ref, paidAt: now, cur: state.cur, amount: lineTotal(it) });
    if (it.type === 'book' && !state.stamps.includes(it.id)) state.stamps.push(it.id);
    if (it.type === 'don') state.donations[it.id] = (state.donations[it.id] || 0) + DONATION * it.qty;
  }
  state.cart = [];
  save();
  location.hash = '#island/journal';
  toast(`${icon('check', 22)}<span>${t('paid_ok', { ref })}</span>`);
}

export const actions = {
  cartQty(d) {
    const it = state.cart[Number(d.i)];
    if (it) it.qty = Math.min(20, Math.max(1, it.qty + Number(d.d)));
  },
  removeItem(d) { state.cart.splice(Number(d.i), 1); },
  applePay() {
    if (!state.cart.length) return false;
    const total = state.cart.reduce((s, it) => s + lineTotal(it), 0);
    openApplePay({ total: fmtCur(total), onSuccess: finalize });
    return false;
  },
};
