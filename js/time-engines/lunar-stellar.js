/* lunar-stellar.js — Vaar, Tithi, Karana, Nakshatra from live Moon & Sun longitudes.
   Moon: Astronomical Almanac low-precision series (~0.3°). Sidereal = tropical − Lahiri ayanamsa. */
import { sunCoords, mod } from './geo-location.js';
const RAD = Math.PI / 180;

export const VAARS = ['Ravivara','Somavara','Mangalavara','Budhavara','Brihaspativara','Shukravara','Shanivara'];
export const TITHIS = ['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi'];
export const KARANAS = ['Bava','Balava','Kaulava','Taitila','Gara','Vanija','Vishti'];
export const NAKSHATRAS = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishtha','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];

export const ayanamsa = (jd) => 23.853 + 0.013969 * (jd - 2451545) / 365.25; // Lahiri

export function moonLongitude(jd) {
  const T = (jd - 2451545) / 36525, s = (a, b) => Math.sin((a + b * T) * RAD);
  return mod(218.32 + 481267.881 * T + 6.29 * s(135.0, 477198.87) - 1.27 * s(259.3, -413335.36)
    + 0.66 * s(235.7, 890534.22) + 0.21 * s(269.9, 954397.74) - 0.19 * s(357.5, 35999.05) - 0.11 * s(186.5, 966404.03), 360);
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
