// Premier démarrage : résident ou touriste, puis position.
import { state, save, applyPrefs } from '../store.js';
import { t, esc } from '../i18n.js';
import { icon } from '../icons.js';
import { APP, AREAS } from '../data.js';
import { photo, toast } from '../ui.js';
import { locate, setArea, DEFAULT_AREA } from '../geo.js';

let step = 1;
let area = DEFAULT_AREA;
let busy = false;

export function render() {
  const lang = `<div class="onb__lang seg" role="group" aria-label="${t('language')}">
    <button class="seg__btn" data-act="onbLang" data-v="fr" aria-pressed="${state.lang === 'fr'}">Français</button>
    <button class="seg__btn" data-act="onbLang" data-v="en" aria-pressed="${state.lang === 'en'}">English</button></div>`;
  if (step === 1) {
    return `<section class="onb">
      <div class="onb__hero">${photo('orient', { fallback: 'beach', eager: true })}<span class="onb__brand">${APP.name}</span></div>
      ${lang}
      <h1 class="title title--xl">${t('onb_hello')}</h1>
      <p class="lead">${t('onb_q')}</p>
      <div class="onb__choices">
        <button class="onb-choice" data-act="onbProfile" data-v="resident">
          <span class="onb-choice__ico">${icon('home', 34)}</span>
          <span><b>${t('onb_res')}</b><span class="muted">${t('onb_res_hint')}</span></span>${icon('chevron', 24)}</button>
        <button class="onb-choice onb-choice--tour" data-act="onbProfile" data-v="tourist">
          <span class="onb-choice__ico">${icon('suitcase', 34)}</span>
          <span><b>${t('onb_tour')}</b><span class="muted">${t('onb_tour_hint')}</span></span>${icon('chevron', 24)}</button>
      </div>
      <p class="muted small">${t('onb_change_later')}</p>
    </section>`;
  }
  return `<section class="onb">
    <button class="btn-back" data-act="onbBack">${icon('back', 22)}<span>${t('back')}</span></button>
    <h1 class="title">${t('onb_where')}</h1>
    <p class="lead">${t('onb_where_text')}</p>
    <button class="btn btn-primary btn-block" data-act="onbLocate" ${busy ? 'disabled' : ''}>${icon('locate')} ${busy ? t('loc_searching') : t('onb_use_gps')}</button>
    <p class="onb__or"><span>${t('or')}</span></p>
    <label class="field"><span class="field-label">${t('onb_pick_area')}</span>
      <select data-onb-area>${Object.keys(AREAS).map((a) => `<option ${a === area ? 'selected' : ''}>${esc(a)}</option>`).join('')}</select></label>
    <button class="btn btn-ghost btn-block" data-act="onbArea">${icon('pin')} ${t('onb_use_area')}</button>
    <p class="muted small spaced">${t('onb_privacy')}</p>
  </section>`;
}

export function pickArea(el) { area = el.value; }

function finish() {
  step = 1;
  save();
  location.hash = state.profile === 'resident' ? '#discover' : '#discover';
  window.dispatchEvent(new CustomEvent('ansanm:rerender'));
}

export const actions = {
  onbLang(d) { state.lang = d.v; applyPrefs(); },
  onbProfile(d) { state.profile_pending = d.v; step = 2; },
  onbBack() { step = 1; },
  onbArea() {
    setArea(area);
    state.profile = state.profile_pending || 'tourist';
    delete state.profile_pending;
    finish();
    return false;
  },
  onbLocate() {
    busy = true;
    locate().then((res) => {
      busy = false;
      if (res === 'ok' || res === 'away') {
        if (res === 'away') toast(`${icon('info', 22)}<span>${t('loc_away')}</span>`);
        state.profile = state.profile_pending || 'tourist';
        delete state.profile_pending;
        finish();
      } else {
        toast(`${icon('info', 22)}<span>${t(res === 'denied' ? 'loc_denied' : 'loc_unavailable')}</span>`);
        window.dispatchEvent(new CustomEvent('ansanm:rerender'));
      }
    });
  },
};
