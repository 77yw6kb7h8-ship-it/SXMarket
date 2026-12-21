// Onglet Map : carte Leaflet teintée sépia, centrée sur l'utilisateur, + liste triée par distance.
import { state, isResident } from '../store.js';
import { t, L, esc, fmtKm } from '../i18n.js';
import { icon } from '../icons.js';
import { PLACES, POSTS, PHARMACIES, GASPI } from '../data.js';
import { topbar, rubric, directionsUrl } from '../ui.js';
import { here, coords, distKm } from '../geo.js';
import { relocateFlow } from './discover.js';

const MIN_AROUND = 3;   // au moins 3 points d'intérêt visibles à l'ouverture
const MAX_ZOOM = 15;

const FILTERS_TOURIST = [
  ['all', 'pin', 'f_all'], ['beach', 'umbrella', 'f_beach'], ['sight', 'fort', 'f_sight'], ['food', 'food', 'f_food'],
  ['hotel', 'bed', 'f_hotel'], ['water', 'wave', 'f_water'], ['trip', 'boat', 'f_trip'], ['shop', 'bag', 'f_shop'], ['pharmacy', 'cross', 'f_pharmacy'],
];
const FILTERS_RESIDENT = [
  ['all', 'pin', 'f_all'], ['help', 'users', 'f_help'], ['gaspi', 'leaf', 'f_gaspi'], ['food', 'food', 'f_food'],
  ['beach', 'umbrella', 'f_beach'], ['water', 'wave', 'f_water'], ['craft', 'wrench', 'f_craft'], ['pharmacy', 'cross', 'f_pharmacy'],
];
const KIND_ICON = { help: 'users', pharmacy: 'cross', gaspi: 'leaf' };

let map = null;
let layer = null;
let me = null;
let markers = {};
let filter = 'all';
let selected = null;

const filters = () => (isResident() ? FILTERS_RESIDENT : FILTERS_TOURIST);

function items() {
  const res = isResident();
  const places = PLACES.map((p) => ({ id: p.id, kind: p.cat, name: L(p.name), area: p.area, lat: p.lat, lng: p.lng, href: `#place/${p.id}` }));
  const help = res ? [...state.posts, ...POSTS].map((h) => {
    const [lat, lng] = coords(h);
    return { id: h.id, kind: 'help', name: L(h.title), area: h.area, lat, lng, href: '#island/help' };
  }) : [];
  const gaspi = res ? GASPI.map((g) => ({ id: g.id, kind: 'gaspi', name: `${L(g.title)} · ${g.shop}`, area: g.area, lat: g.lat, lng: g.lng, href: '#island/gaspi' })) : [];
  const ph = PHARMACIES.map((p) => ({ id: p.id, kind: 'pharmacy', name: p.name, area: p.area, lat: p.lat, lng: p.lng, href: '' }));
  const all = [...places, ...help, ...gaspi, ...ph];
  const h = here();
  for (const i of all) i.d = distKm(h, [i.lat, i.lng]);
  return all.sort((a, b) => a.d - b.d);
}

const visible = () => items().filter((i) => filter === 'all' || i.kind === filter);
const kindIcon = (k) => KIND_ICON[k] || rubric(k)?.icon || 'pin';
const kindLabel = (k) => ({ help: t('help_post'), pharmacy: t('pharmacy'), gaspi: t('kind_gaspi') }[k] || L(rubric(k).label));

export function render(r) {
  if (r.parts[1]) { selected = r.parts[1]; filter = 'all'; }
  if (!filters().some(([id]) => id === filter)) filter = 'all';
  return `${topbar({ title: t('tab_map_long'), note: t('map_note_near', { area: esc(state.loc?.area || 'Marigot') }) })}
  <div class="chips" role="group" aria-label="${t('filters')}">${filters().map(([id, ic, k]) =>
    `<button class="chip" data-act="mapFilter" data-f="${id}" aria-pressed="${filter === id}">${icon(ic, 20)} ${t(k)}</button>`).join('')}</div>
  <div class="map-wrap paper">
    <div id="leaflet-map" class="map" aria-label="${t('map_aria')}"></div>
    <button class="map-locate" data-act="mapLocate">${icon('locate', 22)}<span>${t('locate_me')}</span></button>
    <div id="map-sheet" class="map-sheet" hidden></div>
  </div>
  <h2 class="section-title">${t('map_list')}</h2>
  <ul id="map-list" class="map-list"></ul>`;
}

function renderList() {
  const ul = document.getElementById('map-list');
  if (!ul) return;
  ul.innerHTML = visible().slice(0, 30).map((i) => `<li><button class="map-row ${selected === i.id ? 'is-sel' : ''}" data-act="mapSelect" data-id="${i.id}">
    <span class="pin pin--${i.kind}" aria-hidden="true">${icon(kindIcon(i.kind), 18)}</span>
    <span class="map-row__txt"><b>${esc(i.name)}</b><span class="muted">${esc(kindLabel(i.kind))} · ${esc(i.area)}</span></span>
    <span class="map-row__d">${fmtKm(i.d)}</span>
  </button></li>`).join('');
}

function drawMarkers() {
  if (!map) return;
  layer.clearLayers();
  markers = {};
  for (const i of visible()) {
    const m = window.L.marker([i.lat, i.lng], {
      title: i.name, alt: i.name, keyboard: true,
      icon: window.L.divIcon({
        className: 'pin-wrap', iconSize: [40, 40], iconAnchor: [20, 20],
        html: `<span class="pin pin--${i.kind} ${selected === i.id ? 'is-sel' : ''}">${icon(kindIcon(i.kind), 20)}</span>`,
      }),
    });
    m.on('click', () => select(i.id, false));
    m.addTo(layer);
    markers[i.id] = m;
  }
  drawMe();
}

function drawMe() {
  if (!map) return;
  if (me) me.remove();
  me = window.L.marker(here(), {
    interactive: false, keyboard: false, zIndexOffset: 1000,
    icon: window.L.divIcon({ className: 'me-wrap', iconSize: [26, 26], iconAnchor: [13, 13], html: '<span class="me-dot"></span>' }),
  }).addTo(map);
}

// Cadre la carte sur l'utilisateur et ses 3 voisins les plus proches (on dézoome s'il le faut).
function frameAround() {
  if (!map) return;
  const near = visible().slice(0, MIN_AROUND);
  const pts = [here(), ...near.map((i) => [i.lat, i.lng])];
  map.fitBounds(window.L.latLngBounds(pts), { padding: [48, 48], maxZoom: MAX_ZOOM });
}

function select(id, fly) {
  const it = items().find((x) => x.id === id);
  const sheet = document.getElementById('map-sheet');
  if (!it || !sheet) return;
  selected = id;
  sheet.hidden = false;
  sheet.innerHTML = `<p class="kicker">${esc(kindLabel(it.kind))}</p>
    <h2 class="map-sheet__title">${esc(it.name)}</h2>
    <p class="meta">${icon('pin', 18)} ${esc(it.area)} · <b>${fmtKm(it.d)}</b></p>
    <div class="btn-row">
      ${it.href ? `<a class="btn btn-primary" href="${it.href}">${t('see')}</a>` : ''}
      <a class="btn btn-ghost" href="${directionsUrl(it.lat, it.lng)}" target="_blank" rel="noopener">${icon('route')} ${t('directions')}</a>
    </div>
    <button class="map-sheet__close" data-act="mapClose" aria-label="${t('close')}">${icon('x', 22)}</button>`;
  document.querySelectorAll('.pin.is-sel').forEach((el) => el.classList.remove('is-sel'));
  markers[id]?.getElement()?.querySelector('.pin')?.classList.add('is-sel');
  renderList();
  if (map && fly) map.setView([it.lat, it.lng], 14.5);
}

export function mount() {
  const el = document.getElementById('leaflet-map');
  renderList();
  if (!el) return;
  if (!window.L) {
    el.classList.add('is-offline');
    el.innerHTML = `<p class="map-offline">${icon('map', 28)} ${t('map_offline')}</p>`;
    return;
  }
  map = window.L.map(el, { scrollWheelZoom: false, zoomSnap: 0.5 }).setView(here(), 14);
  let errors = 0;
  window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18, attribution: '© OpenStreetMap',
  }).on('tileerror', () => {
    if (++errors === 4) el.insertAdjacentHTML('beforeend', `<p class="map-offline map-offline--over">${icon('map', 28)} ${t('map_offline')}</p>`);
  }).addTo(map);
  layer = window.L.layerGroup().addTo(map);
  drawMarkers();
  setTimeout(() => {
    if (!map) return;
    map.invalidateSize();
    if (selected) select(selected, true);
    else frameAround();
  }, 120);
}

export function unmount() {
  if (map) { map.remove(); map = null; layer = null; me = null; markers = {}; }
}

export const actions = {
  mapFilter(d) {
    filter = d.f;
    document.querySelectorAll('[data-act="mapFilter"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === filter)));
    drawMarkers();
    renderList();
    if (!selected) frameAround();
    return false;
  },
  mapSelect(d) {
    select(d.id, true);
    document.querySelector('.map-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return false;
  },
  mapClose() {
    selected = null;
    const s = document.getElementById('map-sheet');
    if (s) s.hidden = true;
    document.querySelectorAll('.pin.is-sel').forEach((el) => el.classList.remove('is-sel'));
    renderList();
    return false;
  },
  mapLocate() {
    selected = null;
    relocateFlow();
    return false;
  },
};
