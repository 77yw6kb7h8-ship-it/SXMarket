// Onglet Discover : accueil, rubriques, fiches et réservation.
import { state, toggleIn } from '../store.js';
import { t, tn, L, esc, isoDay, dayFromToday, fmtDate, fmtCur, price } from '../i18n.js';
import { icon } from '../icons.js';
import { art } from '../art.js';
import { APP, PLACES, RUBRICS, ALERTS, WEATHER, UNITS, byId } from '../data.js';
import { topbar, toast, rubric, stars, priceLine, eventDays, directionsUrl, placeCard, stepper, norm } from '../ui.js';

let draft = { id: null, date: null, qty: 1 };

export function render(r) {
  if (r.name === 'place') return renderPlace(r.parts[1]);
  if (r.parts[1]) return renderRubric(r.parts[1]);
  return renderHome();
}

const events = () => PLACES.filter((p) => p.cat === 'event').sort((a, b) => eventDays(a) - eventDays(b));

function eventRow(p) {
  const d = dayFromToday(eventDays(p));
  return `<li><a class="event-row paper" href="#place/${p.id}">
    <span class="datebox" aria-hidden="true"><b>${d.getDate()}</b><span>${fmtDate(d, { month: 'short' }).replace('.', '')}</span></span>
    <span class="event-row__body"><b>${esc(L(p.name))}</b>
      <span class="muted">${fmtDate(d, { weekday: 'long', day: 'numeric', month: 'long' })} · ${esc(p.area)}</span></span>
    ${icon('chevron', 22)}
  </a></li>`;
}

function polaroid(p, i) {
  return `<a class="polaroid" role="listitem" href="#place/${p.id}" style="--rot:${i % 2 ? 1.2 : -1.2}deg">
    ${p.tag ? `<span class="sticky hand">${esc(L(p.tag))}</span>` : ''}
    <span class="polaroid__img">${art(p.art)}</span>
    <span class="polaroid__cap"><b>${esc(L(p.name))}</b><span class="polaroid__meta">${esc(p.area)}</span><span class="price">${priceLine(p)}</span></span>
  </a>`;
}

function renderHome() {
  const al = ALERTS[0];
  const featured = PLACES.filter((p) => p.featured);
  return `
  <header class="hero">
    <p class="brand"><span class="brand__mark">${APP.name}</span><span class="hand brand__tag">${t('tagline')}</span></p>
    <h1 class="title title--xl">${t('hello')}<br><span class="title__sub">${t('today_in')}</span></h1>
    <p class="weather">${icon('sun', 22)}<span>${t('weather', WEATHER)}</span></p>
  </header>
  <a class="alert-strip" href="#infos">${icon('alert', 26)}<span><b>${esc(L(al.title))}</b><br><span class="muted">${esc(L(al.when))}</span></span>${icon('chevron', 22)}</a>
  <label class="search">${icon('search', 24)}<span class="sr-only">${t('search')}</span>
    <input type="search" data-search placeholder="${t('search_ph')}" autocomplete="off" enterkeyhint="search"></label>
  <div id="search-results" hidden></div>
  <div id="home-main">
    <h2 class="section-title">${t('what_todo')}</h2>
    <div class="tiles">${RUBRICS.map((rb) => {
      const n = PLACES.filter((p) => p.cat === rb.id).length;
      return `<a class="tile" href="#discover/${rb.id}">
        <span class="tile__icon tile__icon--${rb.id}">${icon(rb.icon, 30)}</span>
        <span class="tile__label">${L(rb.label)}</span>
        <span class="tile__count">${t(rb.id === 'event' ? 'n_events' : 'n_places', { n })}</span></a>`;
    }).join('')}</div>
    <h2 class="section-title">${t('featured')} <span class="hand hand--note">${t('featured_note')}</span></h2>
    <div class="hscroll" role="list">${featured.map(polaroid).join('')}</div>
    <h2 class="section-title">${t('this_week')}</h2>
    <ul class="events">${events().slice(0, 3).map(eventRow).join('')}</ul>
    <a class="promo paper tape tape--lagoon" href="#island">
      <span class="promo__icon">${icon('users', 30)}</span>
      <span><b>${t('promo_title')}</b><br>${t('promo_text')}</span>${icon('chevron', 24)}</a>
  </div>`;
}

export function search(q) {
  const box = document.getElementById('search-results');
  const main = document.getElementById('home-main');
  if (!box || !main) return;
  const n = norm(q.trim());
  if (n.length < 2) { box.hidden = true; main.hidden = false; return; }
  const res = PLACES.filter((p) =>
    norm([p.name.fr, p.name.en, p.area, L(p.desc), p.kw || '', L(rubric(p.cat).label)].join(' ')).includes(n));
  box.hidden = false;
  main.hidden = true;
  box.innerHTML = `<h2 class="section-title">${tn('results', res.length)}</h2>` +
    (res.length ? `<div class="list">${res.map(placeCard).join('')}</div>` : `<p class="paper empty">${t('no_results')}</p>`);
}

function renderRubric(id) {
  const rb = rubric(id);
  if (!rb) return notFound();
  const list = PLACES.filter((p) => p.cat === id);
  if (id === 'event') {
    return `${topbar({ title: L(rb.label), back: '#discover', note: t('n_events', { n: list.length }) })}
      <ul class="events">${events().map(eventRow).join('')}</ul>`;
  }
  return `${topbar({ title: L(rb.label), back: '#discover', note: t('n_places', { n: list.length }) })}
    <div class="list">${list.map(placeCard).join('')}</div>`;
}

function notFound() {
  return `${topbar({ back: '#discover' })}<p class="paper empty">${t('not_found')}</p>`;
}

function dateChip(o) {
  const iso = isoDay(o);
  const d = dayFromToday(o);
  const top = o === 0 ? t('today') : o === 1 ? t('tomorrow') : fmtDate(d, { weekday: 'short' });
  const on = draft.date === iso;
  return `<button class="chip chip--date" data-act="pickDate" data-date="${iso}" aria-pressed="${on}">
    <span>${top}</span><b>${fmtDate(d, { day: 'numeric', month: 'short' })}</b></button>`;
}

function bookingBox(p) {
  const u = UNITS[p.unit];
  return `<section class="paper booking tape tape--right" aria-labelledby="bk-title">
    <h2 id="bk-title" class="section-title section-title--sm">${p.unit === 'job' ? t('book_job') : t('book')}</h2>
    <p class="price-big">${priceLine(p)}</p>
    <p class="field-label">${t('pick_date')}</p>
    <div class="date-chips">${[0, 1, 2, 3, 4, 5].map(dateChip).join('')}</div>
    <p class="field-label">${L(u.qty)}</p>
    ${stepper('draftQty', draft.qty, L(u.qty))}
    <p class="total-line"><span>${t('total')}</span><b>${fmtCur(price(p.price) * draft.qty)}</b></p>
    <button class="btn btn-primary btn-block" data-act="addToCart" data-id="${p.id}">${icon('basket')} ${t('add_cart')}</button>
  </section>`;
}

function visitBox(p) {
  if (p.cat === 'event') {
    return `<section class="paper visit">
      <p class="lead">${icon('check', 22)} ${t('event_free')}</p>
      <a class="btn btn-ghost btn-block" href="${directionsUrl(p.lat, p.lng)}" target="_blank" rel="noopener">${icon('route')} ${t('directions')}</a>
    </section>`;
  }
  const has = state.stamps.includes(p.id);
  return `<section class="paper visit tape" aria-labelledby="vb-title">
    <h2 id="vb-title" class="section-title section-title--sm">${t('journal_box')}</h2>
    ${p.priceRange ? `<p class="price-big">${priceLine(p)} <span class="unit">${t('per_dish')}</span></p>` : ''}
    ${has
      ? `<p class="stamp-earned"><span class="stamp">${icon('check', 20)} ${t('stamp_ok')}</span></p><p class="muted">${t('stamp_ok_text')}</p>`
      : `<p>${t('stamp_cta_text')}</p><button class="btn btn-lagoon btn-block" data-act="addStamp" data-id="${p.id}">${icon('stamp')} ${t('stamp_cta')}</button>`}
    <a class="btn btn-ghost btn-block" href="${directionsUrl(p.lat, p.lng)}" target="_blank" rel="noopener">${icon('route')} ${t('directions')}</a>
  </section>`;
}

function renderPlace(id) {
  const p = byId(id);
  if (!p) return notFound();
  if (draft.id !== id) draft = { id, date: isoDay(1), qty: p.unit === 'pers' ? 2 : 1 };
  const fav = state.favs.includes(id);
  const rb = rubric(p.cat);
  const when = p.cat === 'event'
    ? `${fmtDate(dayFromToday(eventDays(p)), { weekday: 'long', day: 'numeric', month: 'long' })} · ${L(p.hours)}`
    : L(p.hours);
  return `${topbar({ back: `#discover/${p.cat}` })}
  <article class="place">
    <figure class="polaroid polaroid--hero tape">
      <span class="polaroid__img">${art(p.art, L(p.name))}</span>
      ${p.tag ? `<figcaption class="sticky hand">${esc(L(p.tag))}</figcaption>` : ''}
    </figure>
    <p class="kicker">${L(rb.label)}</p>
    <h1 class="title">${esc(L(p.name))}</h1>
    <ul class="facts">
      <li>${icon('pin')} <span>${esc(p.area)}</span></li>
      <li>${icon(p.cat === 'event' ? 'calendar' : 'clock')} <span>${esc(when)}</span></li>
      ${p.langs ? `<li>${icon('globe')} <span>${t('langs')} : ${p.langs.join(' · ')}</span></li>` : ''}
      ${p.rating ? `<li>${stars(p.rating, p.reviews)}</li>` : ''}
    </ul>
    <p class="lead">${esc(L(p.desc))}</p>
    <div class="btn-row">
      <button class="btn ${fav ? 'btn-done' : 'btn-ghost'}" data-act="toggleFav" data-id="${id}" aria-pressed="${fav}">${icon('heart')} ${fav ? t('fav_on') : t('fav_add')}</button>
      <a class="btn btn-ghost" href="#map/${id}">${icon('map')} ${t('see_map')}</a>
    </div>
    ${p.price ? bookingBox(p) : visitBox(p)}
  </article>`;
}

export const actions = {
  pickDate(d) { draft.date = d.date; },
  draftQty(d) { draft.qty = Math.min(20, Math.max(1, draft.qty + Number(d.d))); },
  addToCart(d) {
    const date = draft.date || isoDay(1);
    const ex = state.cart.find((i) => i.type === 'book' && i.id === d.id && i.date === date);
    if (ex) ex.qty = Math.min(20, ex.qty + draft.qty);
    else state.cart.push({ type: 'book', id: d.id, date, qty: draft.qty });
    toast(`${icon('check', 22)}<span>${t('added_cart')}</span><a class="toast__link" href="#cart">${t('see_cart')}</a>`);
  },
  toggleFav(d) { toggleIn(state.favs, d.id); },
  addStamp(d) {
    if (!state.stamps.includes(d.id)) state.stamps.push(d.id);
    toast(`${icon('stamp', 22)}<span>${t('stamp_added')}</span>`);
  },
};
