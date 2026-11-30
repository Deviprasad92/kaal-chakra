/* micro-time.js — Lita → Prahara, anchored to local Suryodaya (sunrise-to-sunrise). All unit sizes come from core/units.js. */
import { LITA_S, DANDA_S, GHADI_S, PRAHARA_S, DAY_S, BREATH_PHASE_S } from '../core/units.js';
export const DAY_PRAHARAS = ['Pratah', 'Madhyahna', 'Aparahna', 'Sayahna'];
export const NIGHT_PRAHARAS = ['Pradosha', 'Nishitha', 'Triyama', 'Usha'];
export const BREATH = ['Puraka', 'Kumbhaka', 'Rechaka']; // inhale · retain · exhale, equal thirds of a Lita

/** 1 Lita = 24 s · 1 Danda = 60 Litas = 24 min · 1 Ghadi = 2 Dandas = 48 min · 1 Prahara (nominal) = 1/8 day = 3 h. */
export function microTime(ms, ev, anchorMs = ev.sunrise) { // anchorMs: Suryodaya (Vedic) or local midnight (Science)
  const s = Math.min(Math.max(0, (ms - anchorMs) / 1000), DAY_S - 0.001);
  const breathT = s % LITA_S;
  const isDay = ms < ev.sunset;
  const [a, b] = isDay ? [ev.sunrise, ev.sunset] : [ev.sunset, ev.nextSunrise];
  const idx = Math.min(3, Math.max(0, Math.floor((ms - a) / ((b - a) / 4))));
  return {
    sinceSunrise: s,
    lita: Math.floor((s % DANDA_S) / LITA_S) + 1,  // 1..60 within the Danda
    litaOfDay: Math.floor(s / LITA_S) + 1,         // 1..3600 within the Ratradibasa
    danda: Math.floor(s / DANDA_S) + 1,             // 1..60
    ghadi: Math.floor(s / GHADI_S) + 1,             // 1..30
    breathT, breathFrac: breathT / LITA_S,
    breath: BREATH[Math.floor(breathT / BREATH_PHASE_S)],
    breathLevel: breathT < BREATH_PHASE_S ? breathT / BREATH_PHASE_S : breathT < 2 * BREATH_PHASE_S ? 1 : 1 - (breathT - 2 * BREATH_PHASE_S) / BREATH_PHASE_S, // 0→1 inhale, hold, 1→0 exhale
    dayFrac: s / DAY_S,
    isDay,
    prahara: { name: (isDay ? DAY_PRAHARAS : NIGHT_PRAHARAS)[idx], n: (isDay ? 0 : 4) + idx + 1 }, // actual, from real sunrise/sunset
    praharaNominal: Math.floor(s / PRAHARA_S) + 1, // fixed 8 × 3 h grid (1..8)
  };
}
