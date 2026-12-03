/* AEONARA - History layer for the main wheel.
   Draws the 47 history nodes and their 6 era rings on the clock's OWN ring radii, so zoom, pan and
   pinch (handled by astrolabe-canvas.js) move them exactly like the clock. This file only draws and
   hit-tests. It never touches the DOM, never reads the clock and owns no input handling.
   view = 0  -> "ghost": a faint dotted ring + dim nodes that keep slowly turning (a hint that something is inside)
   view = 1  -> full History view (clock behind it is faded by astrolabe-canvas.js) */
import { RINGS as ERAS, NODES, TAG_LABELS, nodesOfRing } from '../data/history-nodes.js';
import { whenText } from './history-card.js';

const TAU = Math.PI * 2;
// Era ring 1..6 (Deep Time ... Digital & AI) -> main wheel ring index (0 = Lita ... 16 = Brahma's Life).
export const HISTORY_RING_IDX = [1, 4, 7, 10, 13, 16];
const TAGC = { evidence: '92,200,255', tradition: '240,160,48', both: '61,220,151' };
const yaOf = (n) => (n.ya != null ? n.ya : n.when.ya);
const lerp = (a, b, t) => a + (b - a) * t;
const rgb = (s) => s.split(',').map(Number);
const mixRgb = (a, b, t) => rgb(a).map((v, i) => Math.round(lerp(v, rgb(b)[i], t))).join(',');

// slow turning: one full turn in 10 to 15 minutes, neighbouring rings turn in opposite directions
const SPIN = ERAS.map((_, i) => (i % 2 ? -1 : 1) * TAU / (900 - i * 60));

// every node gets a fixed starting angle: oldest first, clockwise from the top (same as the /history/ page)
const isPhil = (n) => n.kind === 'Philosopher';
const PLACED = [];
ERAS.forEach((rg, i) => {
  const off = (i * 19) % 360;
  const all = nodesOfRing(rg.r).slice().sort((a, b) => yaOf(b) - yaOf(a));
  // story cards keep exactly the angles they always had; philosophers are placed on their own, half a step apart
  [all.filter((n) => !isPhil(n)), all.filter(isPhil)].forEach((list, g) => {
    list.forEach((nd, j) => {
      PLACED.push({ nd, era: i, a0: (-90 + off + 360 * (j + 0.5 + g * 0.5) / list.length) * Math.PI / 180 });
    });
  });
});

// Places names on the outer side of their node. Important names go first; a name that would overlap
// an already placed one is skipped (hover or zoom in to see it).
function drawLabels(ctx, labels, cx, cy, size) {
  const boxes = [];
  ctx.save();
  ctx.font = '11px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
  for (const l of labels.slice().sort((a, b) => a.rank - b.rank)) {
    const d = Math.hypot(l.x - cx, l.y - cy) || 1, ux = (l.x - cx) / d, uy = (l.y - cy) / d;
    const w = ctx.measureText(l.name).width, gap = size * 2.6;
    const tx = l.x + ux * (gap + w / 2), ty = l.y + uy * (gap + 7);
    const box = { l: tx - w / 2 - 3, r: tx + w / 2 + 3, t: ty - 8, b: ty + 8 };
    if (l.rank > 0 && boxes.some((o) => box.l < o.r && box.r > o.l && box.t < o.b && box.b > o.t)) continue;
    boxes.push(box);
    ctx.strokeStyle = `rgba(4,5,10,${0.9 * l.alpha})`; ctx.strokeText(l.name, tx, ty);
    ctx.fillStyle = l.rank === 0 ? `rgba(255,236,190,${l.alpha})` : `rgba(255,255,255,${l.alpha})`;
    ctx.fillText(l.name, tx, ty);
  }
  ctx.restore();
}

export function createHistoryLayer() {
  let lens = 'all';   // all | evidence | tradition | both
  let warpYa = 0;     // nodes older than this stay lit; 0 = everything lit
  let selected = null;
  let group = 'story'; // story | phil | all
  let hop = null; // the diya: { from, to, at } while a flame flies between two cards
  let selAt = -1;      // clock time when the open card was selected: starts the Indra's Net threads growing
  // "Evidence" and "Tradition" lenses also keep the "both" nodes; the "Both lenses" lens keeps only those.
  let dim = 0;       // 0..1: how far the unconnected nodes have faded while a card is open
  let lastT = null;
  const lensOk = (tag) => lens === 'all' || tag === lens || (tag === 'both' && lens !== 'both');
  const groupOk = (nd) => group === 'all' || (group === 'phil') === isPhil(nd);
  const isOn = (nd) => lensOk(nd.tag) && yaOf(nd) >= warpYa * 0.9999;

  function draw(ctx, e) {
    const { cx, cy, rr, time, zoom, big, view } = e;
    const hits = [];
    const pos = new Map(); // id -> screen position of every lit node drawn this frame (for the Indra's Net threads)
    let selNode = null;
    const far = new Map(); // same, for nodes of the hidden group (Story or Philosophers): threads still reach them
    const labels = []; // node names: collected first, placed after the threads so they never overlap
    const farTags = []; // far-end nodes of the hidden group
    const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const open = selected && view > 0.5 ? PLACED.find((p) => p.nd.id === selected) : null;
    const linked = new Set(open ? [selected, ...(open.nd.connections || [])] : []);
    const dt = lastT === null ? 0 : Math.min(0.1, Math.max(0, time - lastT));
    lastT = time;
    dim = calm ? (open ? 1 : 0) : dim + ((open ? 1 : 0) - dim) * Math.min(1, dt * 5);
    const size = Math.min(6.5, Math.max(2.8, 3 + zoom * 0.7)); // node core radius in screen px
    ctx.save();
    ctx.lineCap = 'round';

    // era rings: a solid ring only in History view, a slowly turning dotted ring always
    ERAS.forEach((rg, i) => {
      const r = rr(HISTORY_RING_IDX[i]);
      if (r > big || r < 8) return;
      if (view > 0.02) {
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU);
        ctx.strokeStyle = `rgba(${rg.glow},${0.1 * view})`; ctx.lineWidth = 10; ctx.stroke();
        ctx.strokeStyle = `rgba(${rg.glow},${0.5 * view})`; ctx.lineWidth = 1.2; ctx.stroke();
      }
      ctx.setLineDash([2, 7]);
      ctx.lineDashOffset = -SPIN[i] * time * (r - 5); // dashes travel with the nodes
      ctx.beginPath(); ctx.arc(cx, cy, Math.max(1, r - 5), 0, TAU);
      ctx.strokeStyle = `rgba(${rg.glow},${lerp(0.26, 0.4, view)})`; ctx.lineWidth = 1; ctx.stroke();
    });
    ctx.setLineDash([]);

    // nodes
    for (const p of PLACED) {
      const nd = p.nd, rg = ERAS[p.era], r = rr(HISTORY_RING_IDX[p.era]);
      if (r > big || r < 8) continue;
      if (!groupOk(nd)) { // hidden group: not drawn, not hit-tested, but its place is remembered so threads can still reach it
        if (selected && isOn(nd)) {
          const ha = p.a0 + SPIN[p.era] * time, hx = cx + r * Math.cos(ha), hy = cy + r * Math.sin(ha);
          far.set(nd.id, { x: hx, y: hy, name: nd.name });
          if (nd.id === selected) { selNode = nd; pos.set(nd.id, { x: hx, y: hy }); farTags.push({ x: hx, y: hy, name: nd.name, sel: true }); }
        }
        continue;
      }
      const a = p.a0 + SPIN[p.era] * time, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      const on = isOn(nd), sel = nd.id === selected;
      if (on) pos.set(nd.id, { x, y });
      if (sel) selNode = nd;
      const fade = open && !linked.has(nd.id) ? lerp(1, 0.3, dim) : 1;
      const al = lerp(0.38, 1, view) * (on ? 1 : lerp(1, 0.13, view)) * fade;
      const col = mixRgb(rg.glow, TAGC[nd.tag], view); // ghost: era colour, History view: Evidence / Tradition / Both colour
      ctx.beginPath(); ctx.arc(x, y, size * (sel ? 3.6 : 2.6), 0, TAU); ctx.fillStyle = `rgba(${col},${0.18 * al})`; ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, size, 0, TAU); ctx.fillStyle = `rgba(${col},${al})`; ctx.fill();
      if (nd.tag === 'both') { ctx.beginPath(); ctx.arc(x, y, size * 1.7, 0, TAU); ctx.strokeStyle = `rgba(226,192,125,${0.9 * al})`; ctx.lineWidth = 1.2; ctx.stroke(); }
      if (nd.status === 'full') { // the little turning ring that says "a full story lives here"
        ctx.setLineDash([3, 4]); ctx.lineDashOffset = -time * 7;
        ctx.beginPath(); ctx.arc(x, y, size * 2.3, 0, TAU); ctx.strokeStyle = `rgba(255,243,214,${0.75 * al})`; ctx.lineWidth = 1.1; ctx.stroke();
        ctx.setLineDash([]);
      }
      if (view > 0.5 && on && (sel || zoom > 1.7)) {
        labels.push({ x, y, name: nd.name, rank: sel ? 0 : linked.has(nd.id) ? 1 : 3, alpha: view * fade });
      }
      if (on || view < 0.5) {
        hits.push({ type: 'history', node: nd, x, y, r: Math.max(12, size * 2.4), html: `<b>${nd.name}</b><br>${whenText(nd)} · ${TAG_LABELS[nd.tag]}` });
      }
    }
    // Indra's Net: when a card is open, golden threads grow from its node to every connected node
    if (selected && selNode && view > 0.5 && selNode.connections) {
      if (selAt < 0) selAt = time;
      const me = pos.get(selNode.id);
      if (me) {
        const age = time - selAt;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.lineCap = 'round';
        let k = 0;
        for (const cid of selNode.connections) {
          const to = pos.get(cid) || far.get(cid);
          if (!to) continue;
          const grow = calm ? 1 : Math.min(1, Math.max(0, (age - k * 0.14) / 1.1));
          k++;
          if (grow <= 0) continue;
          const t = grow * grow * (3 - 2 * grow);
          // the thread bends gently toward the centre (the Bindu)
          const qx = lerp((me.x + to.x) / 2, cx, 0.3), qy = lerp((me.y + to.y) / 2, cy, 0.3);
          const at = (u) => ({
            x: (1 - u) * (1 - u) * me.x + 2 * (1 - u) * u * qx + u * u * to.x,
            y: (1 - u) * (1 - u) * me.y + 2 * (1 - u) * u * qy + u * u * to.y,
          });
          ctx.beginPath();
          for (let s = 0; s <= 28; s++) { const q = at(t * s / 28); if (s) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); }
          ctx.strokeStyle = `rgba(226,192,125,${0.16 * view})`; ctx.lineWidth = 5; ctx.stroke();
          ctx.strokeStyle = `rgba(255,236,190,${0.7 * view})`; ctx.lineWidth = 1.1; ctx.stroke();
          if (t >= 1) {
            // a spark travels along the finished thread, and the far node breathes a soft ring
            const sp = at(calm ? 0.5 : (age * 0.3 + k * 0.23) % 1);
            ctx.beginPath(); ctx.arc(sp.x, sp.y, 2.2, 0, TAU); ctx.fillStyle = `rgba(255,243,214,${0.9 * view})`; ctx.fill();
            ctx.beginPath(); ctx.arc(to.x, to.y, size * (3 + (calm ? 0 : Math.sin(time * 2.4 + k))), 0, TAU);
            ctx.strokeStyle = `rgba(226,192,125,${0.55 * view})`; ctx.lineWidth = 1; ctx.stroke();
            if (!pos.has(cid)) farTags.push({ x: to.x, y: to.y, name: to.name });
          }
        }
        ctx.restore();
      }
    }
    for (const tg of farTags) { // a soft marker for nodes of the hidden group
      ctx.beginPath(); ctx.arc(tg.x, tg.y, size * (tg.sel ? 1.4 : 1), 0, TAU); ctx.fillStyle = `rgba(226,192,125,${(tg.sel ? 1 : 0.85) * view})`; ctx.fill();
      labels.push({ x: tg.x, y: tg.y, name: tg.name, rank: tg.sel ? 0 : 2, alpha: view });
    }
    drawLabels(ctx, labels, cx, cy, size);
    // Diya: a small flame flies from the previous card's node to the new one, then rests on the inner side of it
    // (names sit on the outer side, so the flame never covers them)
    if (view > 0.5) {
      const dest = selNode && pos.get(selNode.id);
      const inner = (p) => {
        const d = Math.hypot(cx - p.x, cy - p.y) || 1, k = (size * 5) / d;
        return { x: p.x + (cx - p.x) * k, y: p.y + (cy - p.y) * k };
      };
      let fx = null, fy = null;
      if (dest) ({ x: fx, y: fy } = inner(dest));
      if (hop && !calm) {
        if (hop.at < 0) hop.at = time;
        const from = pos.get(hop.from), u = Math.min(1, (time - hop.at) / 0.9);
        if (from && dest && u < 1) {
          const ease = u * u * (3 - 2 * u), s0 = inner(from), s1 = inner(dest);
          const qx = lerp((s0.x + s1.x) / 2, cx, 0.3), qy = lerp((s0.y + s1.y) / 2, cy, 0.3) - 24 * Math.sin(Math.PI * u);
          fx = (1 - ease) * (1 - ease) * s0.x + 2 * (1 - ease) * ease * qx + ease * ease * s1.x;
          fy = (1 - ease) * (1 - ease) * s0.y + 2 * (1 - ease) * ease * qy + ease * ease * s1.y;
        } else if (u >= 1) hop = null;
      }
      if (fx !== null) {
        const flick = 1 + (calm ? 0 : 0.12 * Math.sin(time * 9) + 0.07 * Math.sin(time * 13.7));
        const fr = size * 1.5 * flick, sway = calm ? 0 : Math.sin(time * 7) * fr * 0.18;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const gl = ctx.createRadialGradient(fx, fy, 0, fx, fy, fr * 4);
        gl.addColorStop(0, `rgba(255,214,140,${0.55 * view})`); gl.addColorStop(1, 'rgba(255,160,60,0)');
        ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(fx, fy, fr * 4, 0, TAU); ctx.fill();
        ctx.beginPath(); // teardrop flame
        ctx.moveTo(fx + sway, fy - fr * 1.9);
        ctx.bezierCurveTo(fx + fr * 1.1, fy - fr * 0.4, fx + fr * 0.8, fy + fr * 0.9, fx, fy + fr * 0.9);
        ctx.bezierCurveTo(fx - fr * 0.8, fy + fr * 0.9, fx - fr * 1.1, fy - fr * 0.4, fx + sway, fy - fr * 1.9);
        ctx.fillStyle = `rgba(255,236,190,${0.95 * view})`; ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
    return hits;
  }

  return {
    draw,
    setLens(v) { lens = v; },
    setWarp(ya) { warpYa = ya; },
    setSelected(id) {
      if (id !== selected) { selAt = -1; hop = (selected && id) ? { from: selected, to: id, at: -1 } : null; }
      selected = id;
    },
    setGroup(v) { group = v; },
    count() { return PLACED.filter((p) => groupOk(p.nd) && isOn(p.nd)).length; },
  };
}
