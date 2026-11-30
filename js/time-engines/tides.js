/* tides.js — the tide engine. Pure data: no DOM, no mode, no Vedic names (the panel decides what to call things).
   1. Model data: Open-Meteo marine `sea_level_height_msl` (a ~8 km ocean model; coastal accuracy is limited, so it is labelled).
   2. Fallback: an astronomical estimate from our own Moon and Sun (equilibrium tide). It gets the rhythm, the spring/neap
      swing and the Moon's pull right, but not the local coastal delay or range, so it is labelled "estimate" and the panel
      must not present its height as a harbour table.
   Cache: model data is kept 3 h; after a failed fetch the estimate is used and the model is retried after 10 min. */
import { mod, toJD } from './geo-location.js';
import { moonPosition, sunPosition, hourAngle } from './moon-orbit.js';
const RAD = Math.PI / 180;

const STEP_MS = 10 * 60000;                 // curve resolution
const OK_TTL = 3 * 3600e3, FAIL_TTL = 10 * 60e3, FETCH_TIMEOUT = 8000;
const EARTH_R_KM = 6371.0088, MOON_Q = 1 / 81.30057, SUN_Q = 332946.05, LOVE = 0.69; // LOVE = 1 + k2 − h2 (elastic Earth)

// ---------- astronomical estimate (equilibrium tide) ----------
const bodyLevel = (q, distKm, cosPsi) => LOVE * q * (EARTH_R_KM ** 4 / distKm ** 3) * 1000 * (3 * cosPsi * cosPsi - 1) / 2; // metres

/** Equilibrium tide height (m) at a place and instant, split into its Moon and Sun parts. */
export function equilibriumLevel(jd, lat, lon) {
  const m = moonPosition(jd), s = sunPosition(jd), sp = Math.sin(lat * RAD), cp = Math.cos(lat * RAD);
  const cosPsi = (dec, H) => sp * Math.sin(dec * RAD) + cp * Math.cos(dec * RAD) * Math.cos(H * RAD);
  const moon = bodyLevel(MOON_Q, m.distKm, cosPsi(m.dec, hourAngle(jd, lon, m.ra)));
  const sun = bodyLevel(SUN_Q, s.distKm, cosPsi(s.dec, hourAngle(jd, lon, s.ra)));
  return { moon, sun, total: moon + sun };
}

// ---------- series helpers ----------
/** Highs and lows of a uniformly sampled series (parabolic refinement). */
export function findExtremes(startMs, stepMs, h) {
  const out = [];
  for (let i = 1; i < h.length - 1; i++) {
    const a = h[i - 1], b = h[i], c = h[i + 1], hi = b > a && b >= c, lo = b < a && b <= c;
    if (!hi && !lo) continue;
    const den = a - 2 * b + c, off = den === 0 ? 0 : 0.5 * (a - c) / den;
    out.push({ ms: startMs + (i + off) * stepMs, level: b - 0.25 * (a - c) * off, type: hi ? 'high' : 'low' });
  }
  return out;
}
/** Catmull-Rom resample of hourly points (ts ascending, uniform) onto stepMs from startMs. */
function resample(ts, hs, startMs, n) {
  const dt = ts[1] - ts[0], out = new Array(n);
  for (let k = 0; k < n; k++) {
    const x = (startMs + k * STEP_MS - ts[0]) / dt, i = Math.min(hs.length - 2, Math.max(0, Math.floor(x))), u = x - i;
    const p0 = hs[Math.max(0, i - 1)], p1 = hs[i], p2 = hs[i + 1], p3 = hs[Math.min(hs.length - 1, i + 2)];
    out[k] = 0.5 * ((2 * p1) + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u ** 3);
  }
  return out;
}
const pack = (source, label, note, startMs, levels) => ({
  source, sourceLabel: label, note, startMs, stepMs: STEP_MS, levels,
  endMs: startMs + (levels.length - 1) * STEP_MS, extremes: findExtremes(startMs, STEP_MS, levels),
  min: Math.min(...levels), max: Math.max(...levels),
});

/** Synchronous astronomical estimate for any date. */
export function estimateTides(lat, lon, startMs, hours = 48, note = 'Astronomical estimate from the Moon and Sun. Shows the rhythm, not the local harbour timing or range.') {
  const n = Math.round(hours * 3600e3 / STEP_MS) + 1, lv = new Array(n);
  for (let k = 0; k < n; k++) lv[k] = equilibriumLevel(toJD(startMs + k * STEP_MS), lat, lon).total;
  return pack('estimate', 'Astronomical estimate', note, startMs, lv);
}

// ---------- model data (Open-Meteo) with cache ----------
const raw = new Map(); // "lat,lon" (0.1°) -> { ts, hs, at, retryAt, pending }
async function loadModel(lat, lon, nowMs, fetchFn) {
  const key = `${lat.toFixed(1)},${lon.toFixed(1)}`;
  let e = raw.get(key);
  if (e?.pending) return e.pending;
  if (e?.hs && nowMs - e.at < OK_TTL) return e;                 // fresh data
  if (e && !e.hs && nowMs < e.retryAt) return e;                // failed lately: do not hammer, retry later
  const old = e?.hs ? e : null;
  const pending = (async () => {
    try {
      if (!fetchFn) throw new Error('no fetch');
      const url = `https://marine-api.open-meteo.com/v1/marine?latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}&hourly=sea_level_height_msl&timeformat=unixtime&past_days=2&forecast_days=4`;
      const ctl = typeof AbortController !== 'undefined' ? new AbortController() : null, timer = ctl && setTimeout(() => ctl.abort(), FETCH_TIMEOUT);
      let res; try { res = await fetchFn(url, ctl ? { signal: ctl.signal } : undefined); } finally { if (timer) clearTimeout(timer); }
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const j = await res.json(), t = j?.hourly?.time, v = j?.hourly?.sea_level_height_msl;
      if (!Array.isArray(t) || !Array.isArray(v) || t.length < 24 || t.length !== v.length) throw new Error('no data');
      const ts = t.map((x) => x * 1000), step = ts[1] - ts[0];
      if (!(step > 0) || ts.some((x, i) => i && Math.abs(x - ts[i - 1] - step) > 1)) throw new Error('uneven time steps');
      return { ts, hs: v.map((x) => (Number.isFinite(x) ? x : null)), at: nowMs, retryAt: 0 };
    } catch (err) {
      return old ? { ...old, retryAt: nowMs + FAIL_TTL } : { ts: null, hs: null, at: nowMs, retryAt: nowMs + FAIL_TTL, error: String(err && err.message || err) };
    }
  })();
  raw.set(key, { ...(e || {}), pending });
  const done = await pending; raw.set(key, done); return done;
}

/** Fill gaps by linear interpolation; null when too much is missing. */
function fillGaps(hs, i0, i1) {
  const seg = hs.slice(i0, i1 + 1), bad = seg.filter((x) => x === null).length;
  if (bad > seg.length * 0.1 || seg[0] === null && seg[seg.length - 1] === null) return null;
  const out = seg.slice();
  for (let i = 0; i < out.length; i++) if (out[i] === null) {
    let a = i - 1, b = i + 1; while (a >= 0 && out[a] === null) a--; while (b < out.length && out[b] === null) b++;
    out[i] = a < 0 ? out[b] : b >= out.length ? out[a] : out[a] + (out[b] - out[a]) * (i - a) / (b - a);
  }
  return out;
}

/**
 * Tide curve for [startMs, startMs + hours]. Uses model data near the present when it is valid, else the estimate.
 * Always resolves (never throws). opts: { nowMs, fetchFn, estimateOnly }.
 */
export async function getTides(lat, lon, startMs, hours = 48, opts = {}) {
  const nowMs = opts.nowMs ?? Date.now(), fetchFn = opts.fetchFn ?? (typeof fetch === 'function' ? fetch.bind(globalThis) : null);
  const endMs = startMs + hours * 3600e3;
  if (opts.estimateOnly || Math.abs(startMs - nowMs) > 2.5 * 86400e3) {
    return estimateTides(lat, lon, startMs, hours, 'Astronomical estimate. Model data only covers days close to now.');
  }
  const m = await loadModel(lat, lon, nowMs, fetchFn);
  if (m.hs && m.ts[0] <= startMs && m.ts[m.ts.length - 1] >= endMs) {
    const step = m.ts[1] - m.ts[0], i0 = Math.max(0, Math.floor((startMs - m.ts[0]) / step) - 1), i1 = Math.min(m.hs.length - 1, Math.ceil((endMs - m.ts[0]) / step) + 1);
    const seg = fillGaps(m.hs, i0, i1);
    if (seg) {
      const n = Math.round(hours * 3600e3 / STEP_MS) + 1, lv = resample(m.ts.slice(i0, i1 + 1), seg, startMs, n);
      const r = pack('model', 'Open-Meteo marine model', 'Ocean model data (~8 km grid). Coastal accuracy is limited: check a local tide table before sailing or fishing.', startMs, lv);
      if (r.max - r.min >= 0.1) return r; // a flat or tiny range means a land cell or no tide signal here
    }
  }
  const why = m.hs ? 'Model data does not cover this place and time.' : 'Model data is unavailable right now (retrying shortly).';
  return estimateTides(lat, lon, startMs, hours, `Astronomical estimate. ${why} Shows the rhythm, not the local harbour timing or range.`);
}

// ---------- reading a curve ----------
/** Level (m) at an instant, linearly interpolated. */
export function levelAt(r, ms) {
  const x = (ms - r.startMs) / r.stepMs; if (x < 0 || x > r.levels.length - 1) return null;
  const i = Math.min(r.levels.length - 2, Math.floor(x)); return r.levels[i] + (r.levels[i + 1] - r.levels[i]) * (x - i);
}
/** Rising or falling now, and the previous and next high/low. */
export function tideNow(r, ms) {
  const prev = [...r.extremes].reverse().find((e) => e.ms <= ms) || null, next = r.extremes.find((e) => e.ms > ms) || null;
  const ref = next || prev;
  return { level: levelAt(r, ms), state: next ? (next.type === 'high' ? 'Rising' : 'Falling') : prev ? (prev.type === 'high' ? 'Falling' : 'Rising') : '—', prev, next, ref };
}

// ---------- the Moon's side of the story (plain English only) ----------
const PHASES = ['New Moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full Moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
const MEAN_MOON_KM = 384400;
export function moonTideInfo(ms) {
  const jd = toJD(ms), m = moonPosition(jd), s = sunPosition(jd), elong = mod(m.lon - s.lon, 360);
  const spring = (1 + Math.cos(2 * elong * RAD)) / 2;           // 1 at New/Full Moon, 0 at the quarters
  const near = m.distKm < 363000, far = m.distKm > 400000;
  return {
    elong, illumination: (1 - Math.cos(elong * RAD)) / 2, phase: PHASES[Math.floor(mod(elong + 22.5, 360) / 45)],
    spring, swing: spring > 0.8 ? 'Spring tides' : spring < 0.2 ? 'Neap tides' : spring >= 0.5 ? 'Tides building to spring' : 'Tides easing to neap',
    distKm: m.distKm, distance: near ? 'Near perigee (closest to Earth)' : far ? 'Near apogee (farthest from Earth)' : 'Mid distance',
    pull: (MEAN_MOON_KM / m.distKm) ** 3,                         // 1.00 = the Moon's average tidal pull
    declination: m.dec,
  };
}
