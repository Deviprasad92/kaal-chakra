/* cosmic-constants.js — deep-time constants (human years, BigInt) and the active reckoning of Brahma's life.
   Imports only units.js (which has no imports), so there are no circular dependencies.
   Year counts are exact BigInt. Seconds are year counts x VARSHA_S, tracing strictly back to 1 Lita = 24 s. */
import { VARSHA_S } from './units.js';

export const YUGAS = [['Satya', 1728000n], ['Treta', 1296000n], ['Dwapara', 864000n], ['Kali', 432000n]];
export const CHATUR = YUGAS.reduce((sum, [, len]) => sum + len, 0n);   // 4,320,000 (1 Chatur-Yuga / Digpala's 1 Day)
export const MANU = 71n * CHATUR;                                      // 306,720,000 (1 Manvantara / Brahma's 1 Ghadi)
export const SANDHI = YUGAS[0][1];                                     // 1,728,000 (sandhi = one Satya span)
export const KALPA = 1000n * CHATUR;                                   // 4,320,000,000 (1 Brahma Day)
export const BRAHMA_DAY_NIGHT = 2n * KALPA;                            // 8,640,000,000 yrs (1 Brahma Ahoratra)
export const BRAHMA_YEAR = 360n * BRAHMA_DAY_NIGHT;                    // 3.1104e12 human years (720,000 Chatur-Yugas)
export const CHATUR_PER_BRAHMA_YEAR = BRAHMA_YEAR / CHATUR;            // 720,000
export const BRAHMA_MONTH = BRAHMA_YEAR / 12n;                         // 60,000 Chatur-Yugas (30 Brahma day-and-nights)

// Beyond Brahma: Higher Cosmic & Pralaya Scales (Odia Scripture)
export const SADASHIVA_DAY = 30000000n * CHATUR;                       // 3 Crore Yugayu (1.296e14 human years)
export const NIRANJANA_YEAR = 800000000n * KALPA;                      // 80 Crore Kalpas (3.456e18 human years)

// Same spans in SI seconds (BigInt): human years x VARSHA_S (where VARSHA_S = 31,104,000 s = 1,296,000 Lita)
export const VARSHA_BIG = BigInt(VARSHA_S);                            // 31,104,000 s
export const YUGAS_S = YUGAS.map(([name, len]) => [name, len * VARSHA_BIG]);
export const CHATUR_S = CHATUR * VARSHA_BIG;                           // 134,369,280,000,000 s
export const MANU_S = MANU * VARSHA_BIG;                               // 9,540,218,880,000,000 s
export const KALPA_S = KALPA * VARSHA_BIG;                             // 134,369,280,000,000,000 s
export const BRAHMA_DAY_NIGHT_S = BRAHMA_DAY_NIGHT * VARSHA_BIG;       // 268,738,560,000,000,000 s
export const BRAHMA_MONTH_S = BRAHMA_MONTH * VARSHA_BIG;               // 8,062,156,800,000,000,000 s
export const BRAHMA_YEAR_S = BRAHMA_YEAR * VARSHA_BIG;                 // 96,745,881,600,000,000,000 s
export const SADASHIVA_DAY_S = SADASHIVA_DAY * VARSHA_BIG;             // 4,031,078,400,000,000,000,000 s
export const NIRANJANA_YEAR_S = NIRANJANA_YEAR * VARSHA_BIG;           // 107,495,424,000,000,000,000,000,000 s

/* Which reckoning of Brahma's life is active. completedDays = full Brahma day-and-night cycles already behind us.
   scripture: 1,800,030 Brahma years (the Odia scripture figure). The present Kalpa is the first Day of Brahma's 51st year
              (50 years x 360 = 18,000 cycles done); this position does not depend on the total length of life.
   standard:  100 Brahma years, same present position.
   brief:     the Saptakhanda Haribansha figure of 1,830,000 Brahma years; the current Kalpa is taken as the first Day. */
export const SCHEMES = {
  scripture: { label: 'Odia scripture', years: 1800030n, completedDays: 18000n, source: 'Odia scripture' },
  standard: { label: 'Standard Puranic', years: 100n, completedDays: 18000n, source: 'Puranic reckoning' },
  brief: { label: 'Haribansha brief', years: 1830000n, completedDays: 0n, source: 'Saptakhanda Haribansha' },
};
export const ACTIVE_SCHEME = 'scripture';
export const SCHEME = SCHEMES[ACTIVE_SCHEME];
export const BRAHMA_AGE_YEARS = SCHEME.years;
export const BRAHMA_LIFE = BRAHMA_YEAR * BRAHMA_AGE_YEARS;           // human years
export const BRAHMA_LIFE_S = BRAHMA_LIFE * VARSHA_BIG;                 // seconds (1.74145489256448e26 s)

export const fmtBig = (b) => b.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const sci = (b) => { const s = (b < 0n ? -b : b).toString(); return s.length < 7 ? fmtBig(b) : `${s[0]}.${s.slice(1, 4)} × 10^${s.length - 1}`; };
