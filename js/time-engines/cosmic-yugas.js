/* cosmic-yugas.js — deep time with BigInt (Brahma's life ≈ 5.69×10^18 human years exceeds Number precision).
   Figures follow your Saptakhanda Haribansha brief. All spans are in human years. */
import { MANUS } from '../data/cosmic-codex.js';
import { DAY_S } from '../core/units.js';

export const YUGAS = [['Satya',1728000n],['Treta',1296000n],['Dwapara',864000n],['Kali',432000n]];
export const CHATUR = 4320000n, MANU = 306720000n, SANDHI = 1728000n;
export const KALPA = 4320000000n;                 // 1 Brahma Day = 1000 Chatur-Yugas
export const BRAHMA_DAY_NIGHT = 2n * KALPA;       // 8.64 billion yrs
export const BRAHMA_YEAR = 360n * BRAHMA_DAY_NIGHT;
export const BRAHMA_AGE_YEARS = 1830000n;         // per the brief
export const BRAHMA_LIFE = BRAHMA_YEAR * BRAHMA_AGE_YEARS;

/* CONFIG — set this once from your source. 0n = "the current Kalpa is the first Brahma Day of Brahma's life".
   (Common Puranic reckoning instead places us at Brahma's 51st year; your 1,830,000-year scheme differs.) */
export const CONFIG = { completedBrahmaDays: 0n };

const KALI_EPOCH_JD = 588465.5;                   // 3102 BCE (Julian), Kali Yuga begins
const SIDEREAL_YEAR = 365.2587565;
// Years of the current Kalpa that passed before Kali began: 7 sandhis + 6 Manvantaras + 27 Chatur-Yugas + Satya+Treta+Dwapara
const BASE_AT_KALI_START = 7n * SANDHI + 6n * MANU + 27n * CHATUR + 3888000n;

export const fmtBig = (b) => b.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export const sci = (b) => { const s = (b < 0n ? -b : b).toString(); return s.length < 7 ? fmtBig(b) : `${s[0]}.${s.slice(1, 4)} × 10^${s.length - 1}`; };

export function kaliElapsed(jd) {
  const days = jd - KALI_EPOCH_JD, years = days / SIDEREAL_YEAR;
  return { days, years, seconds: days * DAY_S, remainingYears: 432000 - years, remainingDays: 432000 * SIDEREAL_YEAR - days };
}

/** Where a position inside one Brahma Day (0..KALPA) falls: sandhi, or Manvantara → Chatur-Yuga → Yuga. */
export function locate(p) {
  let pos = p;
  for (let m = 0; m <= 14; m++) {
    if (pos < SANDHI) return { kind: 'sandhi', into: pos };
    pos -= SANDHI;
    if (m === 14) break;
    if (pos < MANU) {
      let r = pos % CHATUR, yuga;
      for (const [name, len] of YUGAS) { if (r < len) { yuga = { name, into: r, len, frac: Number(r) / Number(len) }; break; } r -= len; }
      return { kind: 'manu', index: m, manu: MANUS[m], chaturInManu: Number(pos / CHATUR) + 1, manuFrac: Number(pos) / Number(MANU), chaturFrac: Number(pos % CHATUR) / Number(CHATUR), yuga };
    }
    pos -= MANU;
  }
  return { kind: 'end' };
}

/** offsetYears (BigInt) lets the Cosmic Warp travel beyond what a JS Date can represent. */
export function cosmicState(jd, offsetYears = 0n) {
  const kali = kaliElapsed(jd);
  const life = CONFIG.completedBrahmaDays * BRAHMA_DAY_NIGHT + BASE_AT_KALI_START + BigInt(Math.floor(kali.years)) + offsetYears;
  const remaining = BRAHMA_LIFE - life;
  const pos = ((life % BRAHMA_DAY_NIGHT) + BRAHMA_DAY_NIGHT) % BRAHMA_DAY_NIGHT;
  const isDay = pos < KALPA;
  return {
    kali, life, remaining, pralaya: remaining <= 0n,
    kalpaFrac: isDay ? Number(pos) / Number(KALPA) : 1,
    brahmaYear: life / BRAHMA_YEAR + 1n, isDay, lifeFrac: Number(life * 1000000n / BRAHMA_LIFE) / 1e6,
    loc: isDay ? locate(pos) : { kind: 'night' },
  };
}
