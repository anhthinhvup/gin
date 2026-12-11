/* ============================================================================
 * GIN Editorial Page Interactions:
 * - Complete EN / VI Segmented Language Switcher (persisted + synced controls)
 * - Progressive Scroll Word-Contrast Reveal
 * - Warm Paper <-> Quiet Graphite Page Theme Switch
 * - Workflow Carousel Navigation & Live Studio Deep-Jump
 * ============================================================================ */

import { I18N, getSavedLang, saveLang } from './i18n.js';

let currentLang = getSavedLang();
const manifestoEl = document.getElementById('manifesto-text');
const pageThemeBtn = document.getElementById('page-theme-btn');
const demoThemeBtn = document.getElementById('demo-theme-btn');
const demoLayoutBtn = document.getElementById('demo-layout-btn');
const studioFrame = document.getElementById('studio-frame');

function t(key) {
  return I18N[currentLang]?.[key] || I18N.en[key] || '';
}

function hydrateRevealWords(el) {
  if (!el) return;
  const text = el.textContent.trim();
  el.innerHTML =
    text.split(/\s+/).map((w) => `<span class="reveal-word">${w}</span>`).join(' ') +
    '<span class="manifesto-cursor" aria-hidden="true"></span>';
}

function updateRevealProgress() {
  if (!manifestoEl) return;
  const words = manifestoEl.querySelectorAll('.reveal-word');
  if (!words.length) return;
  const rect = manifestoEl.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  const raw = (vh * 0.92 - rect.top) / (vh * 0.62 + rect.height * 0.35);
  const progress = Math.max(0.28, Math.min(1, raw));
  const litCount = Math.round(progress * words.length);
  words.forEach((w, idx) => w.classList.toggle('is-lit', idx < litCount));
}

function syncDynamicControlLabels() {
  if (pageThemeBtn) {
    const isPaper = document.documentElement.getAttribute('data-page-theme') !== 'graphite';
    pageThemeBtn.textContent = isPaper ? t('themeToGraphite') : t('themeToPaper');
  }
  if (demoThemeBtn && studioFrame) {
    const isDark = studioFrame.getAttribute('data-mode') !== 'light';
    demoThemeBtn.textContent = isDark ? t('studioToLight') : t('studioToDark');
  }
  if (demoLayoutBtn && studioFrame) {
    const isFull = studioFrame.getAttribute('data-layout') !== 'sidecar';
    demoLayoutBtn.textContent = isFull ? t('layoutToSidecar') : t('layoutToFull');
  }
}

function applyLanguage(lang) {
  currentLang = lang === 'vi' ? 'vi' : 'en';
  saveLang(currentLang);
  document.documentElement.lang = currentLang;
  document.title = t('pageTitle');

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    const val = key ? t(key) : '';
    if (val) node.textContent = val;
  });

  if (manifestoEl) {
    manifestoEl.textContent = t('manifesto');
    hydrateRevealWords(manifestoEl);
    updateRevealProgress();
  }

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    const active = btn.getAttribute('data-set-lang') === currentLang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  });

  syncDynamicControlLabels();
  window.dispatchEvent(new CustomEvent('gin:lang-changed', { detail: { lang: currentLang } }));
}

// 1. Segmented EN | VI Language Switcher
document.querySelectorAll('[data-set-lang]').forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-set-lang')));
});

// 2. Dismissible Announcement Strip
const annBar = document.getElementById('announce-bar');
document.getElementById('announce-close')?.addEventListener('click', () => {
  annBar?.classList.add('is-hidden');
});

// 3. Page Theme Toggle (Editorial Warm Paper <-> Quiet Luxury Graphite)
pageThemeBtn?.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-page-theme') === 'paper' ? 'graphite' : 'paper';
  document.documentElement.setAttribute('data-page-theme', next);
  syncDynamicControlLabels();
  window.dispatchEvent(new CustomEvent('gin:page-theme-changed', { detail: { theme: next } }));
});

// Keep Studio control labels localized when demo-app.js toggles mode/layout
window.addEventListener('gin:studio-ctrl-changed', syncDynamicControlLabels);

// 4. Horizontal Workflow Carousel Controls
const wfTrack = document.getElementById('wf-track');
document.getElementById('wf-prev')?.addEventListener('click', () => {
  wfTrack?.scrollBy({ left: -380, behavior: 'smooth' });
});
document.getElementById('wf-next')?.addEventListener('click', () => {
  wfTrack?.scrollBy({ left: 380, behavior: 'smooth' });
});

// 5. Workflow Cards -> Deep Jump into Live Interactive Studio
const JUMP_TOAST_VI = {
  crew: 'Đã chuyển bản Demo sang tab Crew',
  stream: 'Đã mở dòng thời gian Stream trong Demo',
  relay: 'Đã mở đồ thị Relay trong Demo',
};
document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = btn.getAttribute('data-jump-tab') || 'crew';
    const relayMode = btn.getAttribute('data-jump-relay') || undefined;
    const toast =
      currentLang === 'vi'
        ? JUMP_TOAST_VI[tab] || `Đã chuyển Demo sang ${tab}`
        : btn.getAttribute('data-jump-toast') || `Switched live demo to ${tab}`;
    window.dispatchEvent(new CustomEvent('gin:demo-jump', { detail: { tab, relayMode, toast } }));
    document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});

window.addEventListener('scroll', updateRevealProgress, { passive: true });
window.addEventListener('resize', updateRevealProgress, { passive: true });

applyLanguage(currentLang);
