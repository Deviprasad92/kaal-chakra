/* moon-orbit.js — the Moon's latitude, distance and equatorial position (Meeus, Astronomical Algorithms ch. 47),
   plus Greenwich sidereal time. Longitude lives in lunar-stellar.js; this file adds what the tide maths needs. */
import { mod, sunCoords } from './geo-location.js';
import { moonLongitudeTD, deltaT } from './lunar-stellar.js';
const RAD = Math.PI / 180, DEG = 180 / Math.PI;

// Fundamental arguments (same series as lunar-stellar.js): mean elongation D, Sun anomaly M, Moon anomaly M', latitude argument F.
function args(jde) {
  const T = (jde - 2451545) / 36525, T2 = T * T, T3 = T2 * T, T4 = T3 * T;
  return {
    T,
    Lp: 218.3164477 + 481267.88123421 * T - 0.0015786 * T2 + T3 / 538841 - T4 / 65194000,
    D: 297.8501921 + 445267.1114034 * T - 0.0018819 * T2 + T3 / 545868 - T4 / 113065000,
    M: 357.5291092 + 35999.0502909 * T - 0.0001536 * T2 + T3 / 24490000,
    Mp: 134.9633964 + 477198.8675055 * T + 0.0087414 * T2 + T3 / 69699 - T4 / 14712000,
    F: 93.2720950 + 483202.0175233 * T - 0.0036539 * T2 - T3 / 3526000 + T4 / 863310000,
    E: 1 - 0.002516 * T - 0.0000074 * T2,
  };
}
const eFactor = (m, E) => (m === 0 ? 1 : Math.abs(m) === 1 ? E : E * E);

// [D, M, M', F, coefficient]: distance in 1e-3 km (cosine terms), latitude in 1e-6 deg (sine terms)
const DIST = [
  [0,0,1,0,-20905355],[2,0,-1,0,-3699111],[2,0,0,0,-2955968],[0,0,2,0,-569925],[0,1,0,0,48888],[0,0,0,2,-3149],
  [2,0,-2,0,246158],[2,-1,-1,0,-152138],[2,0,1,0,-170733],[2,-1,0,0,-204586],[0,1,-1,0,-129620],[1,0,0,0,108743],
  [0,1,1,0,104755],[2,0,0,-2,10321],[0,0,1,-2,79661],[4,0,-1,0,-34782],[0,0,3,0,-23210],[4,0,-2,0,-21636],
  [2,1,-1,0,24208],[2,1,0,0,30824],[1,0,-1,0,-8379],[1,1,0,0,-16675],[2,-1,1,0,-12831],[2,0,2,0,-10445],
  [4,0,0,0,-11650],[2,0,-3,0,14403],[0,1,-2,0,-7003],[2,-1,-2,0,10056],[1,0,1,0,6322],[2,-2,0,0,-9884],
  [0,1,2,0,5751],[2,-2,-1,0,-4950],[2,0,1,-2,4130],[4,-1,-1,0,-3958],[3,0,-1,0,3258],[2,1,1,0,2616],
  [4,-1,-2,0,-1897],[0,2,-1,0,-2117],[2,2,-1,0,2354],[4,0,1,0,-1423],[0,0,4,0,-1117],[4,-1,0,0,-1571],
  [1,0,-2,0,-1739],[0,0,2,-2,-4421],[0,2,1,0,1165],[2,0,-1,-2,8752]
];
const LAT = [
  [0,0,0,1,5128122],[0,0,1,1,280602],[0,0,1,-1,277693],[2,0,0,-1,173237],[2,0,-1,1,55413],[2,0,-1,-1,46271],
  [2,0,0,1,32573],[0,0,2,1,17198],[2,0,1,-1,9266],[0,0,2,-1,8822],[2,-1,0,-1,8216],[2,0,-2,-1,4324],
  [2,0,1,1,4200],[2,1,0,-1,-3359],[2,-1,-1,1,2463],[2,-1,0,1,2211],[2,-1,-1,-1,2065],[0,1,-1,-1,-1870],
  [4,0,-1,-1,1828],[0,1,0,1,-1794],[0,0,0,3,-1749],[0,1,-1,1,-1565],[1,0,0,1,-1491],[0,1,1,1,-1475],
  [0,1,1,-1,-1410],[0,1,0,-1,-1344],[1,0,0,-1,-1335],[0,0,3,1,1107],[4,0,0,-1,1021],[4,0,-1,1,833]
];

/** Distance Earth–Moon centres in km at a dynamical-time Julian day (~10 km). */
export function moonDistanceKm(jde) {
  const a = args(jde); let sum = 0;
  for (const [d, m, mp, f, c] of DIST) sum += c * eFactor(m, a.E) * Math.cos((d * a.D + m * a.M + mp * a.Mp + f * a.F) * RAD);
  return 385000.56 + sum / 1000;
}

/** Geocentric ecliptic latitude of the Moon in degrees at a dynamical-time Julian day (~0.01 deg). */
export function moonLatitude(jde) {
  const a = args(jde); let sum = 0;
  for (const [d, m, mp, f, c] of LAT) sum += c * eFactor(m, a.E) * Math.sin((d * a.D + m * a.M + mp * a.Mp + f * a.F) * RAD);
  const A1 = (119.75 + 131.849 * a.T) * RAD, A3 = (313.45 + 481266.484 * a.T) * RAD, Lp = a.Lp * RAD, F = a.F * RAD, Mp = a.Mp * RAD;
  sum += -2235 * Math.sin(Lp) + 382 * Math.sin(A3) + 175 * Math.sin(A1 - F) + 175 * Math.sin(A1 + F) + 127 * Math.sin(Lp - Mp) - 115 * Math.sin(Lp + Mp);
  return sum / 1e6;
}

/** Mean obliquity of the ecliptic, degrees. */
export const obliquity = (jd) => { const T = (jd - 2451545) / 36525; return 23.4392911 - 0.0130042 * T - 1.64e-7 * T * T + 5.04e-7 * T ** 3; };

/** Ecliptic (lon, lat in degrees) to equatorial { ra, dec } in degrees. */
export function eclToEq(lon, lat, jd) {
  const e = obliquity(jd) * RAD, l = lon * RAD, b = lat * RAD;
  return {
    ra: mod(Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l)) * DEG, 360),
    dec: Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l)) * DEG,
  };
}

/** Greenwich mean sidereal time in degrees for a UT Julian day. */
export function gmstDeg(jd) {
  const T = (jd - 2451545) / 36525;
  return mod(280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * T * T - T ** 3 / 38710000, 360);
}

/** Moon right ascension, declination (deg) and distance (km) for a UT Julian day. */
export function moonEquatorial(jd) {
  const jde = jd + deltaT(jd) / 86400;
  const { ra, dec } = eclToEq(moonLongitudeTD(jde), moonLatitude(jde), jd);
  return { ra, dec, km: moonDistanceKm(jde) };
}


const AU_KM = 149597870.7;
const sunAU = (jd) => { const M = (357.52911 + 35999.05029 * (jd - 2451545) / 36525) * RAD; return 1.00014 - 0.01671 * Math.cos(M) - 0.00014 * Math.cos(2 * M); };

/** Moon for a UT Julian day: ecliptic lon/lat, equatorial ra/dec (all degrees) and distance in km. */
export function moonPosition(jd) {
  const jde = jd + deltaT(jd) / 86400, lon = moonLongitudeTD(jde), lat = moonLatitude(jde), eq = eclToEq(lon, lat, jd);
  return { lon, lat, ra: eq.ra, dec: eq.dec, distKm: moonDistanceKm(jde) };
}

/** Sun for a UT Julian day: ecliptic longitude, equatorial ra/dec (degrees) and distance in km. */
export function sunPosition(jd) {
  const sc = sunCoords(jd), eq = eclToEq(sc.lambda, 0, jd);
  return { lon: sc.lambda, ra: eq.ra, dec: sc.decl, distKm: sunAU(jd) * AU_KM };
}

/** Hour angle in degrees (-180..180) of a body with right ascension ra, seen from east longitude lon. 0 = on the meridian. */
export const hourAngle = (jd, lon, ra) => mod(gmstDeg(jd) + lon - ra + 180, 360) - 180;
