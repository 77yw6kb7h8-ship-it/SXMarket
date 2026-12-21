// Réservation (simulée) : hébergements, activités à créneaux, locations et tables de restaurant.
import { state } from '../store.js';
import { t, tn, L, esc, isoDay, addDays, fromIso, dayFromToday, fmtDate, dateLong, fmtSlot, fmtCur, price, money } from '../i18n.js';
import { icon } from '../icons.js';
import { UNITS, byId, optOf, unitPrice, isSpan, isStay } from '../data.js';
import { toast, stepper, priceLine, placePhoto, mi } from '../ui.js';

const MAX_AHEAD = 365; // on réserve jusqu'à un an à l'avance
const MAX_TABLE = 12;

let draft = { id: null };

const nowHm = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const isPast = (date, slot) => date < isoDay(0) || (date === isoDay(0) && !!slot && slot <= nowHm());
const openOn = (p, iso) => !(p.closed || []).includes(fromIso(iso).getDay());
const slotList = (p) => (p.table ? p.table.slots : optOf(p, draft.opt)?.slots || p.slots || []);
const freeSlots = (p, iso) => (openOn(p, iso) ? slotList(p).filter((s) => !isPast(iso, s)) : []);
// Un jour est réservable s'il est ouvert et s'il reste au moins un créneau (quand la fiche en a).
const bookable = (p, iso) => iso >= isoDay(0) && iso <= isoDay(MAX_AHEAD) && openOn(p, iso) && (!slotList(p).length || freeSlots(p, iso).length > 0);
const maxGuests = (p) => (p.table ? MAX_TABLE : optOf(p, draft.opt)?.max || 20);

function firstOpen(p) {
  for (let o = 1; o < 15; o++) if (bookable(p, isoDay(o))) return isoDay(o);
  return isoDay(1);
}

// Garde un brouillon toujours valide : créneau disponible, voyageurs dans la limite de la chambre.
function normalize(p) {
  const free = freeSlots(p, draft.date);
  if (!free.includes(draft.slot)) draft.slot = free[0] || null;
  draft.guests = Math.min(draft.guests, maxGuests(p));
}

function ensureDraft(p) {
  if (draft.id === p.id && draft.date >= isoDay(0)) { normalize(p); return; }
  draft = { id: p.id, opt: p.options?.[0].id || null, zone: p.table?.zones?.[0].id || null, slot: null, guests: 2,
    qty: isStay(p) ? 3 : p.unit === 'pers' ? 2 : 1 };
  draft.date = firstOpen(p);
  normalize(p);
}

/* ---------- Morceaux d'interface ---------- */
function dateChip(p, o) {
  const iso = isoDay(o);
  const d = dayFromToday(o);
  const top = o === 0 ? t('today') : o === 1 ? t('tomorrow') : fmtDate(d, { weekday: 'short' });
  return `<button class="chip chip--date" data-act="pickDate" data-date="${iso}" aria-pressed="${draft.date === iso}" ${bookable(p, iso) ? '' : 'disabled'}>
    <span>${top}</span><b>${fmtDate(d, { day: 'numeric', month: 'short' })}</b></button>`;
}

function datePicker(p, label) {
  return `<p class="field-label">${label}</p>
    <div class="date-chips">${[0, 1, 2, 3, 4, 5].map((o) => dateChip(p, o)).join('')}</div>
    <label class="field other-date ${draft.date > isoDay(5) ? 'is-on' : ''}"><span class="field-label">${t('other_date')}</span>
      <input type="date" data-book-date value="${draft.date}" min="${isoDay(0)}" max="${isoDay(MAX_AHEAD)}"></label>`;
}

function slotPicker(p) {
  const all = slotList(p);
  if (!all.length) return '';
  const free = freeSlots(p, draft.date);
  if (!free.length) return `<p class="book-msg" role="status">${icon('info', 20)} ${openOn(p, draft.date) ? t('no_slot') : t('closed_day')}</p>`;
  return `<p class="field-label">${t('pick_slot')}</p>
    <div class="slots">${all.map((s) => `<button class="chip chip--slot" data-act="pickSlot" data-s="${s}" aria-pressed="${draft.slot === s}" ${free.includes(s) ? '' : 'disabled'}>${fmtSlot(s)}</button>`).join('')}</div>`;
}

function optionPicker(p) {
  if (!p.options) return '';
  return `<p class="field-label">${isStay(p) ? t('pick_room') : t('pick_option')}</p>
    <div class="opts">${p.options.map((o) => `<button class="opt" data-act="pickOpt" data-o="${o.id}" aria-pressed="${draft.opt === o.id}">
      <span class="opt__txt"><b>${esc(L(o.label))}</b>${o.max ? `<span class="muted">${t('up_to', { n: o.max })}</span>` : ''}</span>
      <span class="price">${money(o.price)}</span></button>`).join('')}</div>`;
}

const range = (from, n) => t('range', { a: dateLong(from), b: dateLong(addDays(from, n)) });

/* ---------- Hébergement, activité, location : passe par le panier ---------- */
export function bookingBox(p) {
  ensureDraft(p);
  const u = UNITS[p.unit];
  const title = isStay(p) ? t('book_stay') : p.unit === 'job' ? t('book_job') : t('book');
  const dateLbl = isStay(p) ? t('pick_arrival') : p.unit === 'day' ? t('pick_start') : t('pick_date');
  const ok = bookable(p, draft.date) && (!slotList(p).length || draft.slot);
  return `<section class="paper booking tape tape--right" aria-labelledby="bk-title">
    <h2 id="bk-title" class="section-title section-title--sm">${title}</h2>
    <p class="price-big">${priceLine(p)}</p>
    ${optionPicker(p)}
    ${datePicker(p, dateLbl)}
    ${slotPicker(p)}
    <p class="field-label">${L(u.qty)}</p>
    ${stepper('draftQty', draft.qty, L(u.qty))}
    ${isStay(p) ? `<p class="field-label">${t('guests')}</p>${stepper('draftGuests', draft.guests, t('guests'), '', maxGuests(p))}` : ''}
    ${isSpan(p) ? `<p class="book-recap">${icon('calendar', 20)} <span>${range(draft.date, draft.qty)}</span></p>` : ''}
    <p class="total-line"><span>${t('total')}</span><b>${fmtCur(price(unitPrice(p, draft.opt)) * draft.qty)}</b></p>
    <button class="btn btn-primary btn-block" data-act="addToCart" data-id="${p.id}" ${ok ? '' : 'disabled'}>${icon('basket')} ${t('add_cart')}</button>
  </section>`;
}

/* ---------- Table de restaurant : confirmée tout de suite, sans paiement ---------- */
const upcoming = (r) => !isPast(r.date, r.slot);
const byWhen = (a, b) => `${a.date}${a.slot}`.localeCompare(`${b.date}${b.slot}`);
export const upcomingTables = () => state.tables.filter((r) => byId(r.id) && upcoming(r)).sort(byWhen);

export function tableTicket(r) {
  const p = byId(r.id);
  const zone = p.table?.zones?.find((z) => z.id === r.zone);
  return `<li class="ticket ticket--paid ticket--table">
    <span class="stamp stamp--paid">${t('table_ok')}</span>
    <div class="ticket__main">
      <span class="ticket__art">${placePhoto(p)}</span>
      <div class="ticket__info">
        <p class="kicker">${t('kind_table')}</p>
        <h3 class="ticket__name">${esc(L(p.name))}</h3>
        <p class="meta">${mi('calendar', esc(dateLong(r.date)))} ${mi('clock', fmtSlot(r.slot))} ${mi('users', tn('n_guests', r.guests))} ${mi('pin', esc(p.area))}</p>
        ${zone ? `<p class="muted small">${esc(L(zone.label))}</p>` : ''}
      </div>
    </div>
    <div class="ticket__stub ticket__stub--paid"><span class="muted">${t('ref')} <b>${esc(r.ref)}</b></span>
      <button class="btn-remove" data-act="cancelTable" data-ref="${esc(r.ref)}">${icon('x', 22)}<span>${t('table_cancel')}</span></button></div>
  </li>`;
}

export function tableBox(p) {
  ensureDraft(p);
  const mine = upcomingTables().filter((r) => r.id === p.id);
  const ok = bookable(p, draft.date) && draft.slot;
  return `${mine.length ? `<h2 class="section-title section-title--sm">${t('my_tables_here')}</h2><ul class="tickets">${mine.map(tableTicket).join('')}</ul>` : ''}
  <section class="paper booking tape tape--right" aria-labelledby="tb-title">
    <h2 id="tb-title" class="section-title section-title--sm">${t('book_table')}</h2>
    <p class="price-big">${priceLine(p)} <span class="unit">${t('per_dish')}</span></p>
    <p class="muted">${t('table_free')}</p>
    ${datePicker(p, t('pick_date'))}
    ${slotPicker(p)}
    <p class="field-label">${t('guests_table')}</p>
    ${stepper('draftGuests', draft.guests, t('guests_table'), '', MAX_TABLE)}
    ${p.table.zones ? `<p class="field-label">${t('pick_zone')}</p>
    <div class="slots">${p.table.zones.map((z) => `<button class="chip chip--slot" data-act="pickZone" data-z="${z.id}" aria-pressed="${draft.zone === z.id}">${esc(L(z.label))}</button>`).join('')}</div>` : ''}
    <button class="btn btn-primary btn-block spaced-sm" data-act="bookTable" data-id="${p.id}" ${ok ? '' : 'disabled'}>${icon('check')} ${ok
      ? t('table_cta', { n: draft.guests, h: fmtSlot(draft.slot) }) : t('book_table')}</button>
    <p class="sim-note">${icon('info', 18)} ${t('table_sim')}</p>
  </section>`;
}

/* ---------- Actions ---------- */
// Champ « autre date ». Renvoie true si l'écran doit être redessiné.
export function setDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso) || iso < isoDay(0) || iso > isoDay(MAX_AHEAD)) return false;
  draft.date = iso;
  return true;
}

export const actions = {
  pickDate(d) { draft.date = d.date; },
  pickSlot(d) { draft.slot = d.s; },
  pickOpt(d) { draft.opt = d.o; },
  pickZone(d) { draft.zone = d.z; },
  draftQty(d) { draft.qty = Math.min(20, Math.max(1, draft.qty + Number(d.d))); },
  draftGuests(d) { draft.guests = Math.min(maxGuests(byId(draft.id)), Math.max(1, draft.guests + Number(d.d))); },
  addToCart(d) {
    const p = byId(d.id);
    ensureDraft(p);
    if (!bookable(p, draft.date) || (slotList(p).length && !draft.slot)) return; // créneau passé entre-temps : on redessine
    const line = { type: 'book', id: p.id, date: draft.date, qty: draft.qty };
    if (draft.opt) line.opt = draft.opt;
    if (draft.slot) line.slot = draft.slot;
    if (isStay(p)) line.guests = draft.guests;
    const ex = state.cart.find((i) => i.type === 'book' && i.id === line.id && i.date === line.date && i.opt === line.opt && i.slot === line.slot);
    // Séjour ou location : on remplace la durée ; sinon on ajoute des places.
    if (ex) Object.assign(ex, line, { qty: isSpan(p) ? line.qty : Math.min(20, ex.qty + line.qty) });
    else state.cart.push(line);
    toast(`${icon('check', 22)}<span>${t('added_cart')}</span><a class="toast__link" href="#cart">${t('see_cart')}</a>`);
  },
  bookTable(d) {
    const p = byId(d.id);
    ensureDraft(p);
    if (!bookable(p, draft.date) || !draft.slot) return;
    const same = state.tables.find((r) => r.id === p.id && r.date === draft.date && r.slot === draft.slot);
    if (same) Object.assign(same, { guests: draft.guests, zone: draft.zone });
    else state.tables.push({ id: p.id, date: draft.date, slot: draft.slot, guests: draft.guests, zone: draft.zone, ref: `TAB-${Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, 'X')}` });
    toast(`${icon('check', 22)}<span>${same ? t('table_updated') : t('table_done')}</span><a class="toast__link" href="#island/journal">${t('see_bookings')}</a>`);
  },
  cancelTable(d) {
    state.tables = state.tables.filter((r) => r.ref !== d.ref);
    toast(`${icon('check', 22)}<span>${t('table_cancelled')}</span>`);
  },
};
