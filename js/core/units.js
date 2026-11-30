/* units.js — the single source of truth for every micro time unit.
   The ONLY measured constant is LITA_S (1 Lita = 24 s). Everything else is derived from it
   plus the traditional counting ratios below. No other file may hardcode 24, 1440, 2880, 3600, 10800 or 86400. */

export const LITA_S = 24;                    // 1 Lita (= 1 Pala = 1 breath) in SI seconds

// Counting ratios (structure, not measurement)
export const LITA_PER_DANDA = 60;            // 60 Lita = 1 Danda
export const DANDA_PER_GHADI = 2;            // 2 Danda = 1 Ghadi (the 48 min Muhurta unit)
export const DANDA_PER_DAY = 60;             // 60 Danda = 1 Ratradibasa (sunrise to sunrise)
export const PRAHARA_PER_DAY = 8;            // 4 day watches + 4 night watches
export const BREATH_PHASES = 3;              // Puraka, Kumbhaka, Rechaka (equal parts)

// Derived
export const DANDA_S = LITA_S * LITA_PER_DANDA;            // 1,440 s  = 24 min
export const GHADI_S = DANDA_S * DANDA_PER_GHADI;          // 2,880 s  = 48 min
export const DAY_S = DANDA_S * DANDA_PER_DAY;              // 86,400 s = 1 day
export const PRAHARA_S = DAY_S / PRAHARA_PER_DAY;          // 10,800 s = 3 h
export const BREATH_PHASE_S = LITA_S / BREATH_PHASES;      // 8 s

export const LITA_PER_DAY = DAY_S / LITA_S;                // 3,600
export const GHADI_PER_DAY = DAY_S / GHADI_S;              // 30
export const LITA_PER_PRAHARA = PRAHARA_S / LITA_S;        // 450
export const DANDA_PER_PRAHARA = PRAHARA_S / DANDA_S;      // 7.5
export const GHADI_PER_PRAHARA = PRAHARA_S / GHADI_S;      // 3.75
export const MIN_PER_DAY = DAY_S / 60;                     // 1,440 (used by the NOAA sunrise maths)

const trim = (n) => String(+n.toFixed(2));
/** Human label for a span in seconds: "24 s", "24 min", "3 h", "1 day". */
export function fmtSpan(s) {
  if (s < 60) return `${trim(s)} s`;
  if (s < 3600) return `${trim(s / 60)} min`;
  if (s < DAY_S) return `${trim(s / 3600)} h`;
  return s === DAY_S ? '1 day' : `${trim(s / DAY_S)} days`;
}
export const fmtInt = (n) => n.toLocaleString('en-US');
