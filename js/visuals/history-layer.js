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
  // "Evidence" and "Tradition" lenses also keep the "both" nodes; the "Both lenses" lens keeps only those.
  const lensOk = (tag) => lens === 'all' || tag === lens || (tag === 'both' && lens !== 'both');
  const groupOk = (nd) => group === 'all' || (group === 'phil') === isPhil(nd);
  const isOn = (nd) => lensOk(nd.tag) && yaOf(nd) >= warpYa * 0.9999;

  function draw(ctx, e) {
    const { cx, cy, rr, time, zoom, big, view } = e;
    const hits = [];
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
      if (!groupOk(nd)) continue; // hidden group: not drawn, not hit-tested
      const a = p.a0 + SPIN[p.era] * time, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      const on = isOn(nd), sel = nd.id === selected;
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
    ctx.restore();
    return hits;
  }

  return {
    draw,
    setLens(v) { lens = v; },
    setWarp(ya) { warpYa = ya; },
    setSelected(id) { selected = id; },
    setGroup(v) { group = v; },
    count() { return PLACED.filter((p) => groupOk(p.nd) && isOn(p.nd)).length; },
  };
}
