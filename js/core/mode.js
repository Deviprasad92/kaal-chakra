/* mode.js — the two reckonings of AEONARA.
   Vedic:   day starts at Suryodaya, sidereal (Lahiri) sky, Puranic cosmic time.
   Science: SI day, tropical sky, measured cosmic time.
   Both count the micro rings in Lita (24 s). This file only holds the active mode; every other module
   reads it from here and reacts to the 'aeonara:mode' event. */
export const MODES = {
  vedic: { label: 'Vedic' },
  science: { label: 'Science' },
};
const KEY = 'aeonara.mode';
let current = 'vedic';
try { const saved = localStorage.getItem(KEY); if (saved in MODES) current = saved; } catch (e) { /* storage blocked: keep the default */ }

export const getMode = () => current;
export const isVedic = () => current === 'vedic';

function apply() {
  document.body.dataset.mode = current;
  document.querySelectorAll('[data-set-mode]').forEach((b) => {
    const on = b.dataset.setMode === current;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
  document.querySelectorAll('[data-mode-tag]').forEach((e) => { e.textContent = MODES[current].label; });
}

export function setMode(m) {
  if (!(m in MODES) || m === current) return;
  current = m;
  try { localStorage.setItem(KEY, m); } catch (e) { /* ignore */ }
  apply();
  window.dispatchEvent(new CustomEvent('aeonara:mode', { detail: { mode: m } }));
}

export function initMode() {
  document.querySelectorAll('[data-set-mode]').forEach((b) => { b.onclick = () => setMode(b.dataset.setMode); });
  apply();
}
