// Petits composants partagés entre les écrans.
import { state } from './store.js';
import { t, L, esc, money, fmtNum } from './i18n.js';
import { icon } from './icons.js';
import { art } from './art.js';
import { RUBRICS, UNITS } from './data.js';

export function topbar({ title = '', back = '', note = '' } = {}) {
  return `<header class="topbar">
    ${back ? `<a class="btn-back" href="${back}">${icon('back', 22)}<span>${t('back')}</span></a>` : ''}
    ${title ? `<h1 class="title">${title}</h1>` : ''}
    ${note ? `<p class="hand hand--note">${note}</p>` : ''}
  </header>`;
}

export function toast(html) {
  const wrap = document.getElementById('toasts');
  if (!wrap) return;
  wrap.querySelectorAll('.toast').forEach((old) => old.remove()); // une seule notification à la fois
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = html;
  wrap.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 300);
  }, 3400);
}

// Icône + texte qui ne se séparent jamais au retour à la ligne.
export const mi = (name, text) => `<span class="mi">${icon(name, 18)}${text}</span>`;

export const rubric = (cat) => RUBRICS.find((r) => r.id === cat);

export function stars(r, n) {
  const v = state.lang === 'fr' ? r.toFixed(1).replace('.', ',') : r.toFixed(1);
  return `<span class="rating">${icon('star', 18)} <b>${v}</b> <span class="muted">(${fmtNum(n)} ${t('reviews')})</span></span>`;
}

export function priceLine(p) {
  if (p.price) {
    return `${p.fromPrice ? `${t('from')} ` : ''}${money(p.price)} <span class="unit">${L(UNITS[p.unit].per)}</span>`;
  }
  if (p.priceRange) return `${money(p.priceRange[0])} – ${money(p.priceRange[1])}`;
  if (p.free) return t('free');
  return '';
}

// Nombre de jours avant un événement ('tue' = mardi prochain)
export function eventDays(p) {
  if (p.inDays === 'tue') return (2 - new Date().getDay() + 7) % 7;
  return p.inDays ?? 0;
}

export const directionsUrl = (lat, lng) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

export function placeCard(p) {
  return `<a class="place-card paper" href="#place/${p.id}">
    <span class="place-card__img">${art(p.art)}</span>
    <span class="place-card__body">
      <span class="place-card__name">${esc(L(p.name))}</span>
      <span class="meta">${mi('pin', esc(p.area))}</span>
      ${p.rating ? `<span class="meta">${stars(p.rating, p.reviews)}</span>` : ''}
      <span class="price">${priceLine(p)}</span>
    </span>
    <span class="place-card__go">${icon('chevron', 24)}</span>
  </a>`;
}

export function stepper(act, value, label, extra = '') {
  return `<div class="stepper" role="group" aria-label="${esc(label)}">
    <button class="stepper__btn" data-act="${act}" data-d="-1" ${extra} aria-label="${t('less')}" ${value <= 1 ? 'disabled' : ''}>${icon('minus', 26)}</button>
    <output class="stepper__val" aria-live="polite">${value}</output>
    <button class="stepper__btn" data-act="${act}" data-d="1" ${extra} aria-label="${t('more')}" ${value >= 20 ? 'disabled' : ''}>${icon('plus', 26)}</button>
  </div>`;
}

export const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
