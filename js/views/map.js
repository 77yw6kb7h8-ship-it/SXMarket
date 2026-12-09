// Onglet Map : carte Leaflet teintée sépia + liste accessible (et de secours hors-ligne).
import { state } from '../store.js';
import { t, L, esc } from '../i18n.js';
import { icon } from '../icons.js';
import { PLACES, POSTS, PHARMACIES, AREAS } from '../data.js';
import { topbar, rubric, directionsUrl } from '../ui.js';

const FILTERS = [
  ['all', 'pin', 'f_all'], ['beach', 'umbrella', 'f_beach'], ['food', 'food', 'f_food'],
  ['trip', 'boat', 'f_trip'], ['help', 'users', 'f_help'], ['pharmacy', 'cross', 'f_pharmacy'],
];
const KIND_ICON = { help: 'users', pharmacy: 'cross' };

let map = null;
let layer = null;
let markers = {};
let filter = 'all';
let selected = null;

// Petit décalage stable pour que deux points du même quartier ne se superposent pas.
const jitter = (id) => {
  let h = 0;
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) | 0;
  return [((h % 7) - 3) * 0.0009, (((h >> 3) % 7) - 3) * 0.0009];
};

function items() {
  const places = PLACES.map((p) => ({ id: p.id, kind: p.cat, name: L(p.name), area: p.area, lat: p.lat, lng: p.lng, href: `#place/${p.id}` }));
  const help = [...state.posts, ...POSTS].map((h) => {
    const [la, ln] = AREAS[h.area] || AREAS.Marigot;
    const [ja, jn] = jitter(h.id);
    return { id: h.id, kind: 'help', name: L(h.title), area: h.area, lat: la + ja, lng: ln + jn, href: '#island/help' };
  });
  const ph = PHARMACIES.map((p) => ({ id: p.id, kind: 'pharmacy', name: p.name, area: p.area, lat: p.lat, lng: p.lng, href: '' }));
  return [...places, ...help, ...ph];
}

const visible = () => items().filter((i) => filter === 'all' || i.kind === filter);
const kindIcon = (k) => KIND_ICON[k] || rubric(k)?.icon || 'pin';
const kindLabel = (k) => (k === 'help' ? t('help_post') : k === 'pharmacy' ? t('pharmacy') : L(rubric(k).label));

export function render(r) {
  if (r.parts[1]) { selected = r.parts[1]; filter = 'all'; }
  return `${topbar({ title: t('tab_map_long'), note: t('map_note') })}
  <div class="chips" role="group" aria-label="${t('filters')}">${FILTERS.map(([id, ic, k]) =>
    `<button class="chip" data-act="mapFilter" data-f="${id}" aria-pressed="${filter === id}">${icon(ic, 20)} ${t(k)}</button>`).join('')}</div>
  <div class="map-wrap paper">
    <div id="leaflet-map" class="map" aria-label="${t('map_aria')}"></div>
    <div id="map-sheet" class="map-sheet" hidden></div>
  </div>
  <h2 class="section-title">${t('map_list')}</h2>
  <ul id="map-list" class="map-list"></ul>`;
}

function renderList() {
  const ul = document.getElementById('map-list');
  if (!ul) return;
  ul.innerHTML = visible().map((i) => `<li><button class="map-row ${selected === i.id ? 'is-sel' : ''}" data-act="mapSelect" data-id="${i.id}">
    <span class="pin pin--${i.kind}" aria-hidden="true">${icon(kindIcon(i.kind), 18)}</span>
    <span class="map-row__txt"><b>${esc(i.name)}</b><span class="muted">${esc(kindLabel(i.kind))} · ${esc(i.area)}</span></span>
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
}

function select(id, fly) {
  const it = items().find((x) => x.id === id);
  const sheet = document.getElementById('map-sheet');
  if (!it || !sheet) return;
  selected = id;
  sheet.hidden = false;
  sheet.innerHTML = `<p class="kicker">${esc(kindLabel(it.kind))}</p>
    <h2 class="map-sheet__title">${esc(it.name)}</h2>
    <p class="meta">${icon('pin', 18)} ${esc(it.area)}</p>
    <div class="btn-row">
      ${it.href ? `<a class="btn btn-primary" href="${it.href}">${t('see')}</a>` : ''}
      <a class="btn btn-ghost" href="${directionsUrl(it.lat, it.lng)}" target="_blank" rel="noopener">${icon('route')} ${t('directions')}</a>
    </div>
    <button class="map-sheet__close" data-act="mapClose" aria-label="${t('close')}">${icon('x', 22)}</button>`;
  document.querySelectorAll('.pin.is-sel').forEach((el) => el.classList.remove('is-sel'));
  markers[id]?.getElement()?.querySelector('.pin')?.classList.add('is-sel');
  renderList();
  if (map && fly) map.setView([it.lat, it.lng], 14);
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
  map = window.L.map(el, { scrollWheelZoom: false, zoomSnap: 0.5 }).setView([18.072, -63.058], 12);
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
    else map.fitBounds(window.L.latLngBounds(items().map((i) => [i.lat, i.lng])), { padding: [24, 24] });
  }, 120);
}

export function unmount() {
  if (map) { map.remove(); map = null; layer = null; markers = {}; }
}

export const actions = {
  mapFilter(d) {
    filter = d.f;
    document.querySelectorAll('[data-act="mapFilter"]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === filter)));
    drawMarkers();
    renderList();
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
};
