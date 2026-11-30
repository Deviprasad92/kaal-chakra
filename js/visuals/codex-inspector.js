/* codex-inspector.js — Visible 4-Mode Explorer (Education · Science · Jyotish · Rahasya) + Sakshi Mode */
import { RING_LORE, GRAHA_LORE, MANUS } from '../data/cosmic-codex.js';
import { NAKSHATRAS } from '../time-engines/lunar-stellar.js';

export function initCodexInspector() {
  const style = document.createElement('style');
  style.textContent = `
    #modeBar {
      position: fixed; top: 82px; left: 50%; transform: translateX(-50%);
      display: flex; gap: 6px; z-index: 115; flex-wrap: wrap; justify-content: center;
      background: rgba(6, 8, 15, 0.82); padding: 5px 8px; border-radius: 6px;
      border: 1px solid rgba(226, 192, 125, 0.22); backdrop-filter: blur(10px);
    }
    .mbtn {
      background: transparent; border: 1px solid rgba(255,255,255,0.12);
      color: #a9a69b; font: 10px "JetBrains Mono", monospace; padding: 4px 9px;
      border-radius: 4px; cursor: pointer; letter-spacing: 0.04em;
    }
    .mbtn:hover, .mbtn.on {
      border-color: #e2c07d; color: #e2c07d; background: rgba(226, 192, 125, 0.14);
    }
    #sakshiBtn {
      border-color: rgba(79, 209, 197, 0.35); color: #4fd1c5;
    }
    #sakshiBtn.on {
      background: rgba(79, 209, 197, 0.2); border-color: #4fd1c5;
      box-shadow: 0 0 12px rgba(79, 209, 197, 0.35);
    }
    #deepModal {
      position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
      width: min(640px, calc(100vw - 28px)); max-height: 76vh; overflow-y: auto; z-index: 180;
      background: rgba(5, 7, 13, 0.96); border: 1px solid rgba(226, 192, 125, 0.48);
      border-radius: 10px; padding: 18px 20px; backdrop-filter: blur(16px);
      color: #dedbd0; font: 12px/1.6 "JetBrains Mono", monospace;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.92);
    }
    #deepModal[hidden] { display: none; }
    #deepHead { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 8px; }
    #deepTitle { color: #e2c07d; font-size: 13.5px; font-weight: 700; letter-spacing: 0.05em; }
    #deepClose { background: none; border: 1px solid rgba(255,255,255,0.22); color: #dedbd0; border-radius: 4px; padding: 3px 9px; cursor: pointer; font: inherit; }
    #deepClose:hover { border-color: #e2c07d; color: #e2c07d; }
    #deepTabs { display: flex; gap: 6px; margin-bottom: 12px; flex-wrap: wrap; }
    .dtab {
      background: rgba(255,255,255,0.04); border: 1px solid rgba(226,192,125,0.22);
      color: #9e9b90; padding: 5px 10px; border-radius: 4px; cursor: pointer; font: 10.5px "JetBrains Mono", monospace;
    }
    .dtab.active { background: rgba(226,192,125,0.2); border-color: #e2c07d; color: #e2c07d; }
    #deepBody { color: #eae7dc; }
    .encyclopedia-item { padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.06); }
    .encyclopedia-item b { color: #e2c07d; }
    #deepMeta { margin-top: 10px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.08); font-size: 10.5px; color: #4fd1c5; }
    body.sakshi-mode header, body.sakshi-mode .focus, body.sakshi-mode aside, body.sakshi-mode #dock, body.sakshi-mode #modeBar { opacity: 0.12 !important; }
  `;
  document.head.appendChild(style);

  // Visible Top-Center 4-Mode Bar (No Overlap!)
  const bar = document.createElement('div');
  bar.id = 'modeBar';
  bar.innerHTML = `
    <button class="mbtn" data-open="kids">[ 1. EDUCATION ]</button>
    <button class="mbtn" data-open="science">[ 2. SCIENCE ]</button>
    <button class="mbtn" data-open="jyotish">[ 3. JYOTISH ]</button>
    <button class="mbtn" data-open="rahasya">[ 4. RAHASYA · MUKTI ]</button>
    <button class="mbtn" id="sakshiBtn">[ SAKSHI VIEW ]</button>
  `;
  document.body.appendChild(bar);

  // Deep Modal
  const modal = document.createElement('div');
  modal.id = 'deepModal';
  modal.hidden = true;
  modal.innerHTML = `
    <div id="deepHead">
      <div id="deepTitle">COSMIC CODEX</div>
      <button id="deepClose">[ CLOSE ✕ ]</button>
    </div>
    <div id="deepTabs">
      <button class="dtab active" data-tab="kids">1. EDUCATION (STUDENTS)</button>
      <button class="dtab" data-tab="science">2. SCIENCE (ASTRONOMY)</button>
      <button class="dtab" data-tab="jyotish">3. JYOTISH (PANCHANG)</button>
      <button class="dtab" data-tab="rahasya">4. RAHASYA (MUKTI)</button>
    </div>
    <div id="deepBody"></div>
    <div id="deepMeta"></div>
  `;
  document.body.appendChild(modal);

  let mode = 'single'; // 'single' or 'all'
  let currentData = null;
  let activeTab = 'kids';

  function render() {
    modal.querySelectorAll('.dtab').forEach((b) => b.classList.toggle('active', b.dataset.tab === activeTab));
    const bodyEl = document.getElementById('deepBody');
    if (mode === 'all') {
      const titles = {
        kids: 'EDUCATION GUIDE · HOW COSMIC TIME WORKS (FOR STUDENTS)',
        science: 'SCIENTIFIC & ASTRONOMICAL TELEMETRY (FOR RESEARCHERS & ASTRONAUTS)',
        jyotish: 'VEDIC JYOTISH & PANCHANGA ATLAS (BIRTH & DEPARTURE CYCLES)',
        rahasya: 'ATMAGYAN, BRAHM & MUKTI (YOUR INNER REALIZATION CODEX)'
      };
      document.getElementById('deepTitle').textContent = titles[activeTab];
      bodyEl.innerHTML = RING_LORE.map((r, i) => `
        <div class="encyclopedia-item">
          <b>${i + 1}. ${r.n} (${r.span}):</b> ${r[activeTab]}
        </div>
      `).join('');
      document.getElementById('deepMeta').textContent = 'TIP: Click any individual Ring, Planet, Nakshatra, or Manu on the clock wheel to inspect it directly.';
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
  const sakshiBtn = document.getElementById('sakshiBtn');
  sakshiBtn.onclick = () => {
    const on = document.body.classList.toggle('sakshi-mode');
    sakshiBtn.classList.toggle('on', on);
    sakshiBtn.textContent = on ? '[ SAKSHI: STILLNESS ]' : '[ SAKSHI VIEW ]';
  };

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
