/* astrolabe-canvas.js — 60fps orbital astrolabe: starfield, Lita singularity, day/breath rings,
   9 Navagrahas, 12 Rashi, 27 Nakshatra, 14 Manu nodes, Yuga ring. Reads a live snapshot via getSnap(). */
const TAU = Math.PI * 2, GOLD = '226,192,125', CYAN = '79,209,197', VIOLET = '124,92,255';
const GRAHA_COL = { Surya: GOLD, Chandra: '220,230,255', Mangala: '255,120,100', Budha: CYAN, Brihaspati: '255,214,140', Shukra: '255,240,200', Shani: VIOLET, Rahu: '150,150,170', Ketu: '120,120,140' };
// which ring groups stay bright for each zoom focus
const FOCUS = { micro: { micro: 1, sky: .18, deep: .12 }, celestial: { micro: .25, sky: 1, deep: .15 }, cosmic: { micro: .15, sky: .2, deep: 1 }, all: { micro: 1, sky: 1, deep: 1 } };

export function initAstrolabe(canvas, getSnap) {
  const ctx = canvas.getContext('2d');
  let w, h, dpr, stars = [], focus = 'all', mix = { micro: 1, sky: 1, deep: 1 }, scale = 1, selected = null;
  const resize = () => {
    dpr = Math.min(2, devicePixelRatio || 1); w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: 260 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), p: Math.random() * TAU }));
  };
  addEventListener('resize', resize); resize();

  const ring = (cx, cy, r, a, dash) => {
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.strokeStyle = `rgba(${GOLD},${a})`; ctx.lineWidth = 1;
    ctx.setLineDash(dash || []); ctx.stroke(); ctx.setLineDash([]);
  };
  const dot = (x, y, r, col, a = 1) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = `rgba(${col},${a})`; ctx.fill(); };

  function frame(t) {
    const s = getSnap(), time = t / 1000;
    const tgt = FOCUS[focus]; for (const k in mix) mix[k] += (tgt[k] - mix[k]) * 0.06;
    const tScale = focus === 'micro' ? 1.9 : focus === 'cosmic' ? 0.82 : 1; scale += (tScale - scale) * 0.05;
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2 - 10, R = Math.min(w, h) * 0.5 * scale;

    // parallax starfield (mouse-free, slow drift)
    for (const st of stars) {
      const x = ((st.x + time * 0.002 * (st.z + .2)) % 1) * w, tw = .35 + .35 * Math.sin(time * (.6 + st.z) + st.p);
      dot(x, st.y * h, .4 + st.z * 1.1, '230,230,255', tw * (.25 + st.z * .5));
    }

    const lvl = s ? s.breathLevel : 0.5;
    // Lita singularity: pulses with the breath
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 70 + 90 * lvl);
    g.addColorStop(0, `rgba(${GOLD},${.55 + .35 * lvl})`); g.addColorStop(.25, `rgba(${GOLD},.18)`); g.addColorStop(1, `rgba(${GOLD},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, 70 + 90 * lvl, 0, TAU); ctx.fill();
    dot(cx, cy, 5 + 4 * lvl, GOLD, 1);

    // MICRO rings: breath arc (24s) and day arc (sunrise→sunrise)
    ctx.globalAlpha = mix.micro;
    ring(cx, cy, R * .10, .25); ring(cx, cy, R * .16, .2, [2, 6]);
    if (s) {
      ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, R * .10, -Math.PI / 2, -Math.PI / 2 + TAU * s.breathFrac);
      ctx.strokeStyle = `rgba(${CYAN},.9)`; ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, R * .16, -Math.PI / 2, -Math.PI / 2 + TAU * s.dayFrac);
      ctx.strokeStyle = `rgba(${GOLD},.8)`; ctx.stroke(); ctx.lineWidth = 1;
    }
    ctx.globalAlpha = 1;

    // CELESTIAL: planet orbits, 12 Rashi, 27 Nakshatra
    ctx.globalAlpha = mix.sky;
    const gr = s?.grahas || [];
    gr.forEach((p, i) => {
      const r = R * (.22 + .027 * i), a = (p.lon - 90) * Math.PI / 180;
      ring(cx, cy, r, .06);
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, col = GRAHA_COL[p.name];
      dot(x, y, p.name === 'Surya' ? 6 : 4, col, 1);
      ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.strokeStyle = `rgba(${col},${selected === p.name ? .9 : .18})`; ctx.stroke();
      p._x = x; p._y = y;
    });
    const rr = R * .50; ring(cx, cy, rr, .22);
    for (let i = 0; i < 12; i++) { const a = (i * 30 - 90) * Math.PI / 180; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (rr - 6), cy + Math.sin(a) * (rr - 6)); ctx.lineTo(cx + Math.cos(a) * (rr + 6), cy + Math.sin(a) * (rr + 6)); ctx.strokeStyle = `rgba(${GOLD},.5)`; ctx.stroke(); }
    const nr = R * .55; ring(cx, cy, nr, .1, [1, 5]);
    for (let i = 0; i < 27; i++) { const a = (i * (360 / 27) - 90) * Math.PI / 180; dot(cx + Math.cos(a) * nr, cy + Math.sin(a) * nr, s && i === s.nakshatraNo ? 3.5 : 1.6, s && i === s.nakshatraNo ? CYAN : '200,200,230', s && i === s.nakshatraNo ? 1 : .5); }
    ctx.globalAlpha = 1;

    // COSMIC: 14 Manu nodes + Yuga arc (rotates slowly so the ring feels like deep time)
    ctx.globalAlpha = mix.deep;
    const mr = R * .66; ring(cx, cy, mr, .16);
    for (let i = 0; i < 14; i++) { const a = (i * (360 / 14) - 90) * Math.PI / 180, cur = s && i === s.manuIndex; dot(cx + Math.cos(a) * mr, cy + Math.sin(a) * mr, cur ? 5 : 2.5, cur ? GOLD : VIOLET, cur ? 1 : .75); }
    const yr = R * .72; ring(cx, cy, yr, .08, [3, 9]);
    if (s) { ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(cx, cy, yr, -Math.PI / 2, -Math.PI / 2 + TAU * s.lifeFrac); ctx.strokeStyle = `rgba(${VIOLET},.9)`; ctx.stroke(); ctx.lineWidth = 1; }
    ctx.globalAlpha = 1;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  return { setFocus: (f) => { focus = f; }, select: (n) => { selected = n; } };
}
