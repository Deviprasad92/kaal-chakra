/* codex-inspector.js — Visible 4-Mode Explorer (Education · Science · Jyotish · Rahasya) + Sakshi Mode */
import { RING_LORE, GRAHA_LORE, MANUS } from '../data/cosmic-codex.js';
import { NAKSHATRAS } from '../time-engines/lunar-stellar.js';

export function initCodexInspector() {
  // Markup lives in index.html and styling in css/void-theme.css; this module only wires behaviour.
  const modal = document.getElementById('deepModal');
  const sakshiBtn = document.getElementById('sakshiBtn');
  const bar = document.getElementById('modeBar');

  let mode = 'single'; // 'single' or 'all'
  let currentData = null;
  let activeTab = 'science';

  function render() {
    modal.querySelectorAll('.dtab').forEach((b) => b.classList.toggle('active', b.dataset.tab === activeTab));
    const bodyEl = document.getElementById('deepBody');
    if (mode === 'all') {
      const titles = {
        kids: 'Education guide · how cosmic time works',
        science: 'Science · astronomical telemetry',
        jyotish: 'Vedic Jyotish · Panchanga atlas',
        rahasya: 'Atmagyan, Brahm & Mukti · inner codex'
      };
      document.getElementById('deepTitle').textContent = titles[activeTab];
      bodyEl.innerHTML = RING_LORE.map((r, i) => `
        <div class="encyclopedia-item">
          <b>${i + 1}. ${r.n} (${r.span}):</b> ${r[activeTab]}
        </div>
      `).join('');
      document.getElementById('deepMeta').textContent = 'Tip: click any ring, planet, Nakshatra or Manu on the wheel to inspect it directly.';
    } else if (currentData) {
      bodyEl.textContent = currentData[activeTab] || '';
      document.getElementById('deepMeta').textContent = currentData.meta || '';
    }
  }

  // Open full 17-ring guide directly from top bar
  bar.querySelectorAll('[data-open]').forEach((b) => {
    b.onclick = () => {
      mode = 'all';
      activeTab = b.dataset.open;
      modal.hidden = false;
      render();
    };
  });

  // Sakshi / Mukti stillness mode
  sakshiBtn.onclick = () => {
    const on = document.body.classList.toggle('sakshi-mode');
    sakshiBtn.classList.toggle('on', on);
    sakshiBtn.setAttribute('aria-pressed', String(on));
    sakshiBtn.textContent = on ? 'Stillness' : 'Sakshi';
  };
  addEventListener('keydown', (e) => { if (e.key === 'Escape') modal.hidden = true; });

  modal.querySelectorAll('.dtab').forEach((b) => {
    b.onclick = () => { activeTab = b.dataset.tab; render(); };
  });
  document.getElementById('deepClose').onclick = () => { modal.hidden = true; };

  return {
    inspectRing(index, snap) {
      const lore = RING_LORE.at(index);
      if (!lore) return;
      mode = 'single';
      const pct = snap?.f?.at(index);
      currentData = {
        kids: lore.kids, science: lore.science, jyotish: lore.jyotish, rahasya: lore.rahasya,
        meta: pct != null ? `LIVE PROGRESS: ${(pct * 100 < 0.01 ? (pct * 100).toExponential(2) : (pct * 100).toFixed(2))}% elapsed · Span: ${lore.span}` : `Span: ${lore.span}`
      };
      document.getElementById('deepTitle').textContent = `${lore.n.toUpperCase()} (${lore.span})`;
      modal.hidden = false;
      render();
    },
    inspectNode(node) {
      if (!node) return;
      mode = 'single';
      if (node.type === 'graha') {
        const g = GRAHA_LORE[node.name] || {};
        currentData = {
          kids: g.kids, science: g.science, jyotish: g.jyotish, rahasya: g.rahasya,
          meta: `LIVE POSITION: ${node.rashi} ${node.deg.toFixed(2)}° · Sidereal Lon: ${node.lon.toFixed(2)}°`
        };
        document.getElementById('deepTitle').textContent = `NAVAGRAHA · ${node.name.toUpperCase()}`;
      } else if (node.type === 'manu') {
        const m = MANUS.at(node.index);
        currentData = {
          kids: `${m.n} is Manu #${node.index + 1} out of 14 in Brahma's day, guiding humanity for 71 Chatur-Yugas.`,
          science: `Manvantara #${node.index + 1}: spans 306,720,000 sidereal years (~306.7 million years).`,
          jyotish: `Reigning Indra: ${m.indra} · Saptarishis: ${m.rishis.join(', ')}.`,
          rahasya: m.rahasya,
          meta: `MANVANTARA ${node.index + 1} OF 14 · INDRA: ${m.indra.toUpperCase()}`
        };
        document.getElementById('deepTitle').textContent = `MANVANTARA ${node.index + 1} · ${m.n.toUpperCase()} MANU`;
      } else if (node.type === 'nakshatra') {
        const nk = NAKSHATRAS.at(node.index);
        currentData = {
          kids: `${nk} is Lunar Mansion #${node.index + 1} of 27 in the night sky where the Moon rests.`,
          science: `Ecliptic arc ${(node.index * 13.3333).toFixed(2)}° to ${((node.index + 1) * 13.3333).toFixed(2)}° (13°20′ span, Lahiri sidereal).`,
          jyotish: `Nakshatra #${node.index + 1} (${nk}), divided into 4 Padas of 3°20′ each.`,
          rahasya: '[INSCRIBE YOUR ANUBHAVA: Witnessing the Moon pass through all 27 mansions without attachment]',
          meta: `NAKSHATRA ${node.index + 1} / 27 · ${nk.toUpperCase()}`
        };
        document.getElementById('deepTitle').textContent = `NAKSHATRA ${node.index + 1} · ${nk.toUpperCase()}`;
      }
      modal.hidden = false;
      render();
    }
  };
}
