// Onglet Panier : tickets, total, paiement Apple Pay simulé.
import { state, save, addPoints } from '../store.js';
import { t, tn, L, esc, money, price, fmtCur, dateLong, fmtSlot, addDays, fromIso, fmtDate } from '../i18n.js';
import { RATE } from '../data.js';
import { icon } from '../icons.js';
import { art } from '../art.js';
import { PRODUCTS, ASSOS, UNITS, DONATION, GASPI, GASPI_PTS, byId, optOf, unitPrice, isSpan } from '../data.js';
import { topbar, toast, rubric, stepper, mi, placePhoto, photo } from '../ui.js';
import { openApplePay } from '../applepay.js';

// Décrit une ligne du panier, quel que soit son type.
export function resolve(item) {
  if (item.type === 'book') {
    const p = byId(item.id);
    const opt = optOf(p, item.opt);
    const short = (iso) => fmtDate(fromIso(iso), { weekday: 'short', day: 'numeric', month: 'short' });
    const when = isSpan(p) ? `${short(item.date)} → ${short(addDays(item.date, item.qty))}` : dateLong(item.date);
    return { kind: L(rubric(p.cat).label), name: L(p.name), img: placePhoto(p), unit: unitPrice(p, item.opt), unitLabel: L(UNITS[p.unit].per), qtyLabel: L(UNITS[p.unit].qty),
      detail: opt ? L(opt.label) : '',
      meta: [mi('calendar', esc(when)), item.slot ? mi('clock', fmtSlot(item.slot)) : '', item.guests ? mi('users', tn('n_guests', item.guests)) : '', mi('pin', esc(p.area))].filter(Boolean).join(' ') };
  }
  if (item.type === 'product') {
    const m = PRODUCTS.find((x) => x.id === item.id);
    return { kind: t('kind_product'), name: L(m.name), img: photo(m.ph, { fallback: m.art }), unit: m.price, unitLabel: t('per_item'),
      meta: mi('store', `${esc(m.seller)} · ${esc(m.area)}`) };
  }
  if (item.type === 'gaspi') {
    const g = GASPI.find((x) => x.id === item.id);
    return { kind: t('kind_gaspi'), name: `${L(g.title)} · ${g.shop}`, img: photo(g.ph, { fallback: 'market' }), unit: g.price, unitLabel: t('per_bag'), single: true,
      meta: `${mi('clock', esc(t('pickup_today', { h: g.pickup })))} ${mi('pin', esc(g.area))}` };
  }
  const s = ASSOS.find((x) => x.id === item.id);
  return { kind: t('kind_don'), name: s.name, img: art(s.art), unit: DONATION, unitLabel: t('per_don'),
    meta: esc(L(s.goal)) };
}

const lineTotal = (it) => price(resolve(it).unit) * it.qty;
// Total, avec la cagnotte citoyenne (stockée en €) déduite si l'utilisateur le souhaite.
function totals() {
  const gross = state.cart.reduce((s, it) => s + lineTotal(it), 0);
  const credit = state.useWallet ? Math.min(gross, price(state.wallet)) : 0;
  return { gross, credit, total: Math.round((gross - credit) * 100) / 100 };
}
// Un séjour de 5 nuits compte pour un seul article.
export const cartCount = () => state.cart.reduce((n, i) => n + (i.type === 'book' && isSpan(byId(i.id)) ? 1 : i.qty), 0);

function ticket(it, i) {
  const r = resolve(it);
  return `<li class="ticket">
    <div class="ticket__main">
      <span class="ticket__art">${r.img}</span>
      <div class="ticket__info">
        <p class="kicker">${esc(r.kind)}</p>
        <h3 class="ticket__name">${esc(r.name)}</h3>
        ${r.detail ? `<p class="ticket__opt">${esc(r.detail)}</p>` : ''}
        <p class="meta">${r.meta}</p>
        <p class="muted small">${money(r.unit)} ${r.unitLabel}</p>
      </div>
    </div>
    <div class="ticket__stub">
      ${r.qtyLabel ? `<p class="ticket__qty muted small">${esc(r.qtyLabel)}</p>` : ''}
      ${r.single ? `<span class="muted">×1</span>` : stepper('cartQty', it.qty, `${r.qtyLabel || t('qty')} : ${r.name}`, `data-i="${i}"`)}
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
      <span class="ticket__art">${r.img}</span>
      <div class="ticket__info">
        <p class="kicker">${esc(r.kind)}</p>
        <h3 class="ticket__name">${esc(r.name)}</h3>
        ${r.detail ? `<p class="ticket__opt">${esc(r.detail)}</p>` : ''}
        <p class="meta">${r.meta}</p>
      </div>
    </div>
    <div class="ticket__stub ticket__stub--paid">
      <span class="muted">${it.type === 'gaspi' ? `${t('pickup_code')} <b>${esc(it.ref.slice(-4))}</b>` : `${t('ref')} <b>${esc(it.ref)}</b>`} · ×${it.qty}</span>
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
  const { gross, credit, total } = totals();
  return `${head}
  <ul class="tickets">${state.cart.map(ticket).join('')}</ul>
  <section class="paper summary">
    <p class="field-label" id="cur-l">${t('currency')}</p>
    <div class="seg" role="group" aria-labelledby="cur-l">${seg('cur', 'EUR', '€ Euro')}${seg('cur', 'USD', '$ Dollar')}</div>
    ${state.wallet > 0 ? `<button class="switch-row" role="switch" aria-checked="${state.useWallet}" data-act="toggleWallet">
      <span>${icon('wallet', 22)} ${t('use_wallet', { amount: fmtCur(state.wallet, 'EUR') })}</span><span class="switch" aria-hidden="true"><span></span></span></button>` : ''}
    ${credit ? `<p class="total-line total-line--sub"><span>${t('subtotal')}</span><span>${fmtCur(gross)}</span></p>
    <p class="total-line total-line--sub"><span>${t('wallet_credit')}</span><span>− ${fmtCur(credit)}</span></p>` : ''}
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
  const { credit } = totals();
  if (credit) state.wallet = Math.max(0, Math.round((state.wallet - (state.cur === 'USD' ? credit / RATE : credit)) * 100) / 100);
  state.useWallet = false;
  for (const it of state.cart) {
    state.paid.unshift({ ...it, ref, paidAt: now, cur: state.cur, amount: lineTotal(it) });
    if (it.type === 'book' && !state.stamps.includes(it.id)) state.stamps.push(it.id);
    if (it.type === 'gaspi') {
      state.gaspiTaken[it.id] = (state.gaspiTaken[it.id] || 0) + it.qty;
      addPoints(GASPI_PTS * it.qty, 'log_gaspi');
    }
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
  toggleWallet() { state.useWallet = !state.useWallet; },
  applePay() {
    if (!state.cart.length) return false;
    const { total } = totals();
    openApplePay({ total: fmtCur(total), onSuccess: finalize });
    return false;
  },
};
