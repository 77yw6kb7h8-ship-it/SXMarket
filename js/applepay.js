// Feuille de paiement « Apple Pay » SIMULÉE : aucun paiement réel, aucun logo reproduit.
import { t } from './i18n.js';
import { icon } from './icons.js';
import { APP } from './data.js';

const faceGlyph = () => `<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M4 18v-6a8 8 0 0 1 8-8h6M46 4h6a8 8 0 0 1 8 8v6M60 46v6a8 8 0 0 1-8 8h-6M18 60h-6a8 8 0 0 1-8-8v-6"/>
  <path d="M22 23v5M42 23v5M32 23v13h-3M23 43c5 5 13 5 18 0"/></svg>`;

const checkGlyph = () => `<svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="32" cy="32" r="28" class="ap-ring"/><path d="M19 33l9 9 17-19" class="ap-tick"/></svg>`;

export function openApplePay({ total, onSuccess }) {
  const prev = document.activeElement;
  const wrap = document.createElement('div');
  wrap.className = 'ap-backdrop';
  wrap.innerHTML = `<div class="ap-sheet" role="dialog" aria-modal="true" aria-labelledby="ap-title" aria-describedby="ap-sim">
    <div class="ap-head">
      <span id="ap-title" class="ap-logo">Apple Pay</span>
      <button class="ap-cancel" data-ap="cancel">${t('cancel')}</button>
    </div>
    <p id="ap-sim" class="ap-sim">${t('sim_badge')}</p>
    <div class="ap-group">
      <div class="ap-row">
        <span class="ap-card" aria-hidden="true"><span></span></span>
        <span class="ap-row__main"><b>Visa •••• 4242</b><span>${t('ap_card_demo')}</span></span>
        <span class="ap-chev">${icon('chevron', 20)}</span>
      </div>
      <div class="ap-row">
        <span class="ap-row__label">${t('ap_contact')}</span>
        <span class="ap-row__main"><b>${t('ap_demo_user')}</b><span>${t('ap_demo_mail')}</span></span>
      </div>
    </div>
    <div class="ap-total"><span>${t('ap_pay_to', { name: APP.full.toUpperCase() })}</span><b>${total}</b></div>
    <div class="ap-confirm" data-state="idle">
      <button class="ap-faceid" data-ap="confirm">
        <span class="ap-glyph">${faceGlyph()}</span>
        <span class="ap-status" aria-live="polite">${t('ap_confirm')}</span>
      </button>
    </div>
  </div>`;

  document.body.appendChild(wrap);
  document.body.classList.add('no-scroll');
  const conf = wrap.querySelector('.ap-confirm');
  const glyph = wrap.querySelector('.ap-glyph');
  const status = wrap.querySelector('.ap-status');
  const btn = wrap.querySelector('[data-ap="confirm"]');
  requestAnimationFrame(() => wrap.classList.add('open'));
  setTimeout(() => btn.focus(), 50);

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function close(done) {
    wrap.classList.remove('open');
    document.removeEventListener('keydown', onKey);
    setTimeout(() => {
      wrap.remove();
      document.body.classList.remove('no-scroll');
      if (done) onSuccess();
      else if (prev && prev.focus) prev.focus();
    }, reduced ? 10 : 300);
  }

  function confirm() {
    if (conf.dataset.state !== 'idle') return;
    conf.dataset.state = 'scan';
    status.textContent = t('ap_scanning');
    setTimeout(() => {
      conf.dataset.state = 'done';
      glyph.innerHTML = checkGlyph();
      status.textContent = t('ap_done');
      setTimeout(() => close(true), 1000);
    }, reduced ? 600 : 1400);
  }

  function onKey(e) {
    if (e.key === 'Escape' && conf.dataset.state === 'idle') close(false);
    if (e.key === 'Tab') {
      const f = [...wrap.querySelectorAll('button')];
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }
  document.addEventListener('keydown', onKey);

  wrap.addEventListener('click', (e) => {
    if (e.target === wrap && conf.dataset.state === 'idle') return close(false);
    const a = e.target.closest('[data-ap]');
    if (!a) return;
    if (a.dataset.ap === 'cancel' && conf.dataset.state === 'idle') close(false);
    if (a.dataset.ap === 'confirm') confirm();
  });
}
