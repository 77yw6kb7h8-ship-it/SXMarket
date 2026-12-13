// Onglet Infos : alertes, urgences, pharmacie, ferries, taux, kit cyclone, réglages.
import { state, reset, applyPrefs, toggleIn } from '../store.js';
import { t, L, esc, fmtCur, locale } from '../i18n.js';
import { icon } from '../icons.js';
import { activeAlerts, EMERGENCY, PHARMACIES, FERRIES, KIT, RATE, AREAS } from '../data.js';
import { topbar, toast, directionsUrl } from '../ui.js';
import { PHOTOS } from '../photos.js';
import { setArea, nearestArea, byDistance } from '../geo.js';
import { relocateFlow } from './discover.js';

let armed = false; // réinitialisation en deux touches (pas de boîte de dialogue native)

const convText = (v) => t('conv', { eur: fmtCur(v, 'EUR'), usd: fmtCur(Math.round(v * RATE * 100) / 100, 'USD') });

function setting(key, label, opts) {
  return `<div class="setting">
    <p class="field-label" id="set-${key}">${label}</p>
    <div class="seg" role="group" aria-labelledby="set-${key}">${opts.map(([v, l]) =>
      `<button class="seg__btn" data-act="setPref" data-k="${key}" data-v="${v}" aria-pressed="${state[key] === v}">${l}</button>`).join('')}</div>
  </div>`;
}

export function render() {
  const ph = PHARMACIES.find((p) => p.onDuty);
  const nearPh = byDistance(PHARMACIES)[0];
  const myArea = state.loc?.area || nearestArea();
  return `${topbar({ title: t('tab_infos_long'), note: t('infos_note') })}

  <h2 class="section-title">${t('alerts')}</h2>
  <ul class="alerts">${activeAlerts().map((a) => `<li class="alert alert--${a.level} paper">
    ${icon(a.level === 'orange' ? 'alert' : 'info', 28)}
    <div><b>${esc(L(a.title))}</b><p class="muted">${esc(L(a.when))}</p>${a.news ? `<a class="link-all" href="#news/${a.news}">${t('news_details')} ${icon('chevron', 18)}</a>` : ''}</div></li>`).join('')}</ul>

  <h2 class="section-title">${t('emergency')}</h2>
  <div class="grid-2">${EMERGENCY.map((e) => `<a class="btn-call" href="tel:${e.num}">
    ${icon('phone', 24)}<b class="btn-call__num">${e.num}</b><span>${L(e.label)}</span></a>`).join('')}</div>

  <section class="paper tape spaced">
    <h2 class="section-title section-title--sm">${icon('cross', 22)} ${t('pharmacy_duty')}</h2>
    <p class="lead"><b>${esc(ph.name)}</b><br><span class="muted">${esc(ph.area)} · ${esc(L(ph.hours))}</span></p>
    <a class="btn btn-ghost btn-block" href="${directionsUrl(ph.lat, ph.lng)}" target="_blank" rel="noopener">${icon('route')} ${t('directions')}</a>
    ${nearPh.id !== ph.id ? `<p class="muted small">${t('nearest_pharmacy', { name: esc(nearPh.name) })}</p>` : ''}
  </section>

  <h2 class="section-title">${t('ferries')}</h2>
  <div class="stack">${FERRIES.map((f) => `<div class="paper ferry">
    <p class="ferry__route">${icon('ship', 24)} <b>${esc(L(f.to))}</b> <span class="muted">· ${f.duration}</span></p>
    <div class="times">${f.times.map((x) => `<span class="time">${x}</span>`).join('')}</div></div>`).join('')}</div>
  <p class="muted small">${t('fictive_times')}</p>

  <section class="paper spaced">
    <h2 class="section-title section-title--sm">${t('rate')}</h2>
    <p class="rate">1 € = ${RATE.toLocaleString(locale(), { minimumFractionDigits: 2 })} $ <span class="muted small">(${t('fictive')})</span></p>
    <label class="field"><span class="field-label">${t('convert_label')}</span>
      <input type="number" inputmode="decimal" min="0" data-conv value="50"></label>
    <p class="conv-out" id="conv-out" aria-live="polite">${convText(50)}</p>
  </section>

  <h2 class="section-title">${t('kit')}</h2>
  <p class="muted">${t('kit_note')}</p>
  <ul class="checklist">${KIT.map((k, i) => {
    const on = state.kit.includes(i);
    return `<li><button class="check ${on ? 'is-on' : ''}" role="checkbox" aria-checked="${on}" data-act="toggleKit" data-i="${i}">
      <span class="check__box">${on ? icon('check', 22) : ''}</span><span>${L(k)}</span></button></li>`;
  }).join('')}</ul>

  <section class="paper settings spaced" id="settings">
    <h2 class="section-title section-title--sm">${t('settings')}</h2>
    ${setting('profile', t('my_profile'), [['resident', t('profile_res')], ['tourist', t('profile_tour')]])}
    <div class="setting">
      <p class="field-label">${t('my_position')}</p>
      <p class="muted">${state.loc?.src === 'gps' ? t('pos_gps', { area: esc(myArea) }) : t('pos_area', { area: esc(myArea) })}</p>
      <button class="btn btn-ghost btn-block" data-act="infoLocate">${icon('locate')} ${t('locate_me')}</button>
      <label class="field"><span class="field-label">${t('onb_pick_area')}</span>
        <select data-set-area>${Object.keys(AREAS).map((a) => `<option ${a === myArea ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select></label>
    </div>
    ${setting('lang', t('language'), [['fr', 'Français'], ['en', 'English']])}
    ${setting('cur', t('currency'), [['EUR', '€ Euro'], ['USD', '$ Dollar']])}
    ${setting('theme', t('theme'), [['auto', t('auto')], ['light', t('light')], ['dark', t('dark')]])}
    <button class="switch-row" role="switch" aria-checked="${state.big}" data-act="toggleBig">
      <span>${t('big_text')}</span><span class="switch" aria-hidden="true"><span></span></span></button>
  </section>

  <section class="paper spaced">
    <h2 class="section-title section-title--sm">${t('about')}</h2>
    <p>${t('about_text')}</p>
    <details class="credits"><summary>${t('photo_credits')}</summary>
      <ul>${Object.values(PHOTOS).map((c) => `<li><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.title)}</a> · ${esc(c.author)} · ${esc(c.lic)}</li>`).join('')}</ul>
    </details>
    <button class="btn ${armed ? 'btn-danger' : 'btn-ghost'} btn-block" data-act="resetDemo">${icon(armed ? 'alert' : 'refresh')} ${armed ? t('reset_confirm') : t('reset')}</button>
  </section>`;
}

export function convert(el) {
  const out = document.getElementById('conv-out');
  if (out) out.textContent = convText(Math.max(0, Number(el.value) || 0));
}

export function setAreaFrom(el) { setArea(el.value); }

export const actions = {
  infoLocate() { relocateFlow(); return false; },
  setPref(d) { state[d.k] = d.v; applyPrefs(); },
  toggleBig() { state.big = !state.big; applyPrefs(); },
  toggleKit(d) { toggleIn(state.kit, Number(d.i)); },
  resetDemo() {
    if (!armed) { armed = true; return; }
    armed = false;
    reset();
    applyPrefs();
    toast(`${icon('refresh', 22)}<span>${t('reset_done')}</span>`);
  },
};
