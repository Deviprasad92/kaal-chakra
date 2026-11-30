/* cosmic-yugas.js — deep time with BigInt (Brahma's life is far beyond Number precision).
   Constants and the active Brahma-life reckoning live in core/cosmic-constants.js. All spans are in human years. */
import { MANUS } from '../data/cosmic-codex.js';
import { DAY_S } from '../core/units.js';

import { YUGAS, CHATUR, MANU, SANDHI, KALPA, BRAHMA_DAY_NIGHT, BRAHMA_YEAR, BRAHMA_AGE_YEARS, BRAHMA_LIFE, SCHEME, fmtBig, sci } from '../core/cosmic-constants.js';
export { YUGAS, CHATUR, MANU, SANDHI, KALPA, BRAHMA_DAY_NIGHT, BRAHMA_YEAR, BRAHMA_AGE_YEARS, BRAHMA_LIFE, fmtBig, sci };

const KALI_EPOCH_JD = 588465.5;                   // 3102 BCE (Julian), Kali Yuga begins
const SIDEREAL_YEAR = 365.2587565;
// Years of the current Kalpa that passed before Kali began: 7 sandhis + 6 Manvantaras + 27 Chatur-Yugas + Satya+Treta+Dwapara
const BASE_AT_KALI_START = 7n * SANDHI + 6n * MANU + 27n * CHATUR + 3888000n;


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
  const life = SCHEME.completedDays * BRAHMA_DAY_NIGHT + BASE_AT_KALI_START + BigInt(Math.floor(kali.years)) + offsetYears;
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
