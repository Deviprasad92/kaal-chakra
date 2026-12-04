/* main.js — the clock bus. Holds simulated time, runs every engine, feeds the HUD and the astrolabe. */
import { initGeo, sunEvents, toJD, fmtBadge } from './time-engines/geo-location.js';
import { microTime } from './time-engines/micro-time.js';
import { lunarState, VAARS } from './time-engines/lunar-stellar.js';
import { solarState, grahas } from './time-engines/solar-divine.js';
import { moonPosition } from './time-engines/moon-orbit.js';
import { getTides, tideNow, moonTideInfo } from './time-engines/tides.js';
import { cosmicState, fmtBig, sci, BRAHMA_LIFE, BRAHMA_AGE_YEARS } from './time-engines/cosmic-yugas.js';
import { DANDA_S, GHADI_S, PRAHARA_S, PRAHARA_PER_DAY, LITA_PER_DANDA, LITA_PER_DAY, DANDA_PER_DAY, GHADI_PER_DAY } from './core/units.js';
import { MANUS, LAWS, AVATARS } from './data/cosmic-codex.js';
import { initMode, getMode } from './core/mode.js';
import { T, initTerms } from './core/terms.js';
import { initPlace, loadPlace } from './core/place.js';
import { localMidnight, weekdayIn } from './core/civil-time.js';
import { initAstrolabe } from './visuals/astrolabe-canvas.js';
import { initCodexInspector } from './visuals/codex-inspector.js';
import { initHistoryView } from './visuals/history-view.js';
import { simulatePralaya } from './visuals/pralaya-fx.js';
import { ResonanceAudio } from './audio/resonance-audio.js';

const $ = (id) => document.getElementById(id);
const set = (id, v) => { const e = $(id); if (e && e.textContent !== v) e.textContent = v; };
const MAX_MS = 8.64e15 - 1e9;
const hm = (ms) => new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: geo.tz });

const GRAHA_RGB = { Surya: '226,192,125', Chandra: '220,230,255', Mangala: '255,120,100', Budha: '79,209,197', Brihaspati: '255,214,140', Shukra: '255,240,200', Shani: '124,92,255', Rahu: '150,150,170', Ketu: '120,120,140' };
const sim = { ms: Date.now(), live: true, speed: 1, cosmicYears: 0 };
let geo = null, ev = null, snap = null, micro = null, lastBreath = '', selManu = 6, busy = false;
let tideCurve = null, tideKey = '', tideBusy = false;
const audio = new ResonanceAudio();
audio.preloadIntro(); // loads the intro voice early so its length is known at the Enter tap

// ---------- geo ----------
const savedPlace = loadPlace(); // a place the user chose or shared earlier on this device
initGeo((p) => { if (geo.source !== 'chosen') { geo = { ...p, name: 'My location' }; ev = null; } }).then((g) => { if (geo.source === 'default') { geo = g; ev = null; } });
geo = savedPlace || geo || { lat: 20.3, lon: 85.84, tz: 'UTC', source: 'default' };
initPlace({ getGeo: () => geo, setGeo: (p) => { geo = p; ev = null; } });

// ---------- astrolabe ----------
const deepInspector = initCodexInspector();
let historyView = null; // created right after the astrolabe, the wheel calls it when a history node is clicked
const astro = initAstrolabe(
  $('astrolabe'),
  () => snap && micro ? { ...snap, ...micro } : null,
  $('tip'),
  (idx) => {
    selManu = idx;
    drawManus();
    $('dock').classList.add('open');
    $('dockToggle').textContent = T('Manvantaras') + ' ▴';
  },
  (target) => {
    const currentSnap = snap && micro ? { ...snap, ...micro } : null;
    if (target.kind === 'ring') deepInspector.inspectRing(target.index, currentSnap);
    else deepInspector.inspectNode(target.node, currentSnap);
  },
  (node, inHistory) => { if (historyView) historyView.onNode(node, inHistory); }
);
historyView = initHistoryView(astro);
// Enter gate: browsers allow sound only after a tap, so the welcome voice and the opening journey start here
const gate = $('enter');
const begin = () => {
  if (!gate || gate.classList.contains('gone')) return;
  gate.classList.add('gone');
  setTimeout(() => gate.remove(), 900);
  const dur = audio.playIntro(); // seconds of voice, or 0 when only the short fallback plays
  const introMs = dur > 0 ? Math.max(6000, (dur - 4.0) * 1000 / 0.895) : 0; // rings finish about when the speech finishes (the last ~2.8 s of the file is echo tail)
  const hudAt = dur > 0 ? (dur - 2.8) * 1000 : 2600; // the HUD starts to rise only after the wheel is complete
  try { astro.replay(introMs); } catch (e) { /* the journey keeps its own start */ }
  const skip = document.createElement('button'); // small "Skip intro" button, visible only while the intro plays
  skip.id = 'skipIntro'; skip.type = 'button'; skip.textContent = 'Skip intro';
  document.body.appendChild(skip);
  setTimeout(() => skip.classList.add('show'), 1200);
  const revealHud = () => {
    skip.disabled = true; skip.classList.remove('show'); setTimeout(() => skip.remove(), 1300);
    document.body.classList.add('revealing'); document.body.classList.remove('opening');
    setTimeout(() => document.body.classList.remove('revealing'), 5000);
  };
  const hudTimer = setTimeout(revealHud, hudAt); // wheel completes first, then the HUD panels rise one after another
  skip.addEventListener('click', () => { clearTimeout(hudTimer); audio.stopIntro(); astro.skipIntro(); revealHud(); }); document.body.classList.remove('opening'); setTimeout(() => document.body.classList.remove('revealing'), 5000); }, hudAt); // wheel completes first, then the HUD panels rise one after another
};
if (gate) $('enterBtn').addEventListener('click', begin); else begin();

// ---------- UI wiring ----------
$('sound').onclick = async () => { const on = await audio.toggle(); $('sound').textContent = `Sound: ${on ? 'On' : 'Off'}`; $('sound').setAttribute('aria-pressed', String(on)); };
document.querySelectorAll('[data-zoom]').forEach((b) => b.onclick = () => astro.zoomBy(b.dataset.zoom === 'in' ? 1.5 : 1 / 1.5));
$('dockToggle').onclick = () => { const o = $('dock').classList.toggle('open'); $('dockToggle').textContent = T('Manvantaras') + (o ? ' ▴' : ' ▾'); };
$('codexBtn').onclick = () => { $('codex').hidden = false; };
initMode(); initTerms();
const modeTitles = () => {
  const isSci = getMode() === 'science';
  $('prahara').parentElement.title = isSci ? 'Time between local sunrise and local sunset' : 'Day and night are each split into 4 watches by the real sunrise and sunset';
  $('praharaN').parentElement.title = isSci ? 'Fixed 3-hour watches (450 Lita) counted from local midnight' : 'Fixed grid: 8 watches of exactly 3 hours (450 Lita) counted from sunrise';
};
const dockLabel = () => { $('dockToggle').textContent = T('Manvantaras') + ($('dock').classList.contains('open') ? ' ▴' : ' ▾'); }; window.addEventListener('aeonara:mode', () => { modeTitles(); dockLabel(); }); modeTitles(); dockLabel();
$('codexClose').onclick = () => { $('codex').hidden = true; };
document.querySelectorAll('[data-focus]').forEach((b) => b.onclick = () => {
  astro.setFocus(b.dataset.focus); document.querySelectorAll('[data-focus]').forEach((x) => x.classList.toggle('on', x === b));
});
document.querySelectorAll('[data-warp]').forEach((b) => b.onclick = () => {
  document.querySelectorAll('[data-warp]').forEach((x) => x.classList.toggle('on', x === b));
  const v = b.dataset.warp; sim.cosmicYears = 0;
  if (v === '1') { sim.live = true; sim.speed = 1; sim.ms = Date.now(); }
  else if (v === 'cosmic') { sim.live = true; sim.speed = 'cosmic'; sim.cosmicYears = 1e4; }
  else { sim.live = false; sim.speed = +v; }
});
$('picker').onchange = (e) => { const t = new Date(e.target.value).getTime(); if (!isNaN(t)) { sim.ms = t; sim.live = false; sim.speed = 1; document.querySelectorAll('[data-warp]').forEach((x) => x.classList.remove('on')); } };
$('pralayaBtn').onclick = () => runPralaya();
// keep the side panels above the dock, even when the Manvantara drawer opens
new ResizeObserver(() => document.documentElement.style.setProperty('--dock-h', $('dock').offsetHeight + 'px')).observe($('dock'));

LAWS.forEach((l, i) => $('laws').insertAdjacentHTML('beforeend', `<div class="law"><b>${i + 1}. ${l.n}</b><p>${l.body || 'To be inscribed.'}</p></div>`));
AVATARS.forEach(([n, d]) => $('avatars').insertAdjacentHTML('beforeend', `<li><b>${n}</b> — ${d}</li>`));
MANUS.forEach((m, i) => { const b = document.createElement('button'); b.textContent = `${i + 1}. ${m.n}`; b.onclick = () => { selManu = i; drawManus(); };
  b.dataset.i = i; $('manus').appendChild(b); });
function drawManus() {
  document.querySelectorAll('#manus button').forEach((b) => { const i = +b.dataset.i; b.className = (i === selManu ? 'sel ' : '') + (MANUS[i].current ? 'now' : ''); });
  const m = MANUS[selManu];
  $('inspector').innerHTML = `<b>${m.n}</b>${m.current ? ' — current reign' : m.next ? ' — next reign' : ''}<br>Indra: <b>${m.indra}</b> · Saptarishis: <b>${m.rishis.join(', ') || 'to be filled'}</b>${m.verified ? '' : ' <i>(unverified)</i>'}`;
}
drawManus();

async function runPralaya() {
  if (busy) return; busy = true; audio.fade(false);
  await simulatePralaya({ onRebirth: () => { sim.live = true; sim.speed = 1; sim.cosmicYears = 0; sim.ms = Date.now(); audio.fade(true); astro.replay(); } });
  document.querySelectorAll('[data-warp]').forEach((x) => x.classList.toggle('on', x.dataset.warp === '1'));
  busy = false;
}

// ---------- engines → snapshot ----------
function compute() {
  const jd = toJD(sim.ms);
  if (!ev || sim.ms < ev.sunrise || sim.ms >= ev.nextSunrise) ev = sunEvents(sim.ms, geo.lat, geo.lon);
  const isSci = getMode() === 'science';
  const anchor = isSci ? localMidnight(sim.ms, geo.tz) : ev.sunrise; // Vedic day starts at Suryodaya, Science day at local midnight
  micro = microTime(sim.ms, ev, anchor);
  const lunar = lunarState(jd, ev.sunrise), solar = solarState(jd), gr = grahas(jd);
  const moonOrb = moonPosition(jd), moonTide = moonTideInfo(sim.ms);
  const tKey = `${geo.lat.toFixed(2)},${geo.lon.toFixed(2)},${Math.floor(sim.ms / 10800000)}`;
  if (!tideBusy && tKey !== tideKey) {
    tideBusy = true;
    tideKey = tKey;
    getTides(geo.lat, geo.lon, sim.ms - 6 * 3600e3, 36, { nowMs: Date.now() })
      .then((res) => { tideCurve = res; })
      .finally(() => { tideBusy = false; });
  }
  const tideLive = tideCurve ? tideNow(tideCurve, sim.ms) : null;
  lunar.vaar = VAARS[weekdayIn(isSci ? sim.ms : ev.sunrise, geo.tz)]; // Vedic Vaar turns at sunrise, civil weekday at midnight
  const cos = cosmicState(jd, BigInt(Math.floor(sim.cosmicYears)));
  const sIn = micro.sinceSunrise, Lc = cos.loc, man = Lc.kind === 'manu';
  // live progress (0..1) of every time slab, Lita → Brahma's life; index 11 is the zodiac band (no progress)
  const f = [micro.breathFrac, (sIn % DANDA_S) / DANDA_S, (sIn % GHADI_S) / GHADI_S, (sIn % PRAHARA_S) / PRAHARA_S, micro.dayFrac,
    (lunar.elong % 12) / 12, (lunar.elong % 180) / 180, lunar.elong / 360, solar.rituFrac, solar.ayanaFrac, solar.varshaFrac, null,
    man ? Lc.yuga.frac : 0, man ? Lc.chaturFrac : 0, man ? Lc.manuFrac : 0, cos.kalpaFrac, cos.lifeFrac];
  snap = { ...lunar, ...solar, grahas: gr, moonOrb, moonTide, tideLive, tideCurve, cos, f, yugaName: man ? Lc.yuga.name : 'Kali', manuIndex: Lc.index ?? -1, lifeFrac: cos.lifeFrac };
}
function paintHUD() {
  if (!snap) return; const m = micro, s = snap, c = s.cos, k = c.kali;
  set('geo', fmtBadge(geo, ev));
  set('phase', T(m.breath)); set('litaSec', `${m.breathT.toFixed(1)}s / 24s`);
  set('lita', `${m.lita} / ${LITA_PER_DANDA}  ·  ${m.litaOfDay} / ${LITA_PER_DAY}`); set('danda', `${m.danda} / ${DANDA_PER_DAY}`); set('ghadi', `${m.ghadi} / ${GHADI_PER_DAY}`);
  if (getMode() === 'science') {
    const dl = Math.round((ev.sunset - ev.sunrise) / 60000);
    set('lblP1', 'Daylight'); set('prahara', `${Math.floor(dl / 60)} h ${String(dl % 60).padStart(2, '0')} min`);
    set('lblP2', '3 h watch'); set('capDayR', 'Midnight → Midnight');
  } else {
    set('lblP1', 'Prahara · actual'); set('prahara', `${m.prahara.name} (${m.prahara.n}/${PRAHARA_PER_DAY})`);
    set('lblP2', 'Prahara · 3 h'); set('capDayR', 'Sunrise → Sunrise');
  }
  set('praharaN', `${m.praharaNominal} / ${PRAHARA_PER_DAY}`);
  set('rise', hm(ev.sunrise)); set('set', hm(ev.sunset));
  $('dayBar').style.width = (m.dayFrac * 100).toFixed(2) + '%'; $('breathBar').style.width = (m.breathFrac * 100).toFixed(1) + '%';
  set('vaar', T(s.vaar)); set('tithi', `${T(s.paksha)} ${T(s.tithi)} (${s.tithiNo})`); set('karana', getMode() === 'science' ? `${s.karanaNo} / 60` : `${s.karana} (${s.karanaNo}/60)`);
  set('nak', `${T(s.nakshatra)} · ${getMode() === 'science' ? 'quarter' : 'pada'} ${s.pada}`); set('rashi', `${T(s.rashi)} ${s.deg.toFixed(1)}°`);
  set('ritu', T(s.ritu)); set('ayana', `${T(s.ayana)} · ${T(s.devaPhase)}`); $('ayanaBar').style.width = (s.ayanaFrac * 100).toFixed(1) + '%';
  const grahasEl = $('grahas');
  if (grahasEl) {
    const nextGrahasHtml = s.grahas
      .map((g) => `<li style="color:rgb(${GRAHA_RGB[g.name] || '200,200,220'})"><i style="background:currentColor"></i><span style="color:var(--dim)">${T(g.name)}</span><b>${T(g.rashi)} ${g.deg.toFixed(1)}°</b></li>`)
      .join('');
    if (grahasEl.innerHTML !== nextGrahasHtml) grahasEl.innerHTML = nextGrahasHtml;
  }
  let tideBox = $('tideTelemetry');
  if (!tideBox && $('grahas')?.parentElement) {
    tideBox = document.createElement('div');
    tideBox.id = 'tideTelemetry';
    tideBox.style.cssText = 'margin-top:10px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.08);font-size:10.5px;line-height:1.6;color:var(--dim);';
    $('grahas').parentElement.appendChild(tideBox);
  }
  if (tideBox && s.moonTide) {
    const mt = s.moonTide;
    const tl = s.tideLive;
    const nextStr = tl?.next ? `${tl.next.type === 'high' ? 'High' : 'Low'} @ ${hm(tl.next.ms)}` : 'Syncing...';
    const nextTideHtml = `<div style="display:flex;justify-content:space-between"><span>Moon Dist</span><b style="color:#dedbd0">${Math.round(mt.distKm).toLocaleString('en-US')} km (${mt.pull.toFixed(2)}×)</b></div><div style="display:flex;justify-content:space-between"><span>Tidal Cycle</span><b style="color:#4fd1c5">${mt.swing}</b></div><div style="display:flex;justify-content:space-between"><span>Ocean Tide</span><b style="color:#e2c07d">${tl ? `${tl.state} · ${nextStr}` : 'Estimating...'}</b></div>`;
    if (tideBox.innerHTML !== nextTideHtml) tideBox.innerHTML = nextTideHtml;
  }
  set('kaliEl', `${Math.floor(k.years).toLocaleString('en-US')} yrs`); set('kaliDays', `${Math.floor(k.days).toLocaleString('en-US')} days`);
  set('kaliRem', `${Math.floor(k.remainingYears).toLocaleString('en-US')} yrs`); set('kaliSec', `${Math.floor(k.seconds).toLocaleString('en-US')} s elapsed`);
  const L = c.loc;
  set('manu', L.kind === 'manu' ? (getMode() === 'science' ? `Cycle ${L.index + 1}` : `${L.index + 1}. ${L.manu.n}`) : T(c.isDay ? 'Sandhi' : 'Brahma Night'));
  set('chatur', L.kind === 'manu' ? `${T('Chatur-Yuga')} ${L.chaturInManu}/71 · ${getMode() === 'science' ? T(L.yuga.name) : L.yuga.name + ' Yuga'}` : '—');
  set('pralayaIn', `${sci(c.remaining > 0n ? c.remaining : 0n)} yrs`); set('brahmaYear', `${T('Brahma year')} ${fmtBig(c.brahmaYear)} of ${fmtBig(BRAHMA_AGE_YEARS)}`);
  document.querySelectorAll('#manus button').forEach((b) => b.classList.toggle('now', +b.dataset.i === s.manuIndex));
  if (c.pralaya && !busy) runPralaya();
}

// ---------- main loop ----------
let last = performance.now(), hudAt = 0;
function loop(t) {
  const dt = Math.min(0.1, (t - last) / 1000); last = t;
  if (sim.speed === 'cosmic') { sim.cosmicYears = Math.min(Number(BRAHMA_LIFE) * 1.01, Math.max(1e4, sim.cosmicYears) * Math.exp(dt * 1.4)); sim.ms = Date.now(); }
  else if (sim.live) sim.ms = Date.now();
  else sim.ms = Math.max(-MAX_MS, Math.min(MAX_MS, sim.ms + dt * 1000 * sim.speed));
  compute();
  document.documentElement.style.setProperty('--breath', micro.breathLevel.toFixed(3));
  if (micro.breath === 'Puraka' && lastBreath !== 'Puraka') audio.chime();
  lastBreath = micro.breath;
  if (t - hudAt > 150) { hudAt = t; paintHUD(); }
  if (!document.hidden) requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) { last = performance.now(); requestAnimationFrame(loop); }
});
requestAnimationFrame(loop);
