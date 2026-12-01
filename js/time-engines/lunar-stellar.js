/* lunar-stellar.js — Vaar, Tithi, Karana, Nakshatra from live Moon & Sun longitudes.
   Moon: Meeus ch. 47 (60 longitude terms, ΔT and nutation applied, ~0.01°). Sidereal = tropical − Lahiri ayanamsa. */
import { sunCoords, mod } from './geo-location.js';
const RAD = Math.PI / 180;

export const VAARS = ['Ravivara','Somavara','Mangalavara','Budhavara','Brihaspativara','Shukravara','Shanishcharavara'];
export const TITHIS = ['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi'];
export const KARANAS = ['Bava','Balava','Kaulava','Taitila','Gara','Vanija','Vishti'];
export const NAKSHATRAS = ['Ashwini','Bharani (Dwija)','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishtha','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];

export const ayanamsa = (jd) => 23.853 + 0.013969 * (jd - 2451545) / 365.25; // Lahiri

// Meeus, Astronomical Algorithms ch. 47, longitude terms: [D, M, M', F, coefficient in 1e-6 deg]
const MOON_TERMS = [
  [0,0,1,0,6288774],[2,0,-1,0,1274027],[2,0,0,0,658314],[0,0,2,0,213618],[0,1,0,0,-185116],[0,0,0,2,-114332],
  [2,0,-2,0,58793],[2,-1,-1,0,57066],[2,0,1,0,53322],[2,-1,0,0,45758],[0,1,-1,0,-40923],[1,0,0,0,-34720],
  [0,1,1,0,-30383],[2,0,0,-2,15327],[0,0,1,2,-12528],[0,0,1,-2,10980],[4,0,-1,0,10675],[0,0,3,0,10034],
  [4,0,-2,0,8548],[2,1,-1,0,-7888],[2,1,0,0,-6766],[1,0,-1,0,-5163],[1,1,0,0,4987],[2,-1,1,0,4036],
  [2,0,2,0,3994],[4,0,0,0,3861],[2,0,-3,0,3665],[0,1,-2,0,-2689],[2,0,-1,2,-2602],[2,-1,-2,0,2390],
  [1,0,1,0,-2348],[2,-2,0,0,2236],[0,1,2,0,-2120],[0,2,0,0,-2069],[2,-2,-1,0,2048],[2,0,1,-2,-1773],
  [2,0,0,2,-1595],[4,-1,-1,0,1215],[0,0,2,2,-1110],[3,0,-1,0,-892],[2,1,1,0,-810],[4,-1,-2,0,759],
  [0,2,-1,0,-713],[2,2,-1,0,-700],[2,1,-2,0,691],[2,-1,0,-2,596],[4,0,1,0,549],[0,0,4,0,537],
  [4,-1,0,0,520],[1,0,-2,0,-487],[2,1,0,-2,-399],[0,0,2,-2,-381],[1,1,1,0,351],[3,0,-2,0,-340],
  [4,0,-3,0,330],[2,-1,2,0,327],[0,2,1,0,-323],[1,1,-1,0,299],[2,0,3,0,294]
];

/** Geometric Moon longitude (mean equinox of date, degrees) at a dynamical-time Julian day. Meeus ch. 47, ~0.003 deg. */
export function moonLongitudeTD(jde) {
  const T = (jde - 2451545) / 36525, T2 = T * T, T3 = T2 * T, T4 = T3 * T;
  const Lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000;
  const D = 297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000;
  const M = 357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000;
  const Mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000;
  const F = 93.2720950 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000;
  const E = 1 - 0.002516 * T - 0.0000074 * T2;
  let sum = 0;
  for (const [d, m, mp, f, c] of MOON_TERMS) {
    const e = m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E;
    sum += c * e * Math.sin((d * D + m * M + mp * Mp + f * F) * RAD);
  }
  sum += 3958 * Math.sin((119.75 + 131.849 * T) * RAD) + 1962 * Math.sin((Lp - F) * RAD) + 318 * Math.sin((53.09 + 479264.29 * T) * RAD);
  return mod(Lp + sum / 1e6, 360);
}

/** ΔT = TD − UT in seconds (Espenak & Meeus polynomials; good to about a second for 2005–2050). */
export function deltaT(jd) {
  const y = 2000 + (jd - 2451545) / 365.25;
  if (y >= 2005 && y < 2050) { const t = y - 2000; return 62.92 + 0.32217 * t + 0.005589 * t * t; }
  if (y >= 1986 && y < 2005) { const t = y - 2000; return 63.86 + 0.3345 * t - 0.060374 * t * t + 0.0017275 * t ** 3; }
  const u = (y - 1820) / 100; return -20 + 32 * u * u;
}

/** Nutation in longitude, degrees (main four terms, ~0.5 arcsec). Makes the Moon apparent, like the Sun from sunCoords. */
function nutation(jd) {
  const T = (jd - 2451545) / 36525, om = (125.04452 - 1934.136261 * T) * RAD;
  const Ls = (280.4665 + 36000.7698 * T) * RAD, Lm = (218.3165 + 481267.8813 * T) * RAD;
  return (-17.2 * Math.sin(om) - 1.32 * Math.sin(2 * Ls) - 0.23 * Math.sin(2 * Lm) + 0.21 * Math.sin(2 * om)) / 3600;
}

/** Apparent tropical Moon longitude for a UT Julian day. */
export function moonLongitude(jd) {
  return mod(moonLongitudeTD(jd + deltaT(jd) / 86400) + nutation(jd), 360);
}

/** sunriseMs picks the Vaar: the Vedic weekday starts at local sunrise. */
export function lunarState(jd, sunriseMs) {
  const sun = sunCoords(jd).lambda, moon = moonLongitude(jd);
  const elong = mod(moon - sun, 360);
  const ti = Math.floor(elong / 12) + 1;                      // 1..30
  const shukla = ti <= 15, tIn = shukla ? ti : ti - 15;
  const tithi = tIn === 15 ? (shukla ? 'Purnima' : 'Amavasya') : TITHIS[tIn - 1];
  const k = Math.floor(elong / 6) + 1;                        // 1..60
  const karana = k === 1 ? 'Kimstughna' : k === 58 ? 'Shakuni' : k === 59 ? 'Chatushpada' : k === 60 ? 'Naga' : KARANAS[(k - 2) % 7];
  const sid = mod(moon - ayanamsa(jd), 360), span = 360 / 27;
  return {
    elong, tithiNo: ti, tithi, paksha: shukla ? 'Shukla' : 'Krishna', karana, karanaNo: k,
    moonSid: sid, nakshatraNo: Math.floor(sid / span), nakshatra: NAKSHATRAS[Math.floor(sid / span)],
    pada: Math.floor((sid % span) / (span / 4)) + 1,
    vaar: VAARS[new Date(sunriseMs).getDay()],
  };
}
