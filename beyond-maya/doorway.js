(function () {
  const dataUrl = new URL('dharanas.json', document.currentScript.src);
  const world = document.querySelector('.bm');
  const map = world && world.querySelector('svg');
  if (!map) return;

  // Prototype captions for "One Breath, Every Scale" (move into dharanas.json later)
  const SCALES = [
    'One breath. Let it be as it is. This light does not set your pace.',
    'One day. The Sun rises and sets. The same breath, drawn wider.',
    'One age. Four yugas in the ratio 4 : 3 : 2 : 1, as the Puranic tradition counts. We stand in the last and shortest.',
    'One life of Brahma. The tradition speaks of creation breathing out, and breathing in again.',
    'And back to one breath. Feel where it begins.'
  ];
  const SCALE_SECONDS = 20;

  const style = document.createElement('style');
  style.textContent = `
  .bm-note{position:absolute;left:0;right:0;bottom:96px;margin:0;text-align:center;opacity:0;transition:opacity .6s;pointer-events:none}
  .bm-note.show{opacity:1}
  .dw-hit{fill:transparent;stroke:transparent;stroke-width:20;cursor:pointer;pointer-events:all}
  .dw-hit:focus-visible{outline:none;stroke:#e8c27a;stroke-width:2}
  .dw{position:absolute;inset:0;background:#03040c;display:flex;flex-direction:column;align-items:center;justify-content:center;
    text-align:center;padding:64px 20px 24px;box-sizing:border-box;font-size:20px;touch-action:none;overflow:hidden}
  .dw button{background:none;border:0;color:#e8c27a;font:inherit;cursor:pointer;padding:10px 14px}
  .dw button:focus-visible{outline:0;text-shadow:0 0 14px #e8c27a}
  .dw h2{font-weight:500;font-size:clamp(28px,5vw,48px);margin:8px 0}
  .dw-top{position:absolute;top:max(8px,env(safe-area-inset-top));left:8px;right:8px;display:flex;justify-content:space-between;font-size:17px;z-index:2}
  .dw .dw-visual{position:static;width:min(86vw,56vh);height:min(86vw,56vh);flex:none;-webkit-mask-image:radial-gradient(circle,#000 62%,transparent 72%);mask-image:radial-gradient(circle,#000 62%,transparent 72%)}
  .dw-visual *{vector-effect:non-scaling-stroke}
  .dw-cam{transition:transform 4s ease-in-out}
  .dw-visual[data-s="0"] .dw-cam,.dw-visual[data-s="4"] .dw-cam{transform:scale(5.5)}
  .dw-visual[data-s="1"] .dw-cam{transform:scale(2.7)}
  .dw-visual[data-s="2"] .dw-cam{transform:scale(1.8)}
  .dw-visual[data-s="3"] .dw-cam{transform:scale(1)}
  .dw-l{opacity:.15;transition:opacity 3s ease}
  .dw-visual[data-s="0"] .l0,.dw-visual[data-s="4"] .l0,.dw-visual[data-s="1"] .l1,
  .dw-visual[data-s="2"] .l2,.dw-visual[data-s="3"] .l3{opacity:1}
  .dw-pulse{animation:dw-breathe 12s ease-in-out infinite}
  .dw-spin1{animation:dw-spin 60s linear infinite}
  .dw-spin2{animation:dw-spin 240s linear infinite}
  .dw-spin3{animation:dw-spin 400s linear infinite reverse}
  .dw-cap{min-height:4em;max-width:32em;line-height:1.5;transition:opacity .6s}
  .dw-light{position:absolute;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;pointer-events:none;
    background:radial-gradient(#f4dca0,rgba(232,194,122,0) 70%);opacity:0;transition:opacity .6s}
  .dw-rip{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border:1px solid rgba(232,194,122,.7);border-radius:50%;
    pointer-events:none;animation:dw-rip 2.4s ease-out forwards}
  .dw-drawer{position:absolute;left:0;right:0;bottom:0;max-height:65%;overflow:auto;background:#0a0d1c;padding:12px 20px 24px;
    text-align:left;line-height:1.5;z-index:3;touch-action:pan-y}
  .dw-drawer a{color:#e8c27a}
  @media (min-width:900px){.dw-drawer{left:auto;top:0;width:380px;max-height:none;padding-top:56px}}
  @keyframes dw-breathe{0%,100%{transform:scale(.86)}50%{transform:scale(1.1)}}
  @keyframes dw-spin{to{transform:rotate(360deg)}}
  @keyframes dw-rip{from{transform:scale(1);opacity:.8}to{transform:scale(14);opacity:0}}
  @media (prefers-reduced-motion:reduce){.dw-visual *,.dw-rip{animation:none!important}.dw-cam,.dw-l{transition:none}}`;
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

  let box = null, data = null, timer = null;
  const first = map.querySelector('.bm-light');
  const hit = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  Object.entries({ class: 'dw-hit', cx: first.getAttribute('cx'), cy: first.getAttribute('cy'), r: 16,
    tabindex: 0, role: 'button', 'aria-label': 'Open Doorway 01' }).forEach(([k, v]) => hit.setAttribute(k, v));
  first.parentNode.appendChild(hit);

  const leave = () => {
    clearInterval(timer); timer = null;
    if (box) { box.remove(); box = null; hit.focus(); }
  };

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

  function visualSvg() {
    const C = 2 * Math.PI * 230;
    const fr = [0.4, 0.3, 0.2, 0.1];
    let off = 0, arcs = '';
    fr.forEach((f, i) => {
      const len = f * C - 40;
      arcs += '<circle r="230" fill="none" stroke="' + ['#c9d6ee', '#a9b6d0', '#8794b0', '#e8c27a'][i] + '" stroke-width="' + (i === 3 ? 6 : 3) +
        '" stroke-dasharray="' + len.toFixed(1) + ' ' + (C - len).toFixed(1) + '" stroke-dashoffset="' + (-off * C).toFixed(1) + '"/>';
      off += f;
    });
    let dust = '';
    for (let i = 0; i < 160; i++) {
      const r = 90 + 390 * Math.sqrt(i / 160), t = i * 2.39996;
      dust += '<circle cx="' + (Math.cos(t) * r).toFixed(1) + '" cy="' + (Math.sin(t) * r).toFixed(1) +
        '" r="' + (2 + (i % 4) * 0.9) + '" fill="' + (i % 3 ? '#c9d6ee' : '#e8c27a') + '"/>';
    }
    return '<svg class="dw-visual" viewBox="-500 -500 1000 1000" data-s="0" aria-hidden="true"><g class="dw-cam">' +
      '<g class="dw-l l0"><g class="dw-pulse"><circle r="60" fill="none" stroke="#e8c27a" stroke-width="2"/></g><circle r="5" fill="#f4dca0"/></g>' +
      '<g class="dw-l l1"><circle r="140" fill="none" stroke="#8f9ab3" stroke-width="1"/><g class="dw-spin1"><circle cx="140" r="9" fill="#e8c27a"/></g></g>' +
      '<g class="dw-l l2"><g class="dw-spin2">' + arcs + '</g></g>' +
      '<g class="dw-l l3"><g class="dw-spin3">' + dust + '</g></g></g></svg>';
  }

  function inside(d, research) {
    clearInterval(timer);
    let i = 0, paused = false;
    const top = make('div', '', 'dw-top');
    const ground = button('Feel dizzy or uneasy?', () => {
      box.style.background = '#2a1c0e';
      setCap('Open your eyes, look around the room, and feel your feet on the floor.');
    });
    top.append(button('Back to Nagri', leave), ground);

    const visual = make('div');
    visual.innerHTML = visualSvg();
    const svg = visual.firstChild;
    const cap = make('p', SCALES[0], 'dw-cap');
    const light = make('div', '', 'dw-light');

    function setCap(t) {
      cap.style.opacity = 0;
      setTimeout(() => { if (box) { cap.textContent = t; cap.style.opacity = 1; } }, 600);
    }
    function go() {
      i = (i + 1) % SCALES.length;
      box.style.background = '';
      svg.setAttribute('data-s', i);
      setCap(SCALES[i]);
    }
    const run = () => { timer = setInterval(go, SCALE_SECONDS * 1000); };
    const pause = button('Pause', () => {
      paused = !paused;
      pause.textContent = paused ? 'Resume' : 'Pause';
      if (paused) { clearInterval(timer); timer = null; } else run();
    });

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

    box.replaceChildren(top, visual, cap, pause,
      button('Source, Sanskrit and science', () => { drawer.hidden = !drawer.hidden; }), light, drawer);

    // touch and pointer: a light follows the finger, ripples spread
    const place = (e) => {
      const r = box.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    box.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, a, .dw-drawer')) return;
      const [x, y] = place(e);
      const rip = make('div', '', 'dw-rip');
      rip.style.left = x + 'px'; rip.style.top = y + 'px';
      rip.addEventListener('animationend', () => rip.remove());
      box.appendChild(rip);
      light.style.opacity = 1;
      light.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      if (navigator.vibrate) navigator.vibrate(8);
    });
    box.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' && e.buttons === 0) return;
      const [x, y] = place(e);
      light.style.opacity = 1;
      light.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach((t) =>
      box.addEventListener(t, () => { light.style.opacity = 0; }));

    run();
    pause.focus();
  }

  const note = make('p', 'This doorway is still being written.', 'bm-note');
  world.appendChild(note);
  let noteTimer = null;
  map.addEventListener('click', (e) => {
    if (!e.target.classList.contains('bm-light') || e.target === first) return;
    note.textContent = (e.target.dataset.name || 'This') + ': this doorway is still being written.';
    note.classList.add('show');
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => note.classList.remove('show'), 2200);
  });
  hit.addEventListener('click', open);
  world.querySelector('.bm-back').addEventListener('click', leave);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && box) leave();
    if ((e.key === 'Enter' || e.key === ' ') && e.target === hit) { e.preventDefault(); open(); }
  }, true);
})();
