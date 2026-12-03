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

export function createHistoryLayer() {
  let lens = 'all';   // all | evidence | tradition | both
  let warpYa = 0;     // nodes older than this stay lit; 0 = everything lit
  let selected = null;
  let group = 'story'; // story | phil | all
  let hop = null; // the diya: { from, to, at } while a flame flies between two cards
  let selAt = -1;      // clock time when the open card was selected: starts the Indra's Net threads growing
  // "Evidence" and "Tradition" lenses also keep the "both" nodes; the "Both lenses" lens keeps only those.
  const lensOk = (tag) => lens === 'all' || tag === lens || (tag === 'both' && lens !== 'both');
  const groupOk = (nd) => group === 'all' || (group === 'phil') === isPhil(nd);
  const isOn = (nd) => lensOk(nd.tag) && yaOf(nd) >= warpYa * 0.9999;

  function draw(ctx, e) {
    const { cx, cy, rr, time, zoom, big, view } = e;
    const hits = [];
    const pos = new Map(); // id -> screen position of every lit node drawn this frame (for the Indra's Net threads)
    let selNode = null;
    const far = new Map(); // same, for nodes of the hidden group (Story or Philosophers): threads still reach them
    const tags = []; // names of far-end nodes, drawn after the threads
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
          if (nd.id === selected) { selNode = nd; pos.set(nd.id, { x: hx, y: hy }); tags.push({ x: hx, y: hy, name: nd.name, sel: true }); }
        }
        continue;
      }
      const a = p.a0 + SPIN[p.era] * time, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      const on = isOn(nd), sel = nd.id === selected;
      if (on) pos.set(nd.id, { x, y });
      if (sel) selNode = nd;
      const al = lerp(0.38, 1, view) * (on ? 1 : lerp(1, 0.13, view));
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
        ctx.font = '11px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        ctx.strokeStyle = `rgba(4,5,10,${0.9 * view})`; ctx.strokeText(nd.name, x, y - size * 3.2);
        ctx.fillStyle = `rgba(255,255,255,${view})`; ctx.fillText(nd.name, x, y - size * 3.2);
        ctx.textAlign = 'left';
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
        const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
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
            if (!pos.has(cid)) tags.push({ x: to.x, y: to.y, name: to.name });
          }
        }
        ctx.restore();
      }
    }
    for (const tg of tags) { // far-end names and a soft marker for nodes of the hidden group
      ctx.beginPath(); ctx.arc(tg.x, tg.y, size * (tg.sel ? 1.4 : 1), 0, TAU); ctx.fillStyle = `rgba(226,192,125,${(tg.sel ? 1 : 0.85) * view})`; ctx.fill();
      ctx.font = '11px "Plus Jakarta Sans", sans-serif'; ctx.textAlign = 'center'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
      ctx.strokeStyle = `rgba(4,5,10,${0.9 * view})`; ctx.strokeText(tg.name, tg.x, tg.y - size * 3.2);
      ctx.fillStyle = `rgba(255,255,255,${view})`; ctx.fillText(tg.name, tg.x, tg.y - size * 3.2);
      ctx.textAlign = 'left';
    }
    // Diya: a small flame flies from the previous card's node to the new one, then rests above it
    if (view > 0.5) {
      const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
      const dest = selNode && pos.get(selNode.id);
      let fx = null, fy = null;
      if (dest) { fx = dest.x; fy = dest.y - size * 3.8; }
      if (hop && !still) {
        if (hop.at < 0) hop.at = time;
        const from = pos.get(hop.from), u = Math.min(1, (time - hop.at) / 0.9);
        if (from && dest && u < 1) {
          const e = u * u * (3 - 2 * u);
          const qx = lerp((from.x + dest.x) / 2, cx, 0.3), qy = lerp((from.y + dest.y) / 2, cy, 0.3) - 24 * Math.sin(Math.PI * u);
          fx = (1 - e) * (1 - e) * from.x + 2 * (1 - e) * e * qx + e * e * dest.x;
          fy = (1 - e) * (1 - e) * from.y + 2 * (1 - e) * e * qy + e * e * (dest.y - size * 3.8);
        } else if (u >= 1) hop = null;
      }
      if (fx !== null) {
        const flick = 1 + (still ? 0 : 0.12 * Math.sin(time * 9) + 0.07 * Math.sin(time * 13.7));
        const fr = size * 1.5 * flick, sway = still ? 0 : Math.sin(time * 7) * fr * 0.18;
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
