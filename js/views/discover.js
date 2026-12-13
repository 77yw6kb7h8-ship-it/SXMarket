// Onglet Discover : à la une, alertes, rubriques, sections par catégorie, fiches et réservation.
import { state, toggleIn, isResident } from '../store.js';
import { t, tn, L, esc, isoDay, dayFromToday, fmtDate, dateLong, fmtCur, price, money, fmtKm } from '../i18n.js';
import { icon } from '../icons.js';
import { APP, PLACES, RUBRICS, activeAlerts, activeNews, newsById, WEATHER, UNITS, GASPI, POSTS, ADS, STAMP_RADIUS_KM, byId } from '../data.js';
import { topbar, toast, rubric, stars, priceLine, eventDays, directionsUrl, placeCard, photoCard, placePhoto, photo, photoCredit, stepper, norm, mi, dist } from '../ui.js';
import { byDistance, distOf, nearestArea, locate } from '../geo.js';

let draft = { id: null, date: null, qty: 1 };
let sub = 'all';
let subFor = null;

const STAMPABLE = ['beach', 'sight', 'food', 'trip', 'shop'];

export function render(r) {
  if (r.name === 'place') return renderPlace(r.parts[1]);
  if (r.name === 'news') return renderNews(r.parts[1]);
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

/* ---------- À la une ---------- */
function featCard(p, i) {
  return `<a class="feat__card" href="#place/${p.id}" aria-label="${esc(L(p.name))}" data-i="${i}">
    ${placePhoto(p, { eager: i === 0 })}
    <span class="feat__shade" aria-hidden="true"></span>
    ${p.tag ? `<span class="sticky hand feat__tag">${esc(L(p.tag))}</span>` : ''}
    <span class="feat__txt">
      <span class="feat__kicker">${esc(L(rubric(p.cat).label))}</span>
      <b class="feat__name">${esc(L(p.name))}</b>
      <span class="feat__meta">${mi('pin', esc(p.area))} · ${fmtKm(distOf(p))} · ${priceLine(p)}</span>
    </span>
  </a>`;
}

const newsWhen = (n) => (n.date === isoDay(0) ? t('news_today') : dateLong(n.date));

function newsCard(n, i) {
  return `<a class="feat__card feat__card--news" href="#news/${n.id}" aria-label="${esc(t('news'))} : ${esc(L(n.title))}" data-i="${i}">
    ${photo(n.ph, { eager: i === 0 })}
    <span class="feat__shade" aria-hidden="true"></span>
    ${n.tag ? `<span class="sticky hand feat__tag">${esc(L(n.tag))}</span>` : ''}
    <span class="feat__txt">
      <span class="feat__kicker">${esc(t('news'))} · ${esc(newsWhen(n))}</span>
      <b class="feat__name">${esc(L(n.title))}</b>
      <span class="feat__meta">${mi('pin', esc(n.area))} · ${t('news_read')}</span>
    </span>
  </a>`;
}

function featured() {
  const news = activeNews();
  const list = [...news, ...PLACES.filter((p) => p.featured)];
  return `<section class="feat" aria-roledescription="carousel" aria-label="${t('featured')}">
    <p class="feat__label"><span class="stamp stamp--sm">${t('featured')}</span> <span class="hand hand--note">${news.length ? t('featured_note_news') : t('featured_note')}</span></p>
    <div class="feat__track" id="feat-track">${list.map((x, i) => (i < news.length ? newsCard(x, i) : featCard(x, i))).join('')}</div>
    <div class="feat__dots" role="group" aria-label="${t('featured')}">${list.map((p, i) =>
      `<button class="feat__dot" data-act="featGo" data-i="${i}" aria-label="${esc(L(p.short || p.name))}" aria-current="${i === 0}"></button>`).join('')}</div>
  </section>`;
}

/* ---------- Bandeau d'alertes qui défile ---------- */
function ticker() {
  const ALERTS = activeAlerts();
  const items = ALERTS.map((a) => `<span class="ticker__item ticker__item--${a.level}">${icon(a.level === 'orange' ? 'alert' : 'info', 20)}<b>${esc(L(a.title))}</b><span class="muted">· ${esc(L(a.when))}</span></span>`).join('');
  const secs = Math.max(14, ALERTS.length * 7);
  return `<a class="ticker" href="#infos" aria-label="${tn('alerts_n', ALERTS.length)} : ${esc(ALERTS.map((a) => L(a.title)).join(' ; '))}">
    <span class="ticker__badge" aria-hidden="true">${icon('alert', 22)}<b>${ALERTS.length}</b></span>
    <span class="ticker__win" aria-hidden="true"><span class="ticker__track" style="--secs:${secs}s">
      <span class="ticker__group">${items}</span><span class="ticker__group ticker__dup">${items}</span></span></span>
  </a>`;
}

/* ---------- Annonces proches (résidents) ---------- */
function nearAds() {
  const gaspi = GASPI.filter((g) => (g.left - (state.gaspiTaken[g.id] || 0)) > 0).map((g) => ({
    o: g, href: '#island/gaspi', icon: 'leaf', kind: t('kind_gaspi'), title: `${L(g.title)} · ${g.shop}`, right: `<b class="price">${money(g.price)}</b>`,
  }));
  const help = [...state.posts, ...POSTS].filter((p) => !p.mine).map((p) => ({
    o: p, href: '#island/help', icon: { need: 'hand', offer: 'heart', ride: 'car' }[p.type], kind: t(`type_${p.type}`), title: L(p.title),
    right: p.pay ? `<b class="price">${money(p.pay)}</b>` : p.pts ? `<b class="pts">+${p.pts} pts</b>` : '',
  }));
  const ads = ADS.map((a) => ({ o: a, href: '#island/market', icon: 'tag', kind: t('kind_ad'), title: L(a.title), right: `<b class="price">${a.price ? money(a.price) : t('free_give')}</b>` }));
  const list = [...gaspi, ...help, ...ads].sort((a, b) => distOf(a.o) - distOf(b.o)).slice(0, 5);
  return `<h2 class="section-title">${t('ads_near')} <span class="hand hand--note">${t('around', { area: esc(nearestArea()) })}</span></h2>
  <ul class="near-list">${list.map((x) => `<li><a class="near-row paper" href="${x.href}">
    <span class="near-row__ico">${icon(x.icon, 22)}</span>
    <span class="near-row__txt"><span class="kicker">${esc(x.kind)}</span><b>${esc(x.title)}</b>${dist(x.o)}</span>
    <span class="near-row__right">${x.right}</span></a></li>`).join('')}</ul>
  <a class="btn btn-ghost btn-block spaced-sm" href="#island">${icon('palm')} ${t('see_all_ads')}</a>`;
}

function catSection(cat) {
  const rb = rubric(cat);
  const list = byDistance(PLACES.filter((p) => p.cat === cat)).slice(0, 8);
  return `<div class="sec-head"><h2 class="section-title">${icon(rb.icon, 24)} ${L(rb.label)}</h2>
    <a class="link-all" href="#discover/${cat}">${t('see_all')} ${icon('chevron', 18)}</a></div>
  <div class="hscroll hscroll--cards" role="list">${list.map(photoCard).join('')}</div>`;
}

function renderHome() {
  const res = isResident();
  const near = byDistance(PLACES.filter((p) => p.cat !== 'event' && p.cat !== 'craft')).slice(0, 6);
  return `
  <header class="home-head">
    <p class="brand"><span class="brand__mark">${APP.name}</span>
      <button class="loc-pill" data-act="relocate" aria-label="${t('loc_update')}">${icon('locate', 20)}<span>${esc(state.loc?.area || nearestArea())}</span></button></p>
    <p class="hello"><b>${t('hello')}</b> <span class="weather">${icon('sun', 20)}<span>${t('weather', WEATHER)}</span></span></p>
  </header>
  ${featured()}
  ${ticker()}
  <label class="search">${icon('search', 24)}<span class="sr-only">${t('search')}</span>
    <input type="search" data-search placeholder="${t('search_ph')}" autocomplete="off" enterkeyhint="search"></label>
  <div id="search-results" hidden></div>
  <div id="home-main">
    <nav class="rtiles" aria-label="${t('what_todo')}">${RUBRICS.map((rb) => `<a class="rtile" href="#discover/${rb.id}">
        <span class="rtile__img">${photo(rb.ph, { fallback: 'beach' })}</span>
        <span class="rtile__label">${L(rb.label)}</span></a>`).join('')}</nav>
    ${res ? nearAds() : ''}
    <div class="sec-head"><h2 class="section-title">${icon('locate', 24)} ${t('near_places')}</h2></div>
    <div class="hscroll hscroll--cards" role="list">${near.map(photoCard).join('')}</div>
    ${catSection('beach')}
    ${catSection('food')}
    ${catSection('trip')}
    ${catSection('sight')}
    <h2 class="section-title">${t('this_week')}</h2>
    <ul class="events">${events().slice(0, 3).map(eventRow).join('')}</ul>
    ${res
      ? `<a class="promo paper tape tape--lagoon" href="#island/points"><span class="promo__icon">${icon('coin', 30)}</span>
          <span><b>${t('promo_res_title', { n: state.points })}</b><br>${t('promo_res_text')}</span>${icon('chevron', 24)}</a>`
      : `<a class="promo paper tape tape--lagoon" href="#island/passport"><span class="promo__icon">${icon('passport', 30)}</span>
          <span><b>${t('promo_tour_title')}</b><br>${t('promo_tour_text')}</span>${icon('chevron', 24)}</a>`}
  </div>`;
}

export function search(q) {
  const box = document.getElementById('search-results');
  const main = document.getElementById('home-main');
  if (!box || !main) return;
  const n = norm(q.trim());
  if (n.length < 2) { box.hidden = true; main.hidden = false; return; }
  const res = byDistance(PLACES.filter((p) =>
    norm([p.name.fr, p.name.en, p.area, L(p.desc), p.kw || '', L(rubric(p.cat).label)].join(' ')).includes(n)));
  box.hidden = false;
  main.hidden = true;
  box.innerHTML = `<h2 class="section-title">${tn('results', res.length)} <span class="hand hand--note">${t('closest_first')}</span></h2>` +
    (res.length ? `<div class="list">${res.map(placeCard).join('')}</div>` : `<p class="paper empty">${t('no_results')}</p>`);
}

/* ---------- Rubrique : sous-catégories, du plus proche au plus loin ---------- */
function renderRubric(id) {
  const rb = rubric(id);
  if (!rb) return notFound();
  if (subFor !== id) { sub = 'all'; subFor = id; }
  const all = PLACES.filter((p) => p.cat === id);
  if (id === 'event') {
    return `${topbar({ title: L(rb.label), back: '#discover', note: t('n_events', { n: all.length }) })}
      <ul class="events">${events().map(eventRow).join('')}</ul>`;
  }
  const chips = rb.subs.length ? `<div class="chips" role="group" aria-label="${t('categories')}">
    <button class="chip" data-act="rubSub" data-s="all" aria-pressed="${sub === 'all'}">${t('f_all')}</button>
    ${rb.subs.map(([s, lbl]) => `<button class="chip" data-act="rubSub" data-s="${s}" aria-pressed="${sub === s}">${L(lbl)} <span class="chip__n">${all.filter((p) => p.sub === s).length}</span></button>`).join('')}
  </div>` : '';
  let body;
  if (rb.subs.length && sub === 'all') {
    body = rb.subs.map(([s, lbl]) => {
      const list = byDistance(all.filter((p) => p.sub === s));
      return list.length ? `<h2 class="section-title section-title--group">${L(lbl)}</h2><div class="list">${list.map(placeCard).join('')}</div>` : '';
    }).join('');
  } else {
    body = `<div class="list">${byDistance(rb.subs.length ? all.filter((p) => p.sub === sub) : all).map(placeCard).join('')}</div>`;
  }
  return `${topbar({ title: L(rb.label), back: '#discover', note: `${t('n_places', { n: all.length })} · ${t('closest_first')}` })}
    ${chips}${body}`;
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

// Tampon du passeport : sur place (moins de 400 m) ou déclaratif.
function stampBox(p) {
  const has = state.stamps.includes(p.id);
  const d = distOf(p);
  const onSite = d <= STAMP_RADIUS_KM;
  return `<section class="paper visit tape" aria-labelledby="vb-title">
    <h2 id="vb-title" class="section-title section-title--sm">${icon('passport', 22)} ${t('passport_box')}</h2>
    ${p.priceRange ? `<p class="price-big">${priceLine(p)} <span class="unit">${t('per_dish')}</span></p>` : ''}
    ${has
      ? `<p class="stamp-earned"><span class="stamp">${icon('check', 20)} ${t('stamp_ok')}</span></p><p class="muted">${t('stamp_ok_text')}</p>`
      : onSite
        ? `<p>${t('stamp_here_text')}</p><button class="btn btn-primary btn-block" data-act="addStamp" data-id="${p.id}">${icon('stamp')} ${t('stamp_here')}</button>`
        : `<p>${t('stamp_far', { d: fmtKm(d) })}</p><button class="btn btn-lagoon btn-block" data-act="addStamp" data-id="${p.id}">${icon('stamp')} ${t('stamp_cta')}</button>`}
  </section>`;
}

function renderPlace(id) {
  const p = byId(id);
  if (!p) return notFound();
  if (draft.id !== id) draft = { id, date: isoDay(1), qty: p.unit === 'pers' ? 2 : 1 };
  const fav = state.favs.includes(id);
  const rb = rubric(p.cat);
  const subLbl = rb.subs.find(([s]) => s === p.sub)?.[1];
  const when = p.cat === 'event'
    ? `${fmtDate(dayFromToday(eventDays(p)), { weekday: 'long', day: 'numeric', month: 'long' })} · ${L(p.hours)}`
    : L(p.hours);
  return `${topbar({ back: `#discover/${p.cat}` })}
  <article class="place">
    <figure class="polaroid polaroid--hero tape">
      <span class="polaroid__img">${placePhoto(p, { alt: L(p.name), eager: true })}</span>
      ${p.tag ? `<span class="sticky hand">${esc(L(p.tag))}</span>` : ''}
      <figcaption>${photoCredit(p.ph)}</figcaption>
    </figure>
    <p class="kicker">${L(rb.label)}${subLbl ? ` · ${L(subLbl)}` : ''}</p>
    <h1 class="title">${esc(L(p.name))}</h1>
    <ul class="facts">
      <li>${icon('pin')} <span>${esc(p.area)} · <b>${t('dist_from_you', { d: fmtKm(distOf(p)) })}</b></span></li>
      <li>${icon(p.cat === 'event' ? 'calendar' : 'clock')} <span>${esc(when)}</span></li>
      ${p.langs ? `<li>${icon('globe')} <span>${t('langs')} : ${p.langs.join(' · ')}</span></li>` : ''}
      ${p.rating ? `<li>${stars(p.rating, p.reviews)}</li>` : ''}
    </ul>
    <p class="lead">${esc(L(p.desc))}</p>
    <div class="btn-row">
      <button class="btn ${fav ? 'btn-done' : 'btn-ghost'}" data-act="toggleFav" data-id="${id}" aria-pressed="${fav}">${icon('heart')} ${fav ? t('fav_on') : t('fav_add')}</button>
      <a class="btn btn-ghost" href="#map/${id}">${icon('map')} ${t('see_map')}</a>
    </div>
    ${p.price ? bookingBox(p) : ''}
    ${STAMPABLE.includes(p.cat) ? stampBox(p) : ''}
    ${p.cat === 'event' ? `<section class="paper visit"><p class="lead">${icon('check', 22)} ${t('event_free')}</p></section>` : ''}
    <a class="btn btn-ghost btn-block spaced-sm" href="${directionsUrl(p.lat, p.lng)}" target="_blank" rel="noopener">${icon('route')} ${t('directions')}</a>
  </article>`;
}

/* ---------- Actualité (page de détail) ---------- */
function renderNews(id) {
  const n = newsById(id);
  if (!n) return notFound();
  const li = (arr) => arr.map((x) => `<li>${esc(L(x))}</li>`).join('');
  return `${topbar({ back: '#discover' })}
  <article class="place news">
    <figure class="polaroid polaroid--hero tape">
      <span class="polaroid__img">${photo(n.ph, { alt: t('news_photo_alt'), eager: true })}</span>
      ${n.tag ? `<span class="sticky hand">${esc(L(n.tag))}</span>` : ''}
      <figcaption>${photoCredit(n.ph)}</figcaption>
    </figure>
    <p class="kicker">${esc(t('news'))} · ${esc(newsWhen(n))}</p>
    <h1 class="title">${esc(L(n.title))}</h1>
    <p class="lead">${esc(L(n.lead))}</p>
    <section class="paper tape spaced">
      <h2 class="section-title section-title--sm">${icon('calendar', 22)} ${t('news_prog')}</h2>
      <ul class="news__list">${li(n.programme)}</ul>
    </section>
    <section class="paper news__traffic spaced">
      <h2 class="section-title section-title--sm">${icon('alert', 22)} ${t('news_traffic')}</h2>
      <ul class="news__list">${li(n.traffic)}</ul>
      <p class="news__tip">${esc(L(n.tip))}</p>
    </section>
    ${n.live ? `<p class="lead">${icon('info', 20)} ${esc(L(n.live))}</p>` : ''}
    <h2 class="section-title section-title--sm">${t('news_sources')}</h2>
    <ul class="news__sources">${n.sources.map((s) => `<li><a class="btn btn-ghost btn-block" href="${esc(s.url)}" target="_blank" rel="noopener">${icon('globe', 20)} ${esc(s.name)}</a></li>`).join('')}</ul>
    <p class="muted small">${t('news_note')}</p>
    <a class="btn btn-primary btn-block spaced-sm" href="#infos">${icon('alert')} ${t('news_alerts')}</a>
  </article>`;
}

// Carrousel « À la une » : le point actif suit le défilement.
export function mount() {
  const track = document.getElementById('feat-track');
  if (!track) return;
  const dots = [...document.querySelectorAll('.feat__dot')];
  let raf = 0;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const i = Math.round(track.scrollLeft / Math.max(1, track.firstElementChild?.offsetWidth || 1));
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    });
  }, { passive: true });
}

export const actions = {
  featGo(d) {
    const track = document.getElementById('feat-track');
    const card = track?.children[Number(d.i)];
    if (card) track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    return false;
  },
  rubSub(d) { sub = d.s; },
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
    toast(`${icon('stamp', 22)}<span>${t('stamp_added')}</span><a class="toast__link" href="#island/passport">${t('see_passport')}</a>`);
  },
  relocate() {
    relocateFlow();
    return false;
  },
};

// Relance la géolocalisation et explique le résultat.
export async function relocateFlow(after) {
  toast(`${icon('locate', 22)}<span>${t('loc_searching')}</span>`);
  const res = await locate();
  const msg = { ok: t('loc_ok', { area: state.loc?.area || '' }), away: t('loc_away'), denied: t('loc_denied'), unavailable: t('loc_unavailable') }[res];
  toast(`${icon(res === 'ok' ? 'check' : 'info', 22)}<span>${msg}</span>`);
  window.dispatchEvent(new CustomEvent('ansanm:rerender'));
  after?.(res);
}
