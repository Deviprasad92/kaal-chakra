/* place.js — "Where are you?": the single owner of the observer's place (lat, lon, time zone).
   The user can press GPS, pick a city, or type coordinates; the choice is remembered on this device.
   main.js keeps the live `geo`; this module only loads, saves and edits it, and announces 'aeonara:place'. */

const KEY = 'aeonara.place';
const deviceTz = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
const tzOk = (tz) => { try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return true; } catch (e) { return false; } };
const valid = (p) => !!p && Number.isFinite(p.lat) && Number.isFinite(p.lon) && Math.abs(p.lat) <= 90 && Math.abs(p.lon) <= 180 && typeof p.tz === 'string' && tzOk(p.tz);

// [name, lat, lon, IANA time zone]
export const CITIES = [
  ['Kendrapara', 20.50, 86.42, 'Asia/Kolkata'], ['Bhubaneswar', 20.30, 85.83, 'Asia/Kolkata'], ['Cuttack', 20.46, 85.88, 'Asia/Kolkata'],
  ['Puri', 19.81, 85.83, 'Asia/Kolkata'], ['Paradip', 20.32, 86.61, 'Asia/Kolkata'], ['Balasore', 21.49, 86.93, 'Asia/Kolkata'],
  ['Berhampur', 19.31, 84.79, 'Asia/Kolkata'], ['Gopalpur-on-Sea', 19.26, 84.91, 'Asia/Kolkata'], ['Chandbali', 20.78, 86.73, 'Asia/Kolkata'],
  ['Dhamra', 20.79, 86.98, 'Asia/Kolkata'], ['Konark', 19.89, 86.10, 'Asia/Kolkata'], ['Jajpur', 20.85, 86.33, 'Asia/Kolkata'],
  ['Bhadrak', 21.06, 86.52, 'Asia/Kolkata'], ['Jagatsinghpur', 20.26, 86.17, 'Asia/Kolkata'], ['Sambalpur', 21.47, 83.97, 'Asia/Kolkata'],
  ['Rourkela', 22.26, 84.85, 'Asia/Kolkata'],
  ['Delhi', 28.61, 77.21, 'Asia/Kolkata'], ['Mumbai', 19.08, 72.88, 'Asia/Kolkata'], ['Kolkata', 22.57, 88.36, 'Asia/Kolkata'],
  ['Chennai', 13.08, 80.27, 'Asia/Kolkata'], ['Bengaluru', 12.97, 77.59, 'Asia/Kolkata'], ['Hyderabad', 17.39, 78.49, 'Asia/Kolkata'],
  ['Ahmedabad', 23.02, 72.57, 'Asia/Kolkata'], ['Pune', 18.52, 73.86, 'Asia/Kolkata'], ['Jaipur', 26.91, 75.79, 'Asia/Kolkata'],
  ['Lucknow', 26.85, 80.95, 'Asia/Kolkata'], ['Patna', 25.59, 85.14, 'Asia/Kolkata'], ['Guwahati', 26.14, 91.74, 'Asia/Kolkata'],
  ['Visakhapatnam', 17.69, 83.22, 'Asia/Kolkata'], ['Kochi', 9.93, 76.27, 'Asia/Kolkata'], ['Thiruvananthapuram', 8.52, 76.94, 'Asia/Kolkata'],
  ['Panaji', 15.50, 73.83, 'Asia/Kolkata'], ['Varanasi', 25.32, 83.01, 'Asia/Kolkata'], ['Chandigarh', 30.73, 76.78, 'Asia/Kolkata'],
  ['Srinagar', 34.08, 74.80, 'Asia/Kolkata'], ['Port Blair', 11.62, 92.73, 'Asia/Kolkata'],
  ['Dhaka', 23.81, 90.41, 'Asia/Dhaka'], ['Kathmandu', 27.72, 85.32, 'Asia/Kathmandu'], ['Colombo', 6.93, 79.86, 'Asia/Colombo'],
  ['Karachi', 24.86, 67.01, 'Asia/Karachi'], ['Dubai', 25.20, 55.27, 'Asia/Dubai'], ['Singapore', 1.35, 103.82, 'Asia/Singapore'],
  ['Bangkok', 13.75, 100.50, 'Asia/Bangkok'], ['Jakarta', -6.21, 106.85, 'Asia/Jakarta'], ['Manila', 14.60, 120.98, 'Asia/Manila'],
  ['Shanghai', 31.23, 121.47, 'Asia/Shanghai'], ['Tokyo', 35.68, 139.69, 'Asia/Tokyo'], ['Seoul', 37.57, 126.98, 'Asia/Seoul'],
  ['London', 51.51, -0.13, 'Europe/London'], ['Paris', 48.86, 2.35, 'Europe/Paris'], ['Berlin', 52.52, 13.40, 'Europe/Berlin'],
  ['Stockholm', 59.33, 18.07, 'Europe/Stockholm'], ['Moscow', 55.76, 37.62, 'Europe/Moscow'], ['Istanbul', 41.01, 28.98, 'Europe/Istanbul'],
  ['Reykjavik', 64.15, -21.94, 'Atlantic/Reykjavik'], ['Cairo', 30.04, 31.24, 'Africa/Cairo'], ['Lagos', 6.52, 3.38, 'Africa/Lagos'],
  ['Nairobi', -1.29, 36.82, 'Africa/Nairobi'], ['Johannesburg', -26.20, 28.05, 'Africa/Johannesburg'],
  ['New York', 40.71, -74.01, 'America/New_York'], ['Miami', 25.76, -80.19, 'America/New_York'], ['Chicago', 41.88, -87.63, 'America/Chicago'],
  ['Los Angeles', 34.05, -118.24, 'America/Los_Angeles'], ['Honolulu', 21.31, -157.86, 'Pacific/Honolulu'], ['Mexico City', 19.43, -99.13, 'America/Mexico_City'],
  ['Lima', -12.05, -77.04, 'America/Lima'], ['Sao Paulo', -23.55, -46.63, 'America/Sao_Paulo'], ['Buenos Aires', -34.60, -58.38, 'America/Argentina/Buenos_Aires'],
  ['Sydney', -33.87, 151.21, 'Australia/Sydney'], ['Perth', -31.95, 115.86, 'Australia/Perth'], ['Auckland', -36.85, 174.76, 'Pacific/Auckland'],
];

export function loadPlace() {
  try { const p = JSON.parse(localStorage.getItem(KEY)); if (valid(p)) return p; } catch (e) { /* storage blocked or corrupt: ignore */ }
  return null;
}
const savePlace = (p) => { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) { /* ignore */ } };
const clearPlace = () => { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } };

const SRC = { timezone: 'estimated from your time zone (city centre)', offset: 'rough estimate from your UTC offset', gps: 'your device location', chosen: 'chosen by you', default: 'default' };
const f2 = (v, p, n) => `${Math.abs(v).toFixed(2)}°${v >= 0 ? p : n}`;

const CSS = `
.pl-back{position:fixed;inset:0;z-index:300;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(2,3,8,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.pl-back[hidden]{display:none}
.pl-card{position:relative;width:min(92vw,440px);max-height:90vh;overflow:auto;padding:24px 24px 20px;border-radius:16px;background:var(--glass);border:1px solid var(--line);box-shadow:0 20px 60px rgba(0,0,0,.6)}
.pl-x{position:absolute;top:10px;right:12px;width:32px;height:32px;border-radius:50%;color:var(--dim);font-size:20px;line-height:1}
.pl-x:hover{color:var(--gold)}
.pl-eyebrow{font:400 9px/1 var(--mono);letter-spacing:.22em;text-transform:uppercase;color:var(--cyan);margin-bottom:8px}
.pl-card h2{font:600 26px/1.1 var(--serif);color:var(--gold);margin-bottom:6px}
.pl-sub{color:var(--dim);margin-bottom:14px}
.pl-now{padding:10px 12px;border:1px solid rgba(79,209,197,.22);border-radius:10px;background:rgba(79,209,197,.05);color:var(--ink);margin-bottom:14px;font-variant-numeric:tabular-nums}
.pl-now small{display:block;color:var(--dim);margin-top:2px}
.pl-gps{width:100%;justify-content:center;color:var(--cyan);border-color:rgba(79,209,197,.4)}
.pl-lab{display:block;margin:14px 0 6px;font:400 9px/1 var(--mono);letter-spacing:.2em;text-transform:uppercase;color:var(--faint)}
.pl-in{width:100%;padding:9px 12px;border:1px solid var(--line);border-radius:10px;background:rgba(10,12,20,.6);color:var(--ink);font:400 12px/1.2 var(--mono)}
.pl-in:focus{outline:1px solid var(--gold);outline-offset:2px}
.pl-row{display:grid;grid-template-columns:1fr 1fr auto;gap:8px}
.pl-msg{min-height:18px;margin-top:12px;color:var(--gold)}
.pl-msg.err{color:#ff9b8a}
.pl-reset{margin-top:6px;color:var(--dim);text-decoration:underline;text-underline-offset:3px;font-size:11px}
.pl-reset:hover{color:var(--gold)}
#geo[role="button"]{cursor:pointer}
#geo[role="button"]:hover{border-color:rgba(79,209,197,.6)}
`;

/** getGeo() returns main.js's live place; setGeo(p) replaces it (and must refresh anything cached from it). */
export function initPlace({ getGeo, setGeo }) {
  const style = document.createElement('style'); style.textContent = CSS; document.head.appendChild(style);
  const back = document.createElement('div');
  back.className = 'pl-back'; back.hidden = true;
  back.innerHTML = `<div class="pl-card" role="dialog" aria-modal="true" aria-labelledby="plTitle">
    <button class="pl-x" type="button" aria-label="Close">&times;</button>
    <div class="pl-eyebrow">Place</div>
    <h2 id="plTitle">Where are you?</h2>
    <p class="pl-sub">Sunrise, sunset, the Prahara watches and the tides are worked out for this exact spot.</p>
    <div class="pl-now" id="plNow"></div>
    <button class="btn pl-gps" id="plGps" type="button">Use my location (GPS)</button>
    <label class="pl-lab" for="plCity">Or pick a city</label>
    <input class="pl-in" id="plCity" list="plCities" placeholder="Type a city, e.g. Kendrapara" autocomplete="off">
    <datalist id="plCities">${CITIES.map((c) => `<option value="${c[0]}"></option>`).join('')}</datalist>
    <label class="pl-lab" for="plLat">Or enter coordinates (e.g. 20.50, 86.42)</label>
    <div class="pl-row">
      <input class="pl-in" id="plLat" type="number" step="any" min="-90" max="90" placeholder="Latitude">
      <input class="pl-in" id="plLon" type="number" step="any" min="-180" max="180" placeholder="Longitude">
      <button class="btn" id="plSet" type="button">Apply</button>
    </div>
    <div class="pl-msg" id="plMsg" role="status"></div>
    <button class="pl-reset" id="plReset" type="button">Reset to automatic</button>
  </div>`;
  document.body.appendChild(back);
  const $ = (id) => back.querySelector('#' + id);
  const say = (t, err) => { const m = $('plMsg'); m.textContent = t; m.classList.toggle('err', !!err); };

  const paintNow = () => {
    const g = getGeo(); if (!g) return;
    $('plNow').innerHTML = `<b>${g.name || 'Automatic'}</b> · ${f2(g.lat, 'N', 'S')} · ${f2(g.lon, 'E', 'W')}<small>${g.tz} · ${SRC[g.source] || g.source}</small>`;
  };
  const open = () => { paintNow(); say(''); back.hidden = false; $('plGps').focus(); };
  const close = () => { back.hidden = true; };

  function apply(p) {
    if (!valid(p)) { say('That place is not valid.', true); return; }
    savePlace(p); setGeo(p);
    window.dispatchEvent(new CustomEvent('aeonara:place', { detail: p }));
    paintNow(); say(`Showing ${p.name}.`);
    setTimeout(close, 700);
  }

  $('plGps').onclick = () => {
    if (!navigator.geolocation) { say('This browser cannot share a location. Pick a city instead.', true); return; }
    say('Locating…');
    navigator.geolocation.getCurrentPosition(
      (pos) => apply({ name: 'My location', lat: pos.coords.latitude, lon: pos.coords.longitude, tz: deviceTz(), source: 'gps' }),
      (err) => say(err.code === 1 ? 'Location permission was denied. Allow it in your browser site settings, or pick a city below.'
        : err.code === 3 ? 'Locating took too long. Try again, or pick a city below.' : 'Your location is not available right now. Pick a city below.', true),
      { timeout: 10000, maximumAge: 0 });
  };

  const pickCity = () => {
    const q = $('plCity').value.trim().toLowerCase(); if (!q) return;
    const hit = CITIES.find((c) => c[0].toLowerCase() === q) || (CITIES.filter((c) => c[0].toLowerCase().startsWith(q)).length === 1 ? CITIES.find((c) => c[0].toLowerCase().startsWith(q)) : null);
    if (!hit) { say('That city is not in the list yet. Use GPS or enter coordinates.', true); return; }
    apply({ name: hit[0], lat: hit[1], lon: hit[2], tz: hit[3], source: 'chosen' });
  };
  $('plCity').onchange = pickCity;
  $('plCity').onkeydown = (e) => { if (e.key === 'Enter') pickCity(); };

  $('plSet').onclick = () => {
    const lat = parseFloat($('plLat').value), lon = parseFloat($('plLon').value);
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) { say('Latitude must be -90 to 90 and longitude -180 to 180.', true); return; }
    apply({ name: 'Custom point', lat, lon, tz: deviceTz(), source: 'chosen' });
  };

  $('plReset').onclick = () => { clearPlace(); location.reload(); };
  back.querySelector('.pl-x').onclick = close;
  back.addEventListener('click', (e) => { if (e.target === back) close(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !back.hidden) close(); });

  const badge = document.getElementById('geo');
  if (badge) {
    badge.setAttribute('role', 'button'); badge.tabIndex = 0;
    badge.title = 'Location, time zone and local sunrise. Click to change your place.';
    badge.addEventListener('click', open);
    badge.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  }
  return { open, close };
}
