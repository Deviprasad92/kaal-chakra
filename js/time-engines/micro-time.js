/* micro-time.js — Lita → Prahara, anchored to local Suryodaya (sunrise-to-sunrise). */
export const DAY_PRAHARAS = ['Pratah', 'Madhyahna', 'Aparahna', 'Sayahna'];
export const NIGHT_PRAHARAS = ['Pradosha', 'Nishitha', 'Triyama', 'Usha'];
export const BREATH = ['Puraka', 'Kumbhaka', 'Rechaka']; // inhale · retain · exhale, 8s each

/** 1 Lita = 24s · 1 Danda = 60 Litas = 24min · 1 Ghadi = 2 Dandas = 48min · 1 Prahara (nominal) = 4 Ghadis = 192min. */
export function microTime(ms, ev) {
  const s = Math.min(Math.max(0, (ms - ev.sunrise) / 1000), 86399.999);
  const breathT = s % 24;
  const isDay = ms < ev.sunset;
  const [a, b] = isDay ? [ev.sunrise, ev.sunset] : [ev.sunset, ev.nextSunrise];
  const idx = Math.min(3, Math.max(0, Math.floor((ms - a) / ((b - a) / 4))));
  return {
    sinceSunrise: s,
    lita: Math.floor((s % 1440) / 24) + 1,        // 1..60 within the Danda
    litaOfDay: Math.floor(s / 24) + 1,            // 1..3600 within the Ratradibasa
    danda: Math.floor(s / 1440) + 1,              // 1..60
    ghadi: Math.floor(s / 2880) + 1,              // 1..30
    breathT, breathFrac: breathT / 24,
    breath: BREATH[Math.floor(breathT / 8)],
    breathLevel: breathT < 8 ? breathT / 8 : breathT < 16 ? 1 : 1 - (breathT - 16) / 8, // 0→1 inhale, hold, 1→0 exhale
    dayFrac: s / 86400,
    isDay,
    prahara: { name: (isDay ? DAY_PRAHARAS : NIGHT_PRAHARAS)[idx], n: (isDay ? 0 : 4) + idx + 1 }, // actual, from real sunrise/sunset
    praharaNominal: Math.floor(s / 11520) + 1,    // fixed 8 × 192min grid
  };
}
