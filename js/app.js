// Point d'entrée : routeur par onglet (hash), barre d'onglets, actions déléguées.
import { state, save, applyPrefs } from './store.js';
import { t } from './i18n.js';
import { icon } from './icons.js';
import { APP } from './data.js';
import * as Discover from './views/discover.js';
import * as Booking from './views/booking.js';
import * as MapView from './views/map.js';
import * as Island from './views/myisland.js';
import * as Cart from './views/cart.js';
import * as Infos from './views/infos.js';
import * as Onboard from './views/onboard.js';

const VIEWS = { discover: Discover, place: Discover, news: Discover, map: MapView, island: Island, cart: Cart, infos: Infos };
const ACTIONS = { ...Discover.actions, ...Booking.actions, ...MapView.actions, ...Island.actions, ...Cart.actions, ...Infos.actions, ...Onboard.actions };

const TABS = [
  { id: 'discover', icon: 'compass', key: 'tab_discover' },
  { id: 'map', icon: 'map', key: 'tab_map' },
  { id: 'island', icon: 'palm', key: 'tab_island' },
  { id: 'cart', icon: 'basket', key: 'tab_cart' },
  { id: 'infos', icon: 'info', key: 'tab_infos' },
];

function route() {
  const h = location.hash.replace(/^#\/?/, '') || 'discover';
  const parts = h.split('/').map((p) => decodeURIComponent(p));
  return { name: VIEWS[parts[0]] ? parts[0] : 'discover', parts };
}

// Les fiches et les actualités appartiennent à l'onglet Discover.
const tabOf = (r) => (r.name === 'place' || r.name === 'news' ? 'discover' : r.name);

function renderTabs(r) {
  const current = tabOf(r);
  const n = Cart.cartCount();
  const nav = document.getElementById('tabbar');
  nav.setAttribute('aria-label', t('main_nav'));
  nav.innerHTML = TABS.map((tb) => {
    const on = current === tb.id;
    return `<a href="#${tb.id}" class="tab ${on ? 'is-active' : ''}" ${on ? 'aria-current="page"' : ''}>
      <span class="tab__icon">${icon(tb.icon, 26)}${tb.id === 'cart' && n ? `<span class="badge">${n}<span class="sr-only"> ${t('items')}</span></span>` : ''}</span>
      <span class="tab__label">${t(tb.key)}</span></a>`;
  }).join('');
}

function render({ keepScroll = false } = {}) {
  const r = route();
  const main = document.getElementById('main');
  const y = window.scrollY;
  MapView.unmount();
  // Premier démarrage : choix du profil et de la position, sans barre d'onglets.
  const nav = document.getElementById('tabbar');
  if (!state.profile) {
    main.innerHTML = Onboard.render();
    nav.hidden = true;
    document.title = APP.full;
    window.scrollTo(0, keepScroll ? y : 0);
    return;
  }
  nav.hidden = false;
  const View = VIEWS[r.name];
  main.innerHTML = View.render(r);
  View.mount?.(r);
  renderTabs(r);
  document.title = `${APP.full} · ${t(TABS.find((x) => x.id === tabOf(r)).key)}`;
  window.scrollTo(0, keepScroll ? y : 0);
}

// Clics : tout élément [data-act] déclenche l'action du même nom, puis on redessine.
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const fn = ACTIONS[el.dataset.act];
  if (!fn) return;
  e.preventDefault();
  const res = fn(el.dataset, el, e);
  save();
  if (res !== false) render({ keepScroll: true });
});

// Saisie : recherche, formulaire, convertisseur (sans redessiner l'écran).
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.matches('[data-search]')) Discover.search(el.value);
  else if (el.matches('[data-bind]')) Island.bind(el);
  else if (el.matches('[data-conv]')) Infos.convert(el);
});
document.addEventListener('change', (e) => {
  if (e.target.matches('select[data-bind]')) Island.bind(e.target);
  else if (e.target.matches('[data-book-date]')) { if (Booking.setDate(e.target.value)) render({ keepScroll: true }); }
  else if (e.target.matches('[data-onb-area]')) Onboard.pickArea(e.target);
  else if (e.target.matches('[data-set-area]')) { Infos.setAreaFrom(e.target); save(); render({ keepScroll: true }); }
});

// Rafraîchit l'écran après une action asynchrone (géolocalisation…).
window.addEventListener('ansanm:rerender', () => { save(); render({ keepScroll: true }); });

window.addEventListener('hashchange', () => {
  const r = route();
  VIEWS[r.name].enter?.(r);
  render();
  document.getElementById('main').focus({ preventScroll: true });
});

applyPrefs();
const r0 = route();
VIEWS[r0.name].enter?.(r0);
render();

// Hors-ligne : service worker (uniquement en https ou en local).
if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
  navigator.serviceWorker.register('sw.js').catch(() => { /* ignoré (aperçu, iframe…) */ });
}
