/* codex-inspector.js — Self-contained 4-Tab Deep Inspector (Education · Science · Jyotish · Rahasya) + Sakshi/Mukti Toggle */
import { RING_LORE, GRAHA_LORE, MANUS } from '../data/cosmic-codex.js';
import { NAKSHATRAS } from '../time-engines/lunar-stellar.js';

export function initCodexInspector() {
  // Inject scoped styles cleanly
  const style = document.createElement('style');
  style.textContent = `
    #deepModal {
      position: fixed; bottom: 18px; left: 50%; transform: translateX(-50%);
      width: min(560px, calc(100vw - 24px)); z-index: 150;
      background: rgba(6, 8, 15, 0.92); border: 1px solid rgba(226, 192, 125, 0.42);
      border-radius: 8px; padding: 14px 16px; backdrop-filter: blur(14px);
      color: #dedbd0; font: 12px/1.55 "JetBrains Mono", monospace;
      box-shadow: 0 18px 48px rgba(0, 0, 0, 0.85);
    }
    #deepModal[hidden] { display: none; }
    #deepHead { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    #deepTitle { color: #e2c07d; font-size: 13px; font-weight: 700; letter-spacing: 0.04em; }
    #deepClose { background: none; border: 1px solid rgba(255,255,255,0.2); color: #dedbd0; border-radius: 4px; padding: 2px 8px; cursor: pointer; font: inherit; }
    #deepClose:hover { border-color: #e2c07d; color: #e2c07d; }
    #deepTabs { display: flex; gap: 6px; margin-bottom: 10px; flex-wrap: wrap; }
    .dtab {
      background: rgba(255,255,255,0.04); border: 1px solid rgba(226,192,125,0.22);
      color: #9e9b90; padding: 4px 9px; border-radius: 4px; cursor: pointer; font: 10px "JetBrains Mono", monospace;
      letter-spacing: 0.05em;
    }
    .dtab.active { background: rgba(226,192,125,0.18); border-color: #e2c07d; color: #e2c07d; }
    #deepBody { color: #e6e3d8; min-height: 54px; }
    #deepMeta { margin-top: 8px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.08); font-size: 10.5px; color: #4fd1c5; }
    #sakshiBtn {
      position: fixed; top: 44px; right: 16px; z-index: 120;
      background: rgba(8, 10, 18, 0.85); border: 1px solid rgba(79, 209, 197, 0.35);
      color: #4fd1c5; font: 10.5px "JetBrains Mono", monospace;
      padding: 5px 10px; border-radius: 4px; cursor: pointer; backdrop-filter: blur(8px);
    }
    #sakshiBtn.on { background: rgba(79, 209, 197, 0.2); border-color: #4fd1c5; box-shadow: 0 0 14px rgba(79, 209, 197, 0.35); }
    body.sakshi-mode canvas { filter: contrast(1.15); }
    body.sakshi-mode header, body.sakshi-mode .focus, body.sakshi-mode aside, body.sakshi-mode #dock { opacity: 0.12 !important; }
  `;
  document.head.appendChild(style);

  // Create 4-Tab Modal
  const modal = document.createElement('div');
  modal.id = 'deepModal';
  modal.hidden = true;
  modal.innerHTML = `
    <div id="deepHead">
      <div id="deepTitle">COSMIC NODE</div>
      <button id="deepClose">[ ESC / ✕ ]</button>
    </div>
    <div id="deepTabs">
      <button class="dtab active" data-tab="kids">1. EDUCATION</button>
      <button class="dtab" data-tab="science">2. SCIENCE</button>
      <button class="dtab" data-tab="jyotish">3. JYOTISH</button>
      <button class="dtab" data-tab="rahasya">4. RAHASYA (MUKTI)</button>
    </div>
    <div id="deepBody"></div>
    <div id="deepMeta"></div>
  `;
  document.body.appendChild(modal);

  // Create Sakshi / Mukti Toggle Button
  const sakshiBtn = document.createElement('button');
  sakshiBtn.id = 'sakshiBtn';
  sakshiBtn.textContent = '[ SAKSHI · MUKTI ]';
  document.body.appendChild(sakshiBtn);
  sakshiBtn.onclick = () => {
    const on = document.body.classList.toggle('sakshi-mode');
    sakshiBtn.classList.toggle('on', on);
    sakshiBtn.textContent = on ? '[ SAKSHI: STILLNESS ]' : '[ SAKSHI · MUKTI ]';
  };

  let currentData = null;
  let activeTab = 'kids';

  function renderTab() {
    if (!currentData) return;
    modal.querySelectorAll('.dtab').forEach((b) => b.classList.toggle('active', b.dataset.tab === activeTab));
    document.getElementById('deepBody').textContent = currentData[activeTab] || 'Inscribe your insight in cosmic-codex.js';
    document.getElementById('deepMeta').textContent = currentData.meta || '';
  }

  modal.querySelectorAll('.dtab').forEach((b) => {
    b.onclick = () => { activeTab = b.dataset.tab; renderTab(); };
  });
  document.getElementById('deepClose').onclick = () => { modal.hidden = true; };

  return {
    inspectRing(index, snap) {
      const lore = RING_LORE.at(index);
      if (!lore) return;
      const pct = snap?.f?.at(index);
      currentData = {
        kids: lore.kids,
        science: lore.science,
        jyotish: lore.jyotish,
        rahasya: lore.rahasya,
        meta: pct != null ? `LIVE PROGRESS: ${(pct * 100 < 0.01 ? (pct * 100).toExponential(2) : (pct * 100).toFixed(2))}% elapsed · Span: ${lore.span}` : `Span: ${lore.span}`
      };
      document.getElementById('deepTitle').textContent = `${lore.n.toUpperCase()} (${lore.span})`;
      modal.hidden = false;
      renderTab();
    },
    inspectNode(node, snap) {
      if (!node) return;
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
      renderTab();
    }
  };
}
