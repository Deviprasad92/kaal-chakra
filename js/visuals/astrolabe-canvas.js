/* astrolabe-canvas.js — the Time-Slab Ladder.
   17 concentric rings, centre → edge: the Lita breath → ... → Brahma's whole life. Each ring shows its live progress,
   so the entire creation sits inside one loop that closes back into a single Lita. Wheel / pinch / buttons zoom; hover or click a ring or node to inspect. */
import { MANUS } from '../data/cosmic-codex.js';
import { NAKSHATRAS } from '../time-engines/lunar-stellar.js';
import { RASHIS } from '../time-engines/solar-divine.js';
import { BRAHMA_LIFE, BRAHMA_AGE_YEARS, sci, fmtBig } from '../core/cosmic-constants.js';
import { T } from '../core/terms.js';
import { isVedic } from '../core/mode.js';
import { createHistoryLayer } from './history-layer.js';
import { LITA_S, DANDA_S, GHADI_S, PRAHARA_S, DAY_S, LITA_PER_DANDA, LITA_PER_DAY, GHADI_PER_DAY, DANDA_PER_GHADI, DANDA_PER_PRAHARA, LITA_PER_PRAHARA, PRAHARA_PER_DAY, BREATH_PHASE_S, fmtSpan, fmtInt } from '../core/units.js';

const TAU = Math.PI * 2, N = 17;
const COL = Array.of('79,209,197', '226,192,125', '124,92,255'); // micro · sky · cosmic
const VCOL = Array.of('255,232,170', '226,192,125', '214,150,72'); // Vedic mode: pale gold · gold · deep amber
const SIGNS = '♈♉♊♋♌♍♎♏♐♑♒♓'; // the twelve rashi symbols, Mesha to Meena
const YSPAN = { Satya: '1,728,000 yrs', Treta: '1,296,000 yrs', Dwapara: '864,000 yrs', Kali: '432,000 yrs' };
const GRAHA = { Surya: '226,192,125', Chandra: '220,230,255', Mangala: '255,120,100', Budha: '79,209,197', Brihaspati: '255,214,140', Shukra: '255,240,200', Shani: '124,92,255', Rahu: '150,150,170', Ketu: '120,120,140' };
const GRAHA_SYM = { Surya: '☉', Chandra: '☽', Mangala: '♂', Budha: '☿', Brihaspati: '♃', Shukra: '♀', Shani: '♄', Rahu: '☊', Ketu: '☋' };

// Golden dust for the Rashi belt: fixed positions, so nothing is random per frame
const fr = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
const DUST = Array.from({ length: 600 }, (_, i) => ({ a: fr(i + 1) * TAU, o: fr(i + 7.3) * 2 - 1, sp: 0.004 + fr(i + 3.1) * 0.01, s: 0.8 + fr(i + 5.7) * fr(i + 5.7) * 1.8, ph: fr(i + 9.9) * TAU, tw: 0.8 + fr(i + 2.2) * 2.4, k: Math.floor(fr(i + 4.4) * 3) }));

// g: 0 micro, 1 sky, 2 cosmic
const RINGS = [
  { n: 'Lita', s: fmtSpan(LITA_S), g: 0, d: `One yogic breath: Puraka, Kumbhaka, Rechaka, ${BREATH_PHASE_S} s each. ${fmtInt(LITA_PER_DAY)} Litas make a day.` },
  { n: 'Danda', s: fmtSpan(DANDA_S), g: 0, d: `${LITA_PER_DANDA} Litas.` },
  { n: 'Muhurta', s: fmtSpan(GHADI_S), g: 0, d: `${DANDA_PER_GHADI} Dandas. ${GHADI_PER_DAY} Muhurtas make a day.` },
  { n: 'Prahara', s: fmtSpan(PRAHARA_S), g: 0, d: `${LITA_PER_PRAHARA} Litas (${DANDA_PER_PRAHARA} Dandas); ${PRAHARA_PER_DAY} Praharas make a day-night.` },
  { n: 'Ratradibasa', s: fmtSpan(DAY_S), g: 0, d: 'Local sunrise to next sunrise: one day-night.' },
  { n: 'Tithi', s: '≈ 1 day', g: 1, d: 'The Moon gains 12° on the Sun.' },
  { n: 'Paksha', s: '≈ 15 days', g: 1, d: '15 Tithis: Shukla (waxing) or Krishna (waning).' },
  { n: 'Masa', s: '≈ 29.5 days', g: 1, d: 'One full lunar cycle, 30 Tithis.' },
  { n: 'Ritu', s: '2 months', g: 1, d: 'One of the six seasons.' },
  { n: 'Ayana', s: '6 months', g: 1, d: 'The Sun’s northward or southward half: one Deva Day or Deva Night.' },
  { n: 'Manushya Varsha', s: '1 year', g: 1, d: '12 Rashis, 6 Ritus, 2 Ayanas = 1 Deva Ratradibasa.' },
  { n: 'Rashi · Nakshatra · Graha', s: 'live sky', g: 1, d: '12 Rashis, 27 Nakshatras and the 9 Navagrahas at their live positions.', band: true },
  { n: 'Yuga', s: '', g: 2, d: 'The Yuga now running inside the current Chatur-Yuga.' },
  { n: 'Chatur-Yuga', s: '4,320,000 yrs', g: 2, d: 'Satya, Treta, Dwapara and Kali together.' },
  { n: 'Manvantara', s: '306,720,000 yrs', g: 2, d: '71 Chatur-Yugas: the reign of one Manu, one Indra and the Saptarishis.' },
  { n: 'Brahma Day (Kalpa)', s: '4.32 billion yrs', g: 2, d: '1,000 Chatur-Yugas, holding the 14 Manus.' },
  { n: 'Brahma’s Life', s: `${sci(BRAHMA_LIFE)} yrs`, g: 2, d: `${fmtBig(BRAHMA_AGE_YEARS)} Brahma years. At its end everything dissolves into Mahajal and Shunya, and a single Lita begins again.` },
];

// Science-mode wording for the ring descriptions (same numbers, plain English names).
const RING_SCI = [
  `One slow breath: inhale, hold, exhale, ${BREATH_PHASE_S} s each. ${fmtInt(LITA_PER_DAY)} breaths make a day.`,
  `${LITA_PER_DANDA} breaths.`,
  `${DANDA_PER_GHADI} blocks of 24 min. ${GHADI_PER_DAY} blocks of 48 min make a day.`,
  `${LITA_PER_PRAHARA} breaths (${DANDA_PER_PRAHARA} blocks of 24 min); ${PRAHARA_PER_DAY} watches make a day-night.`,
  'Local midnight to next midnight: one day-night.',
  'The Moon gains 12° on the Sun.',
  '15 lunar days: waxing or waning.',
  'One full Moon cycle, 30 lunar days.',
  'One of the six seasons.',
  'The Sun’s northward or southward half: Sun in the north or Sun in the south.',
  '12 zodiac signs, 6 seasons, 2 solstice halves = 1 year.',
  '12 zodiac signs, 27 lunar mansions and the 9 planets at their live positions.',
  'The Age now running inside the current age cycle.',
  'Age I, Age II, Age III and Age IV together.',
  '71 age cycles make one Cycle: the reign of one Manu, with one Indra and seven sages.',
  '1,000 age cycles, holding the 14 Cycles.',
  `${fmtBig(BRAHMA_AGE_YEARS)} Creator years. At its end everything dissolves, and a single breath begins again.`,
];

const FOCUS = {
  micro:     { mix: Array.of(1, 0.25, 0.15), ring: 4 },
  celestial: { mix: Array.of(0.3, 1, 0.2),   ring: 11 },
  cosmic:    { mix: Array.of(0.2, 0.25, 1),  ring: 16 },
  all:       { mix: Array.of(1, 1, 1),       ring: 16 }
};
const fitZoom = (ring) => 1 / (0.07 + 0.93 * ring / (N - 1));

export function initAstrolabe(canvas, getSnap, tip, onSelectManu, onInspect, onHistoryNode) {
  const ctx = canvas.getContext('2d');
  let w, h, dpr, stars = [], starCanvas = null, starCtx = null, L = { cx: 0, cy: 0, R: 300 }, zoom = 1, zt = 1;
  let panX = 0, panY = 0, panXt = 0, panYt = 0, dragging = false, moved = false, dragStart = { x: 0, y: 0 };
  let hudManual = null; // null = auto based on zoom, true = force open, false = force hidden
  let mix = new Array(3).fill(1), mt = new Array(3).fill(1);
  const hist = createHistoryLayer(); // History nodes on the wheel's own rings (ghost in clock views)
  let hvt = 0, hp = 0, hv = 0, hLast = performance.now(); // History view: target, linear progress, eased value (0 = clock, 1 = History)
  let hover = -1, pin = -1, hoverObj = null, hitNodes = [], mouse = { x: 0, y: 0 }, t0 = performance.now(), lastTip = '';
  const ptrs = new Map();
  let pinch = 0;
  // Opening journey: the camera starts deep inside the first breath and pulls out to the whole wheel (once per tab, skipped for reduced motion)
  const calmMotion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false;
  try { seen = sessionStorage.getItem('aeonara-intro') === '1'; sessionStorage.setItem('aeonara-intro', '1'); } catch (e) { seen = false; }
  let introAt = (calmMotion || seen) ? -1 : performance.now() + 1200;
  let introStart = introAt - 1200;
  let introMs = 9000; // length of the opening journey; the intro voice will set this so the rings finish when the speech finishes
  const rr = (i) => L.R * (0.07 + 0.93 * i / (N - 1)) * zoom;

  // Floating HUD Menu Button
  let menuBtn = document.getElementById('hudMenuBtn');
  if (!menuBtn) {
    menuBtn = document.createElement('button');
    menuBtn.id = 'hudMenuBtn';
    menuBtn.className = 'btn hudbtn';
    menuBtn.textContent = 'Hide HUD';
    document.body.appendChild(menuBtn);
  }
  function syncHudVisibility() {
    const shouldHide = hudManual !== null ? !hudManual : (zt > 1.28 || zt < 0.82);
    document.body.classList.toggle('hud-collapsed', shouldHide);
    menuBtn.textContent = shouldHide ? 'Show HUD' : 'Hide HUD';
    menuBtn.setAttribute('aria-pressed', String(!shouldHide));
  }
  menuBtn.onclick = () => {
    const currentlyHidden = document.body.classList.contains('hud-collapsed');
    hudManual = currentlyHidden;
    syncHudVisibility();
  };

  function layout() {
    const collapsed = document.body.classList.contains('hud-collapsed');
    if (collapsed) {
      L = { cx: w / 2 + panX, cy: h / 2 + panY, R: Math.max(150, Math.min(w, h) * 0.44) };
      } else if (w > 1100) {
      // fit the whole 17-ring wheel between the side cards, the toolbar and the dock
      const q = (sel) => document.querySelector(sel)?.getBoundingClientRect();
      const lp = q('.panel.left'), rp = q('.panel.right'), tb = q('#modeBar'), dk = q('#dock');
      const left = (lp ? lp.right : 312) + 22, right = (rp ? rp.left : w - 312) - 22;
      const top = (tb ? tb.bottom : 110) + 12, bottom = (dk ? dk.top : h - 190) - 12;
      const labelRoom = 22; // outer ring label sits just above the ring
      const R = Math.max(110, Math.min((right - left) / 2, (bottom - top - labelRoom) / 2) - 4);
      L = { cx: (left + right) / 2 + panX, cy: (top + labelRoom + bottom) / 2 + panY, R };
    } else {
      // phone / tablet: the wheel sits right under the toolbar, wherever the toolbar is on the page (it scrolls with the page)
      const tb = document.getElementById('modeBar');
      const top = tb ? tb.getBoundingClientRect().bottom : 128;
      const labelRoom = 24;
      const maxR = (h * 0.6 - top - 44) / 2; // keep at least ~40% of the screen for the scrolling cards
      const R = Math.max(70, Math.min(w / 2 - 22, h * (w > 700 ? 0.22 : 0.17), 300, maxR));
      const cyBase = top + 10 + labelRoom + R;
      L = { cx: w / 2 + panX, cy: cyBase + panY, R };
      const rs = document.documentElement.style;
      rs.setProperty('--cards-top', Math.round(cyBase + R + 14) + 'px'); // the cards scroll in the space below the wheel
      rs.setProperty('--zoom-top', Math.round(cyBase + R * 0.75) + 'px'); // bottom-right corner of the wheel box, where the circle leaves room
    }
  }

  function resize() {
    dpr = Math.min(innerWidth > 1100 ? 2 : 1.5, devicePixelRatio || 1);
    w = innerWidth;
    h = innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: 240 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), p: Math.random() * TAU }));
    if (typeof document !== 'undefined') {
      starCanvas = document.createElement('canvas');
      starCanvas.width = canvas.width;
      starCanvas.height = canvas.height;
      starCtx = starCanvas.getContext('2d');
      if (starCtx) {
        starCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        for (const st of stars) {
          starCtx.beginPath();
          starCtx.arc(st.x * w, st.y * h, 0.4 + st.z * 1.1, 0, TAU);
          starCtx.fillStyle = `rgba(230,230,255,${0.35 * (0.25 + st.z * 0.5)})`;
          starCtx.fill();
        }
      }
    }
    layout();
  }
  addEventListener('resize', resize);
  const modeBarEl = document.getElementById('modeBar');
  if (modeBarEl && typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(layout).observe(modeBarEl);
  }
  resize();

    // ---- input: map-style pan, wheel zoom, pinch, hover, click ----
  const clampZ = (z) => Math.min(16, Math.max(0.45, z));
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    zt = clampZ(zt * Math.exp(-e.deltaY * 0.0015));
    hudManual = null;
    syncHudVisibility();
  }, { passive: false });

  canvas.addEventListener('pointerdown', (e) => {
    introAt = -1; // a touch or click ends the opening journey
    mouse = { x: e.clientX, y: e.clientY }; // a finger tap has no hover, so remember where it landed
    ptrs.set(e.pointerId, e);
    if (ptrs.size === 1) {
      dragging = true;
      moved = false;
      dragStart = { x: e.clientX - panXt, y: e.clientY - panYt };
      canvas.style.cursor = 'grabbing';
    } else if (ptrs.size === 2) {
      dragging = false;
      const vals = Array.from(ptrs.values());
      const a = vals.at(0), b = vals.at(1);
      pinch = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    mouse = { x: e.clientX, y: e.clientY };
    if (ptrs.has(e.pointerId)) ptrs.set(e.pointerId, e);
    if (ptrs.size === 2) {
      const vals = Array.from(ptrs.values());
      const a = vals.at(0), b = vals.at(1);
      const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      if (pinch) {
        zt = clampZ(zt * d / pinch);
        hudManual = null;
        syncHudVisibility();
      }
      pinch = d;
    } else if (dragging && ptrs.size === 1) {
      const nx = e.clientX - dragStart.x;
      const ny = e.clientY - dragStart.y;
      if (Math.hypot(nx - panXt, ny - panYt) > 4) moved = true;
      panXt = nx;
      panYt = ny;
    }
  });

  const up = (e) => {
    ptrs.delete(e.pointerId);
    pinch = 0;
    if (ptrs.size === 0) {
      dragging = false;
      canvas.style.cursor = (hoverObj || hover >= 0) ? 'pointer' : 'grab';
    }
  };
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') mouse = { x: -1e4, y: -1e4 }; dragging = false; });

  canvas.addEventListener('click', () => {
    if (moved) return;
    if (hoverObj && hoverObj.type === 'history') { if (onHistoryNode) onHistoryNode(hoverObj.node, hv > 0.5); return; }
    if (hoverObj) {
      if (hoverObj.type === 'manu' && onSelectManu) onSelectManu(hoverObj.index);
      if (onInspect) onInspect({ kind: 'node', node: hoverObj });
    } else if (hover >= 0) {
      if (onInspect) onInspect({ kind: 'ring', index: hover });
    }
    pin = hover >= 0 && hover !== pin ? hover : -1;
  });

  canvas.addEventListener('dblclick', () => {
    zt = 1;
    panXt = 0;
    panYt = 0;
    pin = -1;
    hudManual = null;
    syncHudVisibility();
  });


  const dot = (x, y, r, c, a = 1) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fillStyle = `rgba(${c},${a})`;
    ctx.fill();
  };

  const arc = (r, a0, a1, c, a, lw) => {
    ctx.beginPath();
    ctx.arc(L.cx, L.cy, r, a0, a1);
    ctx.strokeStyle = `rgba(${c},${a})`;
    ctx.lineWidth = lw;
    ctx.stroke();
  };

  function ringInfo(i, s) {
    const R = RINGS.at(i);
    const yn = s?.yugaName || 'Kali';
    const name = i === 12 ? (isVedic() ? `${yn} Yuga` : T(yn)) : T(R.n);
    const span = i === 12 ? YSPAN[s?.yugaName || 'Kali'] : R.s;
    return { name, span };
  }

  function tipHTML(i, s) {
    const { name, span } = ringInfo(i, s);
    const R = RINGS.at(i);
    const p = s?.f?.at(i);
    let extra = '';
    if (i === 15 && s?.cos?.loc?.manu) extra = isVedic() ? `<br>Now: Manu ${s.cos.loc.index + 1}, ${s.cos.loc.manu.n}` : `<br>Now: ${T('Manvantara')} ${s.cos.loc.index + 1} (${s.cos.loc.manu.n})`;
    if (i === 16 && s?.cos) extra = `<br>Now: ${T('Brahma year')} ${s.cos.brahmaYear} of ${fmtBig(BRAHMA_AGE_YEARS)}`;
    const pct = p == null ? '' : `<br><i>${p * 100 < 0.01 ? (p * 100).toExponential(2) : (p * 100).toFixed(2)} % of this slab elapsed</i>`;
    return `<b>${name}</b>${span ? ' · ' + span : ''}<br>${isVedic() ? R.d : RING_SCI.at(i)}${pct}${extra}`;
  }

  let lastDraw = 0;
  function frame(now) {
    if (now - lastDraw < 30) { requestAnimationFrame(frame); return; } // draw at most ~30 times a second
    lastDraw = now;
    const s = getSnap(), time = now / 1000, reveal = Math.min(1, Math.max(0, (now - t0 - 1200) / introMs));
    for (let k = 0; k < 3; k++) mix[k] += (mt.at(k) - mix.at(k)) * 0.06;
    zoom += (zt - zoom) * 0.12;
    if (introAt >= 0 && (Math.abs(zt - 1) > 0.001 || Math.abs(panXt) + Math.abs(panYt) > 1)) introAt = -1; // any zoom or pan input ends the journey at once
    if (introAt >= 0) {
      const ip = Math.min(1, Math.max(0, (now - introAt) / introMs)), ie = 1 - Math.pow(1 - ip, 3);
      zoom = zt * (1 + 9 * (1 - ie) * (1 - ie));
      if (ip >= 1) introAt = -1;
    }
    const hdt = Math.min(0.1, (now - hLast) / 1000); hLast = now; // seconds since the last frame
    hp += Math.sign(hvt - hp) * Math.min(Math.abs(hvt - hp), hdt / 2.2); // 2.2 s dissolve, same speed on every screen
    hv = hp * hp * (3 - 2 * hp); // smoothstep: soft start, soft finish
    panX += (panXt - panX) * 0.18;
    panY += (panYt - panY) * 0.18;
    layout();
    ctx.clearRect(0, 0, w, h);
    const { cx, cy } = L, f = s?.f, lvl = s ? s.breathLevel : 0.5, big = Math.hypot(w, h);

    // soft cosmic nebula wash in the void
    const bgGlow = ctx.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.48, Math.max(w, h) * 0.62);
    bgGlow.addColorStop(0, 'rgba(79,209,197,0.035)');
    bgGlow.addColorStop(0.45, 'rgba(124,92,255,0.065)');
    bgGlow.addColorStop(1, 'rgba(4,6,14,0)');
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, w, h);

    // unhurried deep-space drift: gliding slowly through an unknown sky
    for (let i = 0; i < stars.length; i++) {
      const st = stars.at(i);
      const depth = 0.25 + st.z * 0.75;
      const driftX = time * 0.0014 * depth;
      const driftY = time * 0.00055 * depth + Math.sin(time * 0.08 + st.p) * 0.008;
      const x = (((st.x + driftX) % 1) + 1) % 1 * w;
      const y = (((st.y + driftY) % 1) + 1) % 1 * h;
      const blink = 0.5 + 0.5 * Math.sin(time * (0.65 + st.z * 1.1) + st.p);
      const alpha = (0.14 + st.z * 0.34) * (0.35 + 0.65 * (blink * blink));
      const radius = 0.45 + st.z * 1.1;
      const tone = i % 9 === 0 ? '226,192,125' : (i % 7 === 0 ? '145,175,255' : '216,222,248');
      dot(x, y, radius, tone, alpha);
    }

    ctx.globalAlpha = 1 - 0.88 * hv; // the clock fades to a faint shadow in History view (stars and centre stay)
    const isSakshi = document.body.classList.contains('sakshi-mode');
    if (isSakshi) {
      mix[0] *= 0.85; mix[1] *= 0.85; mix[2] *= 0.85;
    }
    // hover detection: nearest ring to the pointer
    const d = Math.hypot(mouse.x - cx, mouse.y - cy);
    hover = -1;
    let best = 9;
    for (let i = 0; i < N; i++) {
      const g = Math.abs(d - rr(i));
      if (g < best) { best = g; hover = i; }
    }
    if (hv > 0.5 || introAt >= 0) { hover = -1; pin = -1; } // History view and the opening journey: clock rings are not inspectable
    const active = hover >= 0 ? hover : pin;

    // soft depth halo + outer Stark holographic telemetry arcs & Story/Philosophers museum callouts
    const rOut = rr(N - 1);
    if (rOut < big) {
      const hg = ctx.createRadialGradient(cx, cy, rOut * 0.05, cx, cy, rOut * 1.14);
      hg.addColorStop(0, 'rgba(226,192,125,0.05)');
      hg.addColorStop(0.55, 'rgba(124,92,255,0.045)');
      hg.addColorStop(1, 'rgba(124,92,255,0)');
      ctx.fillStyle = hg;
      ctx.beginPath(); ctx.arc(cx, cy, rOut * 1.14, 0, TAU); ctx.fill();

      // Outer holographic telemetry brackets (left & right arcs framing the astrolabe)
      const rHud = rOut + 16;
      const hudCol = isVedic() ? '226,192,125' : '79,209,197';
      arc(rHud, Math.PI * 0.72, Math.PI * 1.28, hudCol, 0.22 * reveal, 1);
      arc(rHud, -Math.PI * 0.28, Math.PI * 0.28, hudCol, 0.22 * reveal, 1);

      // Cardinal calibration crosshairs on outer reticle
      for (let k = 0; k < 4; k++) {
        const ca = k * (Math.PI / 2);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ca) * (rHud - 4), cy + Math.sin(ca) * (rHud - 4));
        ctx.lineTo(cx + Math.cos(ca) * (rHud + 6), cy + Math.sin(ca) * (rHud + 6));
        ctx.strokeStyle = `rgba(${hudCol},${0.45 * reveal})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Subtle museum chronicle callouts along the outer telemetry arcs (Story & Philosophers)
      if (w > 900 && zoom >= 0.85 && zoom <= 1.35) {
        const callouts = [
          { ang: -Math.PI * 0.78, label: 'STORY // 47 EPOCHS', align: 'right' },
          { ang: Math.PI * 0.16, label: 'PHILOSOPHERS // ARCHIVE', align: 'left' }
        ];
        ctx.font = '500 9.5px "JetBrains Mono", monospace';
        for (const co of callouts) {
          const px = cx + Math.cos(co.ang) * rHud;
          const py = cy + Math.sin(co.ang) * rHud;
          const lx = px + (co.align === 'right' ? -18 : 18);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(lx, py);
          ctx.strokeStyle = `rgba(226,192,125,${0.32 * reveal})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
          dot(px, py, 2.2, '226,192,125', 0.85 * reveal);
          ctx.textAlign = co.align;
          ctx.fillStyle = `rgba(226,192,125,${0.62 * reveal})`;
          ctx.fillText(co.label, lx + (co.align === 'right' ? -5 : 5), py + 3);
        }
        ctx.textAlign = 'left';
      }

      // 12 fine ticks on the outermost ring: the closed loop of Brahma's life
      for (let k = 0; k < 12; k++) {
        const ta = k * Math.PI / 6 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ta) * (rOut + 3), cy + Math.sin(ta) * (rOut + 3));
        ctx.lineTo(cx + Math.cos(ta) * (rOut + 9), cy + Math.sin(ta) * (rOut + 9));
        ctx.strokeStyle = `rgba(${COL.at(2)},${0.35 * reveal * mix.at(2)})`;
        ctx.lineWidth = 1; ctx.stroke();
      }
    }

    // Pralaya loop: the end of Brahma's life folds back into the first Lita
    const rTop = rr(N - 1);
    if (rTop < big) {
      ctx.setLineDash(Array.of(2, 7));
      ctx.beginPath();
      ctx.moveTo(cx, cy - rTop);
      ctx.lineTo(cx, cy);
      ctx.strokeStyle = `rgba(${COL.at(2)},${0.28 * reveal * mix.at(2)})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    for (let i = 0; i < N; i++) {
      const r = rr(i), vis = Math.max(0, Math.min(1, reveal * (N + 2) - i));
      if (!vis || r > big) continue;
      const ringObj = RINGS.at(i);
      const grp = ringObj.g ?? 0;
      const c = (isVedic() ? VCOL : COL).at(grp);
      const on = active === i;
      const al = vis * (mix.at(grp) ?? 1);
      arc(r, 0, TAU, c, (ringObj.band ? 0.035 : 0.02 + (on ? 0.04 : 0)) * al, 6); // faint halo around the line
      arc(r, 0, TAU, c, (ringObj.band ? 0.24 : 0.14 + (on ? 0.3 : 0)) * al, 1); // thin bright line

      if (f && f.at(i) != null) {
        const prog = f.at(i);
        const a0 = -Math.PI / 2, a1 = a0 + prog * TAU;
        arc(r, a0, a1, c, (on ? 0.14 : 0.07) * al, on ? 7 : 5); // soft glow under the progress light
        arc(r, a0, a1, c, (on ? 0.9 : 0.65) * al, on ? 2.2 : 1.4); // bright core
        const hx = cx + Math.cos(a1) * r, hy = cy + Math.sin(a1) * r, hr = on ? 13 : 9;
        const hg2 = ctx.createRadialGradient(hx, hy, 0, hx, hy, hr);
        hg2.addColorStop(0, `rgba(${c},${0.6 * al})`); hg2.addColorStop(0.4, `rgba(${c},${0.16 * al})`); hg2.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = hg2; ctx.beginPath(); ctx.arc(hx, hy, hr, 0, TAU); ctx.fill();
        dot(hx, hy, on ? 2.3 : 1.6, '255,246,220', al); // the bright head of the progress light
      }

      const step = L.R * 0.93 / (N - 1) * zoom;
      const isMajor = (i === 0 || i === 4 || i === 11 || i === 16);
      ctx.globalCompositeOperation = 'source-over'; // text goes back to normal drawing
      if ((on || (isMajor && step > 10) || step > 22) && r > 14) {
        const { name, span } = ringInfo(i, s);
        ctx.font = `${Math.min(15, 10 + Math.max(0, zoom - 1) * 1.1).toFixed(1)}px "JetBrains Mono", monospace`;
        const label = span ? `${name} · ${span}` : name;
        ctx.lineWidth = 3;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = `rgba(3,3,5,${0.9 * al})`; // dark halo so text stays readable over the rings
        const narrow = w <= 1100, lx = narrow ? cx : cx + 8; // on phones the label is centred so it never runs off the screen
        ctx.textAlign = narrow ? 'center' : 'left';
        ctx.strokeText(label, lx, cy - r - 3);
        ctx.fillStyle = on ? `rgba(226,192,125,${vis})` : `rgba(222,219,208,${0.55 * al})`;
        ctx.fillText(label, lx, cy - r - 3);
        ctx.textAlign = 'left';
      }
    }

    hitNodes = [];

    // zodiac band (ring 11): 12 Rashi ticks, 27 Nakshatra points, 9 Grahas
    const zv = Math.max(0, Math.min(1, reveal * (N + 2) - 11)) * mix.at(1), zr = rr(11);
    if (zv && zr < big) {
      const zc = isVedic() ? VCOL.at(1) : COL.at(1), zs = L.R * 0.93 / (N - 1) * zoom, zw = Math.min(18, Math.max(6.5, zs * 0.38)); // belt colour, ring spacing, half-width of the belt
      const sunG = s?.grahas?.find((p) => p.name === 'Surya'), cur = sunG ? Math.floor((((sunG.lon % 360) + 360) % 360) / 30) : -1; // the rashi the Sun is in
      ctx.globalCompositeOperation = 'lighter';
      arc(zr, 0, TAU, zc, 0.012 * zv, zw * 2); // the belt body: almost invisible, like the dark air of a room
      const breath = 0.8 + 0.2 * Math.sin(time * 0.7); // the light shafts breathe very slowly
      const bw = zw * 1.1, nb = 6; // each edge throws a shaft of light this wide into the belt
      for (const sd of Array.of(-1, 1)) for (let j = 0; j < nb; j++) { // soft shaft: strips that fade away from the edge, like sunlight through a window
        const tj = (j + 0.5) / nb;
        arc(zr + sd * (zw - tj * bw), 0, TAU, zc, 0.05 * breath * Math.pow(1 - tj, 2) * zv, bw / nb + 0.5);
      }
      for (const ez of Array.of(zr - zw, zr + zw)) arc(ez, 0, TAU, zc, 0.04 * zv, 0.8); // the edge lines themselves stay very faint
      const tones = isVedic() ? Array.of(VCOL.at(0), VCOL.at(1), VCOL.at(2)) : Array.of('255,246,220', COL.at(1), '240,205,140'); // dust shades: pale gold, gold, deep amber
      const nd = w > 1100 ? DUST.length : 280; // fewer specks on phones and tablets
      for (let di = 0; di < nd; di++) { // floating dust: only the dust inside a shaft of light is seen
        const dp = DUST.at(di);
        const da = dp.a + time * dp.sp, oo = Math.max(-1, Math.min(1, dp.o + 0.14 * Math.sin(time * 0.45 + dp.ph))), dr = zr + oo * zw * 0.96;
        const gx = cx + Math.cos(da) * dr, gy = cy + Math.sin(da) * dr;
        if (gx < -20 || gx > w + 20 || gy < -20 || gy > h + 20) continue;
        const lit = Math.pow(Math.max(0, 1 - (1 - Math.abs(oo)) / 1.1), 2); // 1 at an edge, 0 deep inside the belt
        const flash = Math.pow(Math.max(0, Math.sin(time * dp.tw + dp.ph)), 8); // a soft sparkle as a speck turns in the light
        const a = Math.min(1, (0.05 + 0.75 * lit * (0.55 + 0.45 * flash) * breath) * zv);
        ctx.fillStyle = `rgba(${tones.at(dp.k)},${a})`;
        ctx.fillRect(gx - dp.s / 2, gy - dp.s / 2, dp.s, dp.s);
      }
      if (cur >= 0) { const sa = (cur * 30 - 90) * Math.PI / 180; arc(zr, sa, sa + Math.PI / 6, zc, (0.12 + 0.05 * Math.sin(time * 1.6)) * zv, zw * 1.7); } // the Sun's rashi glows gently
      ctx.globalCompositeOperation = 'source-over';
      for (let i = 0; i < 12; i++) {
        const a = (i * 30 - 90) * Math.PI / 180;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * (zr - zw), cy + Math.sin(a) * (zr - zw));
        ctx.lineTo(cx + Math.cos(a) * (zr + 5), cy + Math.sin(a) * (zr + 5));
        ctx.strokeStyle = `rgba(${zc},${0.5 * zv})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      if (zoom <= 1.2 && zs > 11) { // far view: the twelve rashi symbols; the close view shows their names instead
        ctx.font = `${Math.min(15, zs * 0.62).toFixed(1)}px "Segoe UI Symbol", "Noto Sans Symbols 2", "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        for (let i = 0; i < 12; i++) {
          const ga = (i * 30 + 15 - 90) * Math.PI / 180;
          ctx.fillStyle = `rgba(${zc},${(i === cur ? 1 : 0.72) * zv})`;
          ctx.fillText(SIGNS.charAt(i) + '\uFE0E', cx + Math.cos(ga) * (zr + zs * 0.5), cy + Math.sin(ga) * (zr + zs * 0.5));
        }
        ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      }
      if (zoom > 1.2) { // Rashi names sit just outside the zodiac ring and grow with the zoom
        const fs = Math.min(16, 8 + zoom * 1.5);
        ctx.font = `${fs.toFixed(1)}px "JetBrains Mono", monospace`;
        ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        for (let i = 0; i < 12; i++) {
          const a = (i * 30 + 15 - 90) * Math.PI / 180, tx = cx + Math.cos(a) * (zr + 6 + fs), ty = cy + Math.sin(a) * (zr + 6 + fs) + fs * 0.35;
          ctx.strokeStyle = `rgba(3,3,5,${0.9 * zv})`; ctx.strokeText(T(RASHIS.at(i)), tx, ty);
          ctx.fillStyle = `rgba(226,192,125,${0.9 * zv})`; ctx.fillText(T(RASHIS.at(i)), tx, ty);
        }
        ctx.textAlign = 'left';
      }
            if (zoom > 1.35) { // restrained light 108-pada track: quiet hair-ticks, subtle active quarter
        const pv = Math.min(1, (zoom - 1.35) / 1.1) * zv, pr = zr - Math.max(5, Math.min(11, zw * 0.65));
        arc(pr, 0, TAU, zc, 0.08 * pv, 0.6); // whisper-thin pada rail
        ctx.beginPath();
        for (let k = 0; k < 108; k++) {
          const pa = (k * (360 / 108) - 90) * Math.PI / 180, ln = k % 4 === 0 ? 3.0 : 1.7;
          ctx.moveTo(cx + Math.cos(pa) * (pr - ln), cy + Math.sin(pa) * (pr - ln));
          ctx.lineTo(cx + Math.cos(pa) * (pr + ln), cy + Math.sin(pa) * (pr + ln));
        }
        ctx.strokeStyle = `rgba(${zc},${0.22 * pv})`; ctx.lineWidth = 0.7; ctx.stroke();
        if (s && Number.isFinite(s.nakshatraNo) && Number.isFinite(s.pada)) {
          const pk = s.nakshatraNo * 4 + (s.pada - 1), pa0 = (pk * (360 / 108) - 90) * Math.PI / 180;
          arc(pr, pa0, pa0 + TAU / 108, zc, (0.42 + 0.12 * Math.sin(time * 1.6)) * pv, 1.8);
        }
      }
      const nkPulse = 0.5 + 0.5 * Math.sin(time * (TAU / LITA_S));
            const beltHover = active === 11;
            const showSkyLabels = zoom > 1.5;
            for (let i = 0; i < 27; i++) {
        const a = (i * (360 / 27) - 90) * Math.PI / 180, cur = s && i === s.nakshatraNo;
        const nTrack = Math.max(5, Math.min(11, zw * 0.65));
        const nx = cx + Math.cos(a) * (zr - nTrack), ny = cy + Math.sin(a) * (zr - nTrack);
        const curCol = isVedic() ? VCOL.at(1) : COL.at(0);
        const nCol = cur ? curCol : (beltHover ? VCOL.at(0) : '200,200,230');
        if (cur || beltHover) {
          const baseHalo = cur ? (7.5 + 2.5 * nkPulse) : 6.0;
          const haloR = baseHalo * Math.min(1.5, Math.max(0.9, zoom));
          const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, haloR);
          const peakA = cur ? (0.30 + 0.10 * nkPulse) : 0.16;
          ng.addColorStop(0, `rgba(${nCol},${peakA * zv})`);
          ng.addColorStop(0.55, `rgba(${nCol},${(peakA * 0.3) * zv})`);
          ng.addColorStop(1, `rgba(${nCol},0)`);
          ctx.fillStyle = ng;
          ctx.beginPath();
          ctx.arc(nx, ny, haloR, 0, TAU);
          ctx.fill();

          if (cur) {
            ctx.beginPath();
            ctx.arc(nx, ny, 4.0 + 0.6 * nkPulse, 0, TAU);
            ctx.strokeStyle = `rgba(${curCol},${(0.45 + 0.15 * nkPulse) * zv})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
        dot(nx, ny, cur ? (2.3 + 0.35 * nkPulse) : (beltHover ? 1.8 : 1.2), nCol, (cur ? (0.78 + 0.12 * nkPulse) : (beltHover ? 0.72 : 0.42)) * zv);
        if (showSkyLabels) {
          const fs = Math.min(13, 7 + zoom * 1.1), right = Math.cos(a) > 0, tx = nx + (right ? -6 : 6), ty = ny + fs * 0.35, label = T(NAKSHATRAS.at(i));
          ctx.font = `${fs.toFixed(1)}px "JetBrains Mono", monospace`;
          ctx.textAlign = right ? 'right' : 'left'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
          ctx.strokeStyle = `rgba(3,3,5,${0.9 * zv})`; ctx.strokeText(label, tx, ty);
          ctx.fillStyle = (cur || beltHover) ? `rgba(226,192,125,${zv})` : `rgba(214,220,245,${0.85 * zv})`; ctx.fillText(label, tx, ty);
          ctx.textAlign = 'left';
        }
        hitNodes.push({
          type: 'nakshatra', index: i, x: nx, y: ny, r: 8,
          html: `<b>${T('Nakshatra')} ${i + 1}/27${isVedic() ? ' · ' + NAKSHATRAS.at(i) : ''}</b><br>Lunar Mansion (${(i * 13.333).toFixed(1)}°–${((i + 1) * 13.333).toFixed(1)}°)${cur ? '<br><i>Active right now (' + (isVedic() ? 'Pada' : 'quarter') + ' ' + s.pada + ')</i>' : ''}`
        });
      }
      for (const p of s?.grahas || []) {
        const a = (p.lon - 90) * Math.PI / 180, x = cx + Math.cos(a) * zr, y = cy + Math.sin(a) * zr;
        const gc = GRAHA[p.name] || VCOL.at(1);
        const sym = GRAHA_SYM[p.name] || '✦';
        const orbR = p.name === 'Surya' ? 5.2 : 3.9;
        const gHaloR = (beltHover ? 14 : 9.5) * Math.min(1.75, Math.max(0.9, zoom));
        const gg = ctx.createRadialGradient(x, y, 0, x, y, gHaloR);
        gg.addColorStop(0, `rgba(${gc},${(beltHover ? 0.55 : 0.25) * zv})`);
        gg.addColorStop(0.55, `rgba(${gc},${(beltHover ? 0.2 : 0.08) * zv})`);
        gg.addColorStop(1, `rgba(${gc},0)`);
        ctx.fillStyle = gg;
        ctx.beginPath();
        ctx.arc(x, y, gHaloR, 0, TAU);
        ctx.fill();

        dot(x, y, orbR, gc, zv);
        ctx.beginPath();
        ctx.arc(x, y, orbR + (beltHover ? 2.6 : 1.3), 0, TAU);
        ctx.strokeStyle = `rgba(${gc},${(beltHover ? 0.78 : 0.35) * zv})`;
        ctx.lineWidth = beltHover ? 1.2 : 0.8;
        ctx.stroke();

        hitNodes.push({
          type: 'graha', name: p.name, rashi: p.rashi, deg: p.deg, lon: p.lon, x, y, r: 11,
          html: `<b>${T('Navagraha')} · ${sym} ${T(p.name)}${p.retro ? ' (Retrograde)' : ''}</b><br>Position: <b>${T(p.rashi)} ${p.deg.toFixed(2)}°</b><br>Sidereal Longitude: ${p.lon.toFixed(2)}°`
        });

        const symSize = Math.min(16, Math.max(10.5, 8.5 + zoom * 1.2));
        const symX = x - (orbR + symSize * 0.72);
        const symY = y;
        ctx.font = `${symSize.toFixed(1)}px "Segoe UI Symbol", "Noto Sans Symbols 2", sans-serif`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.strokeStyle = `rgba(3,3,5,${0.92 * zv})`;
        ctx.strokeText(sym + '\uFE0E', symX, symY);
        ctx.fillStyle = `rgba(${gc},${(beltHover ? 1 : 0.88) * zv})`;
        ctx.fillText(sym + '\uFE0E', symX, symY);
        ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';

        if (showSkyLabels) {
          const fs = Math.min(15, 8.5 + zoom * 1.25);
          const label = `${T(p.name)} ${p.deg.toFixed(1)}°${p.retro ? ' ℞' : ''}`;
          const lx = x + orbR + 7;
          const ly = y + fs * 0.35;
          ctx.font = `${fs.toFixed(1)}px "JetBrains Mono", monospace`;
          ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.strokeStyle = `rgba(3,3,5,${0.92 * zv})`;
          ctx.strokeText(label, lx, ly);
          ctx.fillStyle = `rgba(${gc},${zv})`;
          ctx.fillText(label, lx, ly);
        }
      }
    }

    // 14 Manu nodes on the Brahma Day ring (ring 15)
    const mv = Math.max(0, Math.min(1, reveal * (N + 2) - 15)) * mix.at(2), mr = rr(15);
    if (mv && mr < big) {
      for (let i = 0; i < 14; i++) {
        const a = (i * (360 / 14) - 90) * Math.PI / 180, cur = s && i === s.manuIndex;
        const mx = cx + Math.cos(a) * mr, my = cy + Math.sin(a) * mr, mInfo = MANUS.at(i);
        dot(mx, my, cur ? 5.5 : 3, cur ? COL.at(1) : COL.at(2), (cur ? 1 : 0.8) * mv);
        hitNodes.push({
          type: 'manu', index: i, x: mx, y: my, r: 11,
          html: `<b>${T('Manvantara')} ${i + 1}/14 · ${mInfo.n} Manu</b>${cur ? ' <i>(CURRENT)</i>' : ''}<br>Indra: <b>${mInfo.indra}</b><br>${T('Saptarishis')}: ${mInfo.rishis.join(', ')}<br><i>Click to lock in bottom drawer</i>`
        });
      }
    }

    // History layer: ghost nodes in clock views, full nodes in History view
    ctx.globalAlpha = 1;
    if (hv > 0.5) hitNodes = []; // clock nodes are not clickable behind the History view
    hitNodes.push(...hist.draw(ctx, { cx, cy, rr, time, zoom, big, view: hv }));

    // Detect hover over specific Planet, Nakshatra, or Manu node first
    hoverObj = null;
    for (const node of hitNodes) {
      if (Math.hypot(mouse.x - node.x, mouse.y - node.y) <= node.r) {
        hoverObj = node;
        break;
      }
    }
    canvas.style.cursor = (hoverObj || hover >= 0) ? 'pointer' : 'default';

    // opening journey caption
    if (introAt >= 0) {
      const age = (now - introStart) / 1000, a = Math.max(0, Math.min(1, age / 1.4, (8.2 - age) / 1.6));
      if (a > 0) {
        const msg = 'Every moment you live in has a place on this wheel.', ty = cy + Math.min(w, h) * 0.2;
        ctx.font = 'italic 22px "Cormorant Garamond", serif';
        ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
        ctx.strokeStyle = `rgba(3,3,5,${0.85 * a})`; ctx.strokeText(msg, cx, ty);
        ctx.fillStyle = `rgba(226,192,125,${0.9 * a})`; ctx.fillText(msg, cx, ty);
        ctx.textAlign = 'left';
      }
    }
    // singularity: the breath itself
    const gr = (20 + 26 * lvl) * Math.min(Math.max(zoom, 1), 2.5);
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, gr);
    g.addColorStop(0, `rgba(226,192,125,${0.6 + 0.35 * lvl})`);
    g.addColorStop(0.3, 'rgba(226,192,125,0.18)');
    g.addColorStop(1, 'rgba(226,192,125,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, gr, 0, TAU);
    ctx.fill();
    dot(cx, cy, (3.5 + 3 * lvl) * Math.min(Math.max(zoom, 1), 2), '226,192,125', 1);

    // node or ring inspector
    if (tip) {
      if ((hoverObj || active >= 0) && s) {
        const html = hoverObj ? hoverObj.html : tipHTML(active, s);
        if (html !== lastTip) { tip.innerHTML = html; lastTip = html; }
        tip.hidden = false;
        const tw = tip.offsetWidth || 260;
        tip.style.left = Math.min(w - tw - 12, Math.max(8, mouse.x + 16)) + 'px';
        tip.style.top = Math.max(8, Math.min(h - 120, mouse.y + 16)) + 'px';
      } else {
        tip.hidden = true;
      }
    }

    if (!document.hidden) requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { lastDraw = 0; hLast = performance.now(); requestAnimationFrame(frame); }
  });
  requestAnimationFrame(frame);

  return {
    setFocus(f) { mt = FOCUS[f].mix.slice(); zt = fitZoom(FOCUS[f].ring); panXt = 0; panYt = 0; hudManual = true; syncHudVisibility(); }, // toolbar stays visible after a focus click
    zoomBy(k) { zt = clampZ(zt * k); hudManual = null; syncHudVisibility(); },
        replay(ms) { introMs = ms > 0 ? ms : 9000; t0 = performance.now(); if (!calmMotion) { introAt = performance.now() + 400; introStart = introAt - 400; } },
    skipIntro() { introAt = -1; t0 = performance.now() - 1200 - introMs - 50; }, // end the opening journey now: the camera eases to the full wheel and every ring is open
    setHistoryView(on) { hvt = on ? 1 : 0; },
    history: hist, // setLens / setWarp / setSelected for the History UI
  };
}
