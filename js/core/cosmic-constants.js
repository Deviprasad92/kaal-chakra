/* cosmic-constants.js — deep-time constants (human years, BigInt) and the active reckoning of Brahma's life.
   No imports, so every module (engines, visuals, codex text) can read it without circular dependencies. */

export const YUGAS = [['Satya', 1728000n], ['Treta', 1296000n], ['Dwapara', 864000n], ['Kali', 432000n]];
export const CHATUR = YUGAS.reduce((sum, [, len]) => sum + len, 0n);   // 4,320,000 (one Chatur-Yuga)
export const MANU = 71n * CHATUR;                                      // 306,720,000 (one Manvantara)
export const SANDHI = YUGAS[0][1];                                     // 1,728,000 (sandhi = one Satya span)
export const KALPA = 1000n * CHATUR;                                   // 4,320,000,000 (1 Brahma Day)
export const BRAHMA_DAY_NIGHT = 2n * KALPA;                            // 8.64 billion yrs
export const BRAHMA_YEAR = 360n * BRAHMA_DAY_NIGHT;

/* Which reckoning of Brahma's life is active. completedDays = full Brahma day-and-night cycles already behind us.
   standard: 100 Brahma years; we stand in the first Day of Brahma's 51st year (50 years x 360 = 18,000 cycles done).
   brief:    the Saptakhanda Haribansha figure of 1,830,000 Brahma years; the current Kalpa is taken as the first Day. */
export const SCHEMES = {
  standard: { label: 'Standard Puranic', years: 100n, completedDays: 18000n, source: 'Puranic reckoning' },
  brief: { label: 'Haribansha brief', years: 1830000n, completedDays: 0n, source: 'Saptakhanda Haribansha' },
};
export const ACTIVE_SCHEME = 'standard';
export const SCHEME = SCHEMES[ACTIVE_SCHEME];
export const BRAHMA_AGE_YEARS = SCHEME.years;
export const BRAHMA_LIFE = BRAHMA_YEAR * BRAHMA_AGE_YEARS;

export const fmtBig = (b) => b.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const sci = (b) => { const s = (b < 0n ? -b : b).toString(); return s.length < 7 ? fmtBig(b) : `${s[0]}.${s.slice(1, 4)} × 10^${s.length - 1}`; };
