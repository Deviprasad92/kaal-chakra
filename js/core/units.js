/* units.js — the single source of truth for every micro & macro time unit.
   The ONLY measured constant is LITA_S (1 Lita = 1 Lata = 24 s: Puraka 8s + Kumbhaka 8s + Rechaka 8s).
   Everything else is derived strictly from it while keeping exact 24h (86,400 s) planetary/civil sync. */

export const LITA_S = 24;                    // 1 Lita / Lata (= 1 complete breath cycle) in SI seconds
export const LATA_S = LITA_S;                // Scripture alias

// Counting ratios (structure, not measurement)
export const BREATH_PHASES = 3;              // Puraka (8s), Kumbhaka (8s), Rechaka (8s)
export const LITA_PER_DANDA = 60;            // 60 Lita = 1 Danda
export const DANDA_PER_GHADI = 2;            // 2 Danda = 1 Ghadi (48 min Muhurta unit)
export const DANDA_PER_DAY = 60;             // 60 Danda = 1 Ratradibasa (24 h = 86,400 s)
export const PRAHARA_PER_DAY = 8;            // 4 day watches + 4 night watches
export const DAYS_PER_PAKSHA = 15;           // 15 Tithis = 1 Paksha (Krishna / Shukla)
export const DAYS_PER_MASA = 30;             // 30 Divasa = 1 Masa (2 Pakshas)
export const MASAS_PER_RITU = 2;             // 2 Masa = 1 Ritu (6 Ritus)
export const MASAS_PER_AYANA = 6;            // 6 Masa = 1 Ayana (Dakshinayana / Uttarayana)
export const MASAS_PER_VARSHA = 12;          // 12 Masa = 1 Varsha (360 Savana days)

// Derived SI Seconds (Micro to Human Year)
export const BREATH_PHASE_S = LITA_S / BREATH_PHASES;      // 8 s
export const DANDA_S = LITA_S * LITA_PER_DANDA;            // 1,440 s     = 24 min
export const GHADI_S = DANDA_S * DANDA_PER_GHADI;          // 2,880 s     = 48 min
export const DAY_S = DANDA_S * DANDA_PER_DAY;              // 86,400 s    = 24 h (1 civil/solar day)
export const PRAHARA_S = DAY_S / PRAHARA_PER_DAY;          // 10,800 s    = 3 h
export const PAKSHA_S = DAY_S * DAYS_PER_PAKSHA;           // 1,296,000 s = 15 days
export const MASA_S = DAY_S * DAYS_PER_MASA;               // 2,592,000 s = 30 days
export const RITU_S = MASA_S * MASAS_PER_RITU;             // 5,184,000 s = 60 days
export const AYANA_S = MASA_S * MASAS_PER_AYANA;           // 15,552,000 s = 180 days
export const VARSHA_S = MASA_S * MASAS_PER_VARSHA;         // 31,104,000 s = 360 days (1,296,000 Lita)

// Per-unit counts (preserved for all existing time-engines)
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
