// Position de l'utilisateur et distances (tout reste sur l'appareil).
import { state, save } from './store.js';
import { AREAS } from './data.js';

export const DEFAULT_AREA = 'Marigot';

// Emprise approximative de l'île (côtés français et hollandais).
const BOUNDS = { s: 17.99, n: 18.13, w: -63.17, e: -62.98 };
export const onIsland = (lat, lng) => lat > BOUNDS.s && lat < BOUNDS.n && lng > BOUNDS.w && lng < BOUNDS.e;

// Position courante : GPS si disponible, sinon quartier choisi, sinon Marigot.
export function here() {
  const l = state.loc;
  if (l && Number.isFinite(l.lat) && Number.isFinite(l.lng)) return [l.lat, l.lng];
  return AREAS[DEFAULT_AREA];
}

export function distKm([la1, lo1], [la2, lo2]) {
  const r = (d) => (d * Math.PI) / 180;
  const a = Math.sin(r(la2 - la1) / 2) ** 2 + Math.cos(r(la1)) * Math.cos(r(la2)) * Math.sin(r(lo2 - lo1) / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(a));
}

export const kmFrom = (lat, lng) => distKm(here(), [lat, lng]);

// Quartier le plus proche d'un point (pour afficher « près de Grand Case »).
export function nearestArea([lat, lng] = here()) {
  let best = DEFAULT_AREA;
  let d = Infinity;
  for (const [name, c] of Object.entries(AREAS)) {
    const k = distKm([lat, lng], c);
    if (k < d) { d = k; best = name; }
  }
  return best;
}

// Coordonnées d'un élément : les siennes, sinon celles de son quartier (avec un léger décalage stable).
export function coords(o) {
  if (Number.isFinite(o.lat)) return [o.lat, o.lng];
  const [la, ln] = AREAS[o.area] || AREAS[DEFAULT_AREA];
  let h = 0;
  for (const c of String(o.id)) h = (h * 31 + c.charCodeAt(0)) | 0;
  return [la + ((h % 7) - 3) * 0.0009, ln + (((h >> 3) % 7) - 3) * 0.0009];
}

export const distOf = (o) => distKm(here(), coords(o));
export const byDistance = (list) => [...list].sort((a, b) => distOf(a) - distOf(b));

export function setArea(area) {
  const c = AREAS[area];
  if (!c) return;
  state.loc = { lat: c[0], lng: c[1], src: 'area', area };
  save();
}

// Demande la position GPS. Résout avec 'ok', 'away' (hors de l'île), 'denied' ou 'unavailable'.
export function locate() {
  return new Promise((resolve) => {
    if (!('geolocation' in navigator) || !window.isSecureContext) { resolve('unavailable'); return; }
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude: lat, longitude: lng } = pos.coords;
      if (!onIsland(lat, lng)) {
        // Hors de l'île : on garde un point de départ sur l'île pour la démo.
        if (!state.loc) setArea(DEFAULT_AREA);
        resolve('away');
        return;
      }
      state.loc = { lat, lng, src: 'gps', area: nearestArea([lat, lng]) };
      save();
      resolve('ok');
    }, (err) => resolve(err.code === 1 ? 'denied' : 'unavailable'), { enableHighAccuracy: true, timeout: 10000, maximumAge: 120000 });
  });
}
