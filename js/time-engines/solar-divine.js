/* solar-divine.js — Rashi, Ritu, Ayana, Manushya Varsha and the 9 Navagrahas.
   Planets: Paul Schlyter's low-precision orbital elements (~1–2°, fine for a sky view). Mean Rahu/Ketu. */
import { sunCoords, mod } from './geo-location.js';
import { ayanamsa, moonLongitude } from './lunar-stellar.js';
const RAD = Math.PI / 180, DEG = 180 / Math.PI;

export const RASHIS = ['Mesha','Vrishabha','Mithuna','Karkata','Simha','Kanya','Tula','Vrishchika','Dhanu','Makara','Kumbha','Meena'];
export const RITUS = ['Hemanta','Shishira','Basanta','Nidagha','Barasha','Sharata'];
// Sidereal Sun rashi → Ritu (assumption: Meena+Mesha = Basanta; confirm against your source's convention).
const RITU_START = [210,270,330,30,90,150]; // sidereal longitude where each Ritu begins
const RITU_OF_RASHI = [2,3,3,4,4,5,5,0,0,1,1,2];

// [N0,N1, i0,i1, w0,w1, a, e0,e1, M0,M1] — angles in deg, per day d from 2000 Jan 0.0
const EL = {
  Sun:    [0,0, 0,0, 282.9404,4.70935e-5, 1, 0.016709,-1.151e-9, 356.0470,0.9856002585],
  Budha:  [48.3313,3.24587e-5, 7.0047,5.00e-8, 29.1241,1.01444e-5, 0.387098, 0.205635,5.59e-10, 168.6562,4.0923344368],
  Shukra: [76.6799,2.46590e-5, 3.3946,2.75e-8, 54.8910,1.38374e-5, 0.723330, 0.006773,-1.302e-9, 48.0052,1.6021302244],
  Mangala:[49.5574,2.11081e-5, 1.8497,-1.78e-8, 286.5016,2.92961e-5, 1.523688, 0.093405,2.516e-9, 18.6021,0.5240207766],
  Brihaspati:[100.4542,2.76854e-5, 1.3030,-1.557e-7, 273.8777,1.64505e-5, 5.20256, 0.048498,4.469e-9, 19.8950,0.0830853001],
  Shani:  [113.6634,2.38980e-5, 2.4886,-1.081e-7, 339.3939,2.97661e-5, 9.55475, 0.055546,-9.499e-9, 316.9670,0.0334442282],
};

function helio([N0,N1,i0,i1,w0,w1,a,e0,e1,M0,M1], d) {
  const N = N0 + N1 * d, i = i0 + i1 * d, w = w0 + w1 * d, e = e0 + e1 * d, M = mod(M0 + M1 * d, 360);
  let E = M + DEG * e * Math.sin(M * RAD) * (1 + e * Math.cos(M * RAD));
  for (let k = 0; k < 5; k++) E -= (E - DEG * e * Math.sin(E * RAD) - M) / (1 - e * Math.cos(E * RAD));
  const xv = a * (Math.cos(E * RAD) - e), yv = a * Math.sqrt(1 - e * e) * Math.sin(E * RAD);
  const u = (Math.atan2(yv, xv) * DEG + w) * RAD, r = Math.hypot(xv, yv), n = N * RAD, ir = i * RAD;
  return [r * (Math.cos(n) * Math.cos(u) - Math.sin(n) * Math.sin(u) * Math.cos(ir)),
          r * (Math.sin(n) * Math.cos(u) + Math.cos(n) * Math.sin(u) * Math.cos(ir))];
}

export function grahas(jd) {
  const d = jd - 2451543.5, ay = ayanamsa(jd), sun = helio(EL.Sun, d);
  const trop = { Surya: sunCoords(jd).lambda, Chandra: moonLongitude(jd) };
  for (const k of ['Mangala', 'Budha', 'Brihaspati', 'Shukra', 'Shani']) {
    const [x, y] = helio(EL[k], d);
    trop[k] = mod(Math.atan2(y + sun[1], x + sun[0]) * DEG, 360);
  }
  const T = (jd - 2451545) / 36525, rahu = mod(125.04452 - 1934.136261 * T, 360);
  trop.Rahu = rahu; trop.Ketu = mod(rahu + 180, 360);
  return ['Surya','Chandra','Mangala','Budha','Brihaspati','Shukra','Shani','Rahu','Ketu'].map((name) => {
    const lon = mod(trop[name] - ay, 360);
    return { name, lon, rashi: RASHIS[Math.floor(lon / 30)], deg: lon % 30 };
  });
}

export function solarState(jd) {
  const sid = mod(sunCoords(jd).lambda - ayanamsa(jd), 360), r = Math.floor(sid / 30);
  const uttara = r >= 9 || r <= 2; // Makara → Mithuna: sun moving north (sankranti-based)
  return {
    sid, rashiNo: r, rashi: RASHIS[r], deg: sid % 30,
    ritu: RITUS[RITU_OF_RASHI[r]], ayana: uttara ? 'Uttarayana' : 'Dakshinayana',
    rituFrac: mod(sid - RITU_START[RITU_OF_RASHI[r]], 60) / 60,
    devaPhase: uttara ? 'Deva Day' : 'Deva Night',
    ayanaFrac: uttara ? mod(sid - 270, 360) / 180 : mod(sid - 90, 360) / 180,
    varshaFrac: sid / 360, // 1 Manushya Varsha = 1 Deva Ratradibasa
  };
}
