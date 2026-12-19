(function () {
  const dataUrl = new URL('dharanas.json', document.currentScript.src);
  const world = document.querySelector('.bm');
  const map = world && world.querySelector('svg');
  if (!map) return;

  const style = document.createElement('style');
  style.textContent = `
  .dw-hit{fill:transparent;stroke:#e8c27a;stroke-width:1.5;cursor:pointer;pointer-events:all}
  .dw-hit:focus-visible{stroke-width:4;outline:none}
  .dw{position:absolute;inset:0;background:#03040c;display:flex;flex-direction:column;align-items:center;justify-content:center;
    text-align:center;padding:64px 20px;box-sizing:border-box;font-size:20px}
  .dw button{background:none;border:0;color:#e8c27a;font:inherit;cursor:pointer;padding:10px 14px}
  .dw button:focus-visible{outline:0;text-shadow:0 0 14px #e8c27a}
  .dw h2{font-weight:500;font-size:clamp(28px,5vw,48px);margin:8px 0}
  .dw-top{position:absolute;top:max(8px,env(safe-area-inset-top));left:8px;right:8px;display:flex;justify-content:space-between;font-size:17px}
  .dw .dw-visual{position:static;width:min(70vw,40vh);height:min(70vw,40vh)}
  .dw-visual path{fill:none;stroke-width:3;stroke-linecap:round;stroke-dasharray:60 340;animation:dw-flow 12s linear infinite}
  .dw-visual circle{animation:dw-bloom 6s ease-in-out infinite}
  .dw-text{min-height:5em;max-width:34em;white-space:pre-line;line-height:1.5;cursor:pointer}
  .dw-drawer{position:absolute;left:0;right:0;bottom:0;max-height:65%;overflow:auto;background:#0a0d1c;padding:12px 20px 24px;
    text-align:left;line-height:1.5}
  .dw-drawer a{color:#e8c27a}
  @media (min-width:900px){.dw-drawer{left:auto;top:0;width:380px;max-height:none;padding-top:56px}}
  @keyframes dw-flow{to{stroke-dashoffset:-400}}
  @keyframes dw-bloom{0%,100%{opacity:.15}50%{opacity:1}}
  @media (prefers-reduced-motion:reduce){.dw-visual *{animation:none!important}}`;
  document.head.appendChild(style);

  const make = (tag, text, cls) => {
    const n = document.createElement(tag);
    if (text) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  };
  const button = (text, fn) => {
    const b = make('button', text);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  };

  let box = null, data = null;
  const first = map.querySelector('.bm-light');
  const hit = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  Object.entries({ class: 'dw-hit', cx: first.getAttribute('cx'), cy: first.getAttribute('cy'), r: 22,
    tabindex: 0, role: 'button', 'aria-label': 'Open Doorway 01' }).forEach(([k, v]) => hit.setAttribute(k, v));
  map.appendChild(hit);

  const leave = () => { if (box) { box.remove(); box = null; hit.focus(); } };

  async function open() {
    if (box) return;
    box = make('div', '', 'dw');
    box.append(make('p', 'Opening...'));
    world.appendChild(box);
    try {
      if (!data) {
        const res = await fetch(dataUrl);
        if (!res.ok) throw new Error(res.status);
        data = await res.json();
      }
      threshold(data.doorways[0]);
    } catch (e) {
      if (box) box.replaceChildren(make('p', 'This doorway could not load. Check your connection and try again.'), button('Back to Nagri', leave));
    }
  }

  function threshold(d) {
    if (!box) return;
    const enterBtn = button('Enter', () => inside(d, false));
    box.replaceChildren(
      make('p', 'Doorway 01 of 112'), make('h2', d.title), make('p', d.bestFor),
      make('p', 'Gentle: ' + data.safetyLevels[d.safety]),
      enterBtn, button('Read research first', () => inside(d, true)), button('Back to Nagri', leave));
    enterBtn.focus();
  }

  function inside(d, research) {
    const lines = [...d.voice.lines, d.verse.devanagari, d.meaning];
    let i = 0;
    const top = make('div', '', 'dw-top');
    const ground = button('Feel dizzy or uneasy?', () => {
      box.style.background = '#2a1c0e';
      text.textContent = 'Open your eyes, look around the room, and feel your feet on the floor.';
    });
    top.append(button('Back to Nagri', leave), ground);

    const visual = make('div');
    visual.innerHTML = '<svg class="dw-visual" viewBox="0 0 200 200" aria-hidden="true">' +
      '<path stroke="#e8c27a" d="M100 170C40 140 40 60 100 30"/><path stroke="#c9d6ee" d="M100 30C160 60 160 140 100 170"/>' +
      '<circle cx="100" cy="30" r="6" fill="#e8c27a"/><circle cx="100" cy="170" r="6" fill="#c9d6ee" style="animation-delay:-3s"/></svg>';

    const text = make('p', lines[0], 'dw-text');
    const next = () => { i = (i + 1) % lines.length; box.style.background = ''; text.textContent = lines[i]; };
    text.addEventListener('click', next);

    const drawer = make('div', '', 'dw-drawer');
    drawer.hidden = !research;
    const section = (title, body) => drawer.append(make('h3', title), make('p', body));
    drawer.append(button('Close', () => { drawer.hidden = true; }));
    section('The verse', d.verse.devanagari + ' ' + d.verse.iast);
    section('Word by word', d.verse.words.map((w) => w.word + ': ' + w.meaning).join('; '));
    section('Meaning', d.meaning);
    section('Tradition', d.tradition);
    section('Science and mind', d.science.note + ' ' + d.science.summary);
    d.science.citations.forEach((c) => {
      const a = make('a', c.label);
      a.href = c.url; a.target = '_blank'; a.rel = 'noopener';
      drawer.append(a);
    });
    section('Who should try', d.whoShouldTry);
    section('Who should skip', d.whoShouldSkip);

    const nextBtn = button('Next line', next);
    box.replaceChildren(top, visual, text, nextBtn,
      button('Source, Sanskrit and science', () => { drawer.hidden = !drawer.hidden; }), drawer);
    nextBtn.focus();
  }

  hit.addEventListener('click', open);
  world.querySelector('.bm-back').addEventListener('click', leave);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && box) leave();
    if ((e.key === 'Enter' || e.key === ' ') && e.target === hit) { e.preventDefault(); open(); }
  }, true);
})();
