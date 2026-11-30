/* geo-location.js — timezone → coordinates (instant, zero-popup), NOAA sunrise/sunset,
and the shared low-precision Sun maths used by the other engines. */
import { MIN_PER_DAY } from '../core/units.js';
const RAD = Math.PI / 180, DEG = 180 / Math.PI;
export const mod = (a, n) => ((a % n) + n) % n;
export const toJD = (ms) => ms / 86400000 + 2440587.5;

// Zone → [lat, lon]. Used instantly; GPS only upgrades it if permission was already granted.
const TZ = {
  'Asia/Kolkata':[20.30,85.84],'Asia/Calcutta':[20.30,85.84],'Asia/Dhaka':[23.8,90.4],'Asia/Kathmandu':[27.7,85.3],
  'Asia/Karachi':[24.9,67.0],'Asia/Colombo':[6.9,79.9],'Asia/Dubai':[25.2,55.3],'Asia/Singapore':[1.35,103.8],
  'Asia/Bangkok':[13.75,100.5],'Asia/Jakarta':[-6.2,106.8],'Asia/Shanghai':[31.2,121.5],'Asia/Hong_Kong':[22.3,114.2],
  'Asia/Tokyo':[35.7,139.7],'Asia/Seoul':[37.55,127.0],'Asia/Tehran':[35.7,51.4],'Asia/Jerusalem':[31.8,35.2],
  'Europe/London':[51.5,-0.1],'Europe/Dublin':[53.3,-6.3],'Europe/Paris':[48.85,2.35],'Europe/Berlin':[52.5,13.4],
  'Europe/Madrid':[40.4,-3.7],'Europe/Rome':[41.9,12.5],'Europe/Moscow':[55.75,37.6],'Europe/Istanbul':[41.0,29.0],
  'Africa/Cairo':[30.0,31.2],'Africa/Lagos':[6.5,3.4],'Africa/Nairobi':[-1.3,36.8],'Africa/Johannesburg':[-26.2,28.0],
  'America/New_York':[40.7,-74.0],'America/Chicago':[41.9,-87.6],'America/Denver':[39.7,-105.0],
  'America/Los_Angeles':[34.05,-118.25],'America/Toronto':[43.65,-79.4],'America/Mexico_City':[19.4,-99.1],
  'America/Sao_Paulo':[-23.55,-46.6],'America/Argentina/Buenos_Aires':[-34.6,-58.4],'America/Bogota':[4.7,-74.1],
  'Australia/Sydney':[-33.9,151.2],'Australia/Perth':[-31.95,115.9],'Pacific/Auckland':[-36.85,174.76],'Pacific/Honolulu':[21.3,-157.85],
};

export function tzLocation() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  const hit = TZ[tz];
  // Unknown zone: estimate longitude from the UTC offset (15° per hour), assume 23°N.
  const [lat, lon] = hit || [23.4, -new Date().getTimezoneOffset() / 4];
  return { lat, lon, tz, source: hit ? 'timezone' : 'offset' };
}

export function preciseLocation() {
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
  return new Promise((res) => {
    if (!navigator.geolocation) return res(null);
    navigator.geolocation.getCurrentPosition(
      (p) => res({ lat: p.coords.latitude, lon: p.coords.longitude, tz, source: 'gps' }),
      () => res(null), { timeout: 8000, maximumAge: 3600000 });
  });
}

/** Returns instantly; calls onUpdate(gps) later only if permission was ALREADY granted (no popup). */
export async function initGeo(onUpdate) {
  const loc = tzLocation();
  try {
    const st = await navigator.permissions?.query({ name: 'geolocation' });
    if (st?.state === 'granted') preciseLocation().then((p) => p && onUpdate(p));
  } catch { /* permissions API unavailable — timezone fallback stays */ }
  return loc;
}

/** Apparent solar longitude (tropical, deg), declination (deg), equation of time (min). NOAA / Meeus. */
export function sunCoords(jd) {
  const T = (jd - 2451545) / 36525;
  const L0 = mod(280.46646 + T * (36000.76983 + T * 0.0003032), 360);
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C = Math.sin(M * RAD) * (1.914602 - T * (0.004817 + 0.000014 * T))
          + Math.sin(2 * M * RAD) * (0.019993 - 0.000101 * T) + Math.sin(3 * M * RAD) * 0.000289;
  const om = 125.04 - 1934.136 * T;
  const lambda = mod(L0 + C - 0.00569 - 0.00478 * Math.sin(om * RAD), 360);
  const eps = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + 0.00256 * Math.cos(om * RAD);
  const decl = Math.asin(Math.sin(eps * RAD) * Math.sin(lambda * RAD)) * DEG;
  const y = Math.tan(eps * RAD / 2) ** 2;
  const eqTime = 4 * DEG * (y * Math.sin(2 * L0 * RAD) - 2 * e * Math.sin(M * RAD)
    + 4 * e * y * Math.sin(M * RAD) * Math.cos(2 * L0 * RAD) - 0.5 * y * y * Math.sin(4 * L0 * RAD)
    - 1.25 * e * e * Math.sin(2 * M * RAD));
  return { lambda, decl, eqTime };
}

// Minutes after 0h UTC of the day starting at jd0 when the Sun's upper limb crosses the horizon (−0.833°).
function eventMinutes(jd0, lat, lon, rising) {
  let t = 720 - 4 * lon;
  for (let i = 0; i < 3; i++) {
    const p = sunCoords(jd0 + t / MIN_PER_DAY);
    const c = Math.cos(90.833 * RAD) / (Math.cos(lat * RAD) * Math.cos(p.decl * RAD)) - Math.tan(lat * RAD) * Math.tan(p.decl * RAD);
    if (c < -1 || c > 1) return null; // polar day / night
    const ha = Math.acos(c) * DEG;
    t = 720 - 4 * (lon + (rising ? ha : -ha)) - p.eqTime;
  }
  return t;
}

/** Local Suryodaya before `ms`, the Suryast after it, and the next Suryodaya (all epoch ms). */
export function sunEvents(ms, lat, lon) {
  const base = Math.floor(ms / 86400000) * 86400000;
  const rises = [], sets = [];
  for (let k = -2; k <= 2; k++) {
    const d = base + k * 86400000, jd0 = d / 86400000 + 2440587.5;
    const r = eventMinutes(jd0, lat, lon, true), s = eventMinutes(jd0, lat, lon, false);
    if (r !== null) rises.push(d + r * 60000);
    if (s !== null) sets.push(d + s * 60000);
  }
  let sunrise = rises.filter((x) => x <= ms).pop(), nextSunrise = rises.find((x) => x > ms), polar = false;
  if (sunrise === undefined || nextSunrise === undefined) { // polar fallback: solar noon ± 6h
    polar = true;
    const noon = (d) => d + (720 - 4 * lon) * 60000;
    const n0 = noon(base); sunrise = (ms >= n0 - 6 * 3600e3 ? n0 : noon(base - 86400000)) - 6 * 3600e3;
    nextSunrise = sunrise + 86400000; sets.length = 0; sets.push(sunrise + 12 * 3600e3);
  }
  const sunset = sets.find((x) => x > sunrise && x < nextSunrise) ?? sunrise + 12 * 3600e3;
  return { sunrise, sunset, nextSunrise, polar };
}

export function fmtBadge(loc, ev) {
  const t = new Date(ev.sunrise).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: loc.tz });
  const f = (v, p, n) => `${Math.abs(v).toFixed(2)}°${v >= 0 ? p : n}`;
  const guess = ['timezone', 'offset', 'default'].includes(loc.source) ? ' · TAP TO SET YOUR PLACE' : ''; // position is only an estimate until the user sets it
  return `${f(loc.lat, 'N', 'S')} · ${f(loc.lon, 'E', 'W')} · ${loc.name || loc.tz} · SURYODAYA ${t}${guess}`;
}
