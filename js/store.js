// État de l'app, conservé uniquement sur l'appareil (localStorage).
const KEY = 'ansanm-sxm-v1';

const defaults = () => ({
  lang: 'fr', cur: 'EUR', theme: 'auto', big: false,
  profile: null,     // 'resident' | 'tourist' (choisi au premier démarrage)
  loc: null,         // { lat, lng, src: 'gps' | 'area', area }
  cart: [],          // {type:'book'|'product'|'don'|'gaspi'|'reward', id, qty, date?, slot?, opt?, guests?}
  paid: [],          // lignes payées (simulation) avec ref, date, montant
  tables: [],        // tables de restaurant réservées (simulation) : { id, date, slot, guests, zone, ref }
  favs: [],
  stamps: ['fort-louis', 'timano'],
  helping: [], helped: [], volunteer: [],
  posts: [], market: [], // publications de l'utilisateur
  donations: {}, kit: [],
  points: 320,       // points citoyens (solde de démo)
  pointsLog: [{ pts: 320, key: 'log_welcome', at: null }],
  wallet: 0,         // cagnotte en € issue de la conversion de points
  useWallet: false,
  vouchers: [],      // bons obtenus avec des points
  gaspiTaken: {},    // paniers anti-gaspi déjà réservés (par id)
});

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...defaults(), ...JSON.parse(raw) };
  } catch (e) { /* stockage indisponible : on repart des valeurs par défaut */ }
  return defaults();
}

export const state = load();

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignoré */ }
}

export function reset() {
  const d = defaults();
  for (const k of Object.keys(state)) delete state[k];
  Object.assign(state, d);
  save();
}

export function applyPrefs() {
  const root = document.documentElement;
  if (state.theme === 'auto') delete root.dataset.theme; else root.dataset.theme = state.theme;
  if (state.big) root.dataset.big = '1'; else delete root.dataset.big;
  root.lang = state.lang;
}

export const toggleIn = (arr, v) => {
  const i = arr.indexOf(v);
  if (i >= 0) arr.splice(i, 1); else arr.push(v);
  return i < 0;
};

// Points citoyens : ajoute (ou retire) des points et garde une trace.
export function addPoints(pts, key, vars = {}) {
  state.points = Math.max(0, state.points + pts);
  state.pointsLog.unshift({ pts, key, vars, at: new Date().toISOString() });
  state.pointsLog = state.pointsLog.slice(0, 30);
}

export const isResident = () => state.profile === 'resident';
