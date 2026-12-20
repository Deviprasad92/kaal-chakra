(function () {
  const dataUrl = new URL('dharanas.json', document.currentScript.src);
  const artUrl = new URL('art/doorway-01.png', document.currentScript.src);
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
  .dw{transition:background 2s ease;isolation:isolate}
  .dw .dw-bg{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}
  .bg-l{opacity:0;animation:dw-fadein 3s ease forwards}
  .dw-art{background-size:cover;background-position:72% 50%;background-repeat:no-repeat;transform-origin:72% 55%;
    animation:dw-ken 40s ease-in-out infinite alternate;will-change:transform}
  @keyframes dw-ken{from{transform:scale(1.03)}to{transform:scale(1.12)}}
  @media (prefers-reduced-motion:reduce){.dw-art{animation:none!important}}
  .bg-rip{fill:none;stroke:#e8c27a;transform-box:fill-box;transform-origin:center;animation:dw-rippl 6s ease-out infinite}
  .dw-bars i{position:absolute;left:0;right:0;height:0;background:#000;z-index:1;transition:height 2s ease;pointer-events:none}
  .dw-bars i:first-child{top:0}
  .dw-bars i:last-child{bottom:0}
  .dw-bars.on i{height:6vh}
  .dw-ch{opacity:0;animation:dw-fadein 1.4s ease forwards}
  .dw-fade{animation:dw-fadein 1s ease both}
  .dw-verse{font-family:"Noto Serif Devanagari","Noto Sans Devanagari","Kohinoor Devanagari","Nirmala UI",serif;font-size:clamp(26px,4.2vw,52px);line-height:1.7;color:#f0d9a0;text-shadow:0 0 18px rgba(232,194,122,.45);max-width:90vw}
  .dw-credit{margin:22px 0 0;opacity:0;font-size:17px;letter-spacing:.14em;color:#8f9ab3;animation:dw-fadein 2s 8.6s ease forwards}
  .dw,.dw button,.dw p,.dw h2,.dw h3,.dw a,.dw b{font-family:"Cormorant Garamond",Georgia,"Noto Serif Devanagari","Noto Sans Devanagari","Nirmala UI",serif!important}
  .dw-left{position:absolute;left:6vw;top:50%;transform:translateY(-50%);width:min(46vw,660px);text-align:left;z-index:1}
  .dw-left .dw-verse{max-width:none;font-size:clamp(24px,2.7vw,40px);line-height:1.65;text-align:left}
  .dw-left .dw-credit{margin-top:26px}
  .dw-row{width:fit-content;max-width:100%}
  .dw-row::after{content:"";display:block;height:1px;margin-top:8px;background:linear-gradient(90deg,rgba(232,194,122,.85),rgba(232,194,122,0));transform:scaleX(0);transform-origin:left;animation:dw-line 2.4s var(--d,0s) ease forwards}
  @keyframes dw-line{to{transform:scaleX(1)}}
  .dw-cap{text-shadow:0 0 14px rgba(3,4,12,.95)}
  .dw-dock{position:absolute;left:50%;bottom:max(22px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:4px;z-index:2;font-size:17px;letter-spacing:.1em;white-space:nowrap;text-shadow:0 0 12px rgba(3,4,12,.95)}
  .dw-dock i{width:3px;height:3px;border-radius:50%;background:#e8c27a;opacity:.6}
  .dw-drawer{background:rgba(8,11,26,.86);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
  .dw-drawer h3{color:#e8c27a;font-weight:500;font-size:14px;letter-spacing:.18em;text-transform:uppercase;margin:20px 0 6px}
  .dw-drawer p{margin:0 0 8px;font-size:18px;line-height:1.55}
  @media (max-width:800px){.dw-left{left:5vw;right:5vw;top:11vh;width:auto;transform:none;text-align:center}.dw-left .dw-verse{text-align:center;font-size:clamp(22px,5.6vw,30px)}.dw-row{margin:0 auto}}
  @media (prefers-reduced-motion:reduce){.dw-row::after{animation:none!important;transform:none}}
  .dw .dw-streams{position:static;width:min(60vw,44vh);height:min(60vw,44vh);flex:none}
  .dw-streams path{fill:none;stroke-width:3;stroke-linecap:round;stroke-dasharray:60 340;animation:dw-flow 12s linear infinite}
  .dw-streams circle{animation:dw-bloom 6s ease-in-out infinite}
  .dw-sci{max-width:30em;margin:6px auto 0;font-size:17px;line-height:1.5;color:#cfe4f2}
  .dw-sci b{display:block;margin-bottom:4px;font-size:12px;letter-spacing:.25em;color:#8fd0c8;font-weight:500}
  .dw-cap{min-height:4em;max-width:32em;line-height:1.5;transition:opacity .6s}
  .dw-light{position:absolute;left:0;top:0;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;pointer-events:none;
    background:radial-gradient(#f4dca0,rgba(232,194,122,0) 70%);opacity:0;transition:opacity .6s}
  .dw-rip{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border:1px solid rgba(232,194,122,.7);border-radius:50%;
    pointer-events:none;animation:dw-rip 2.4s ease-out forwards}
  .dw-drawer{position:absolute;left:0;right:0;bottom:0;max-height:65%;overflow:auto;background:#0a0d1c;padding:12px 20px 24px;
    text-align:left;line-height:1.5;z-index:3;touch-action:pan-y}
  .dw-drawer a{color:#e8c27a}
  @media (min-width:900px){.dw-drawer{left:auto;top:0;width:380px;max-height:none;padding-top:56px}}
  @keyframes dw-fadein{from{opacity:0}to{opacity:1}}
  @keyframes dw-rise{0%{transform:translateY(0);opacity:0}15%{opacity:.85}100%{transform:translateY(-720px);opacity:0}}
  @keyframes dw-fall{0%{transform:translateY(0);opacity:0}15%{opacity:.85}100%{transform:translateY(720px);opacity:0}}
  @keyframes dw-rippl{0%{transform:scale(.3);opacity:.6}100%{transform:scale(5);opacity:0}}
  @keyframes dw-bloom{0%,100%{opacity:.15}50%{opacity:1}}
  @keyframes dw-breathe{0%,100%{transform:scale(.86)}50%{transform:scale(1.1)}}
  @keyframes dw-spin{to{transform:rotate(360deg)}}
  @keyframes dw-rip{from{transform:scale(1);opacity:.8}to{transform:scale(14);opacity:0}}
  @media (prefers-reduced-motion:reduce){.dw-visual *,.dw-rip,.dw-streams *{animation:none!important}.dw-bg *{animation:none!important}.dw-bg .bg-l{opacity:1}.dw-ch,.dw-credit,.dw-fade{animation:none;opacity:1}.dw-cam,.dw-l{transition:none}}`;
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

  let box = null, data = null, timer = null, bars = null, grade = '', T = [], bgEl = null;
  const later = (ms, fn) => { T.push(setTimeout(fn, ms)); };
  const first = map.querySelector('.bm-light');
  const hit = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  Object.entries({ class: 'dw-hit', cx: first.getAttribute('cx'), cy: first.getAttribute('cy'), r: 16,
    tabindex: 0, role: 'button', 'aria-label': 'Open Doorway 01' }).forEach(([k, v]) => hit.setAttribute(k, v));
  first.parentNode.appendChild(hit);

  const leave = () => {
    clearInterval(timer); timer = null;
    T.forEach(clearTimeout); T = []; bars = null; grade = ''; bgEl = null;
    if (box) {
      box.remove(); box = null; hit.focus();
      map.style.transition = 'none'; map.style.transform = ''; map.style.opacity = '0';
      requestAnimationFrame(() => requestAnimationFrame(() => { map.style.transition = 'opacity 1s ease'; map.style.opacity = ''; }));
    }
  };

  async function open() {
    if (box) return;
    box = make('div', '', 'dw');
    world.appendChild(box);
    new Image().src = artUrl.href;
    // shot 1: fly into the star
    const r = first.getBoundingClientRect(), m = map.getBoundingClientRect();
    map.style.transformOrigin = (r.left + r.width / 2 - m.left) + 'px ' + (r.top + r.height / 2 - m.top) + 'px';
    map.style.transition = 'transform 2.6s cubic-bezier(.5,0,.9,.4), opacity 2.6s ease-in';
    map.style.transform = 'scale(28)';
    map.style.opacity = '0';
    box.style.opacity = '0';
    box.style.transition = 'opacity 1.4s ease 1.6s, background 2s ease';
    requestAnimationFrame(() => { if (box) box.style.opacity = '1'; });
    try {
      if (!data) {
        const res = await fetch(dataUrl);
        if (!res.ok) throw new Error(res.status);
        data = await res.json();
      }
      threshold(data.doorways[0]);
    } catch (e) {
      if (box) box.replaceChildren(make('p', 'This doorway could not load. Check your connection and try again.'), button('Back to the Sky', leave));
    }
  }

  function threshold(d) {
    if (!box) return;
    const enterBtn = button('Enter', () => (d.film ? film(d) : inside(d, false)));
    box.replaceChildren(
      make('p', 'Doorway 01 of 112'), make('h2', d.title), make('p', d.bestFor),
      make('p', 'Gentle: ' + data.safetyLevels[d.safety]),
      enterBtn, button('Read research first', () => inside(d, true)), button('Back to the Sky', leave));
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

  // ---------- the film: shots 2 and 3 ----------
  function calm() {
    T.forEach(clearTimeout); T = []; clearInterval(timer); timer = null; bars = null; bgEl = null;
    box.style.background = '#2a1c0e';
    box.replaceChildren(make('p', 'Open your eyes, look around the room, and feel your feet on the floor.', 'dw-cap'), button('Back to the Sky', leave));
  }
  function stage(...nodes) {
    [...box.children].forEach((c) => { if (c !== bgEl && c !== bars) c.remove(); });
    box.append(...nodes);
  }
  // verse-synced background: each layer fades in at its time (seconds) from film.bg
  function bgSvg(f) {
    const rnd = (n) => { const x = Math.sin(n * 91.7) * 43758.5453; return x - Math.floor(x); };
    const at = {};
    (f.bg || []).forEach((b) => { at[b.layer] = b.at; });
    const g = (name, inner) => (at[name] === undefined ? '' :
      '<g class="bg-l" style="animation-delay:' + at[name] + 's">' + inner + '</g>');
    let rise = '', fall = '';
    for (let i = 0; i < 46; i++) {
      const dur = (9 + rnd(i + 70) * 7).toFixed(1), dl = (-rnd(i + 140) * 14).toFixed(1), r = (1.4 + rnd(i + 210) * 2.4).toFixed(1);
      rise += '<circle cx="' + (30 + rnd(i) * 940).toFixed(0) + '" cy="640" r="' + r + '" fill="#e8c27a" style="animation:dw-rise ' + dur + 's linear ' + dl + 's infinite"/>';
      fall += '<circle cx="' + (30 + rnd(i + 300) * 940).toFixed(0) + '" cy="-40" r="' + r + '" fill="#c9d6ee" style="animation:dw-fall ' + dur + 's linear ' + dl + 's infinite"/>';
    }
    const flow = 'fill="none" stroke-width="2" stroke-dasharray="90 360" style="animation:dw-flow 9s linear infinite"';
    const html = '<svg class="dw-bg" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>' +
      '<radialGradient id="dwpt"><stop offset="0" stop-color="#f4dca0" stop-opacity=".9"/><stop offset="1" stop-color="#f4dca0" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="dwfull" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="#f4dca0" stop-opacity=".28"/><stop offset="1" stop-color="#f4dca0" stop-opacity="0"/></radialGradient></defs>' +
      g('rise', rise) + g('fall', fall) +
      g('flow', '<path d="M-40 600C260 520 420 380 520 300S800 120 1040 40" stroke="#e8c27a" ' + flow + '/><path d="M1040 600C740 520 580 380 480 300S200 120 -40 40" stroke="#c9d6ee" ' + flow + '/>') +
      g('voice', '<circle class="bg-rip" cx="500" cy="300" r="70"/><circle class="bg-rip" cx="500" cy="300" r="70" style="animation-delay:2s"/><circle class="bg-rip" cx="500" cy="300" r="70" style="animation-delay:4s"/>') +
      g('points', '<circle cx="500" cy="110" r="70" fill="url(#dwpt)" style="animation:dw-bloom 6s ease-in-out infinite"/><circle cx="500" cy="490" r="70" fill="url(#dwpt)" style="animation:dw-bloom 6s ease-in-out -3s infinite"/><circle cx="500" cy="110" r="5" fill="#fff3d6"/><circle cx="500" cy="490" r="5" fill="#fff3d6"/>') +
      g('full', '<rect width="1000" height="600" fill="url(#dwfull)"/>') + '</svg>';
    const wrap = make('div');
    wrap.innerHTML = html;
    return wrap.firstChild;
  }
  function bgImage() {
    const el = make('div', '', 'dw-bg dw-art');
    el.style.backgroundImage = 'linear-gradient(90deg,rgba(3,4,12,.78) 0,rgba(3,4,12,.5) 34%,rgba(3,4,12,.12) 62%,rgba(3,4,12,0) 80%),url("' + artUrl.href + '")';
    el.style.opacity = '0';
    el.style.transition = 'opacity 3s ease';
    requestAnimationFrame(() => requestAnimationFrame(() => { el.style.opacity = '1'; }));
    return el;
  }
  function backTop() {
    const top = make('div', '', 'dw-top');
    top.append(button('Back to the Sky', leave), button('Feel dizzy or uneasy?', calm));
    return top;
  }
  function film(d) {
    grade = d.film.grade;
    box.style.background = grade;
    bars = make('div', '', 'dw-bars');
    bars.append(make('i'), make('i'));
    bgEl = bgImage();
    box.replaceChildren(bgEl, bars, backTop());
    requestAnimationFrame(() => requestAnimationFrame(() => { if (bars) bars.classList.add('on'); }));
    later(1500, () => titleCard(d));
  }
  function titleCard(d) {
    if (!box) return;
    const wrap = make('div', '', 'dw-verse');
    const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter('hi', { granularity: 'grapheme' }) : null;
    let n = 0;
    d.verse.devanagari.split('\n').forEach((lineText) => {
      const row = make('div', '', 'dw-row');
      row.style.setProperty('--d', (n * 0.07).toFixed(2) + 's');
      const parts = seg ? [...seg.segment(lineText)].map((x) => x.segment) : lineText.split(/(\s+)/);
      parts.forEach((ch) => {
        const sp = make('span', ch, 'dw-ch');
        sp.style.animationDelay = (n++ * 0.07).toFixed(2) + 's';
        row.append(sp);
      });
      wrap.append(row);
    });
    const left = make('div', '', 'dw-left');
    left.append(wrap, make('p', d.film.credit, 'dw-credit'));
    stage(backTop(), left);
    later(11500, () => origins(d));
  }
  function origins(d) {
    if (!box) return;
    const f = d.film;
    const streams = make('div');
    streams.innerHTML = '<svg class="dw-streams" viewBox="0 0 200 200" aria-hidden="true">' +
      '<path stroke="#e8c27a" d="M100 170C40 140 40 60 100 30"/><path stroke="#c9d6ee" d="M100 30C160 60 160 140 100 170"/>' +
      '<circle cx="100" cy="30" r="6" fill="#e8c27a"/><circle cx="100" cy="170" r="6" fill="#c9d6ee" style="animation-delay:-3s"/></svg>';
    const cap = make('p', '', 'dw-cap');
    const sci = make('div', '', 'dw-sci');
    sci.hidden = true;
    stage(backTop(), streams, cap, sci);
    f.origins.forEach((st) => later(st.t * 1000, () => {
      if (!box) return;
      const target = st.science ? sci : cap;
      if (st.science) { cap.textContent = ''; sci.replaceChildren(make('b', 'SCIENCE'), document.createTextNode(st.text)); sci.hidden = false; }
      else { sci.hidden = true; cap.textContent = st.text; }
      target.classList.remove('dw-fade');
      void target.offsetWidth;
      target.classList.add('dw-fade');
    }));
    later(f.originsSeconds * 1000, () => inside(d, false));
  }

  function inside(d, research) {
    clearInterval(timer);
    box.style.background = grade;
    if (bars) bars.classList.remove('on');
    if (bgEl) { bgEl.style.transition = 'opacity 2s'; bgEl.style.opacity = '.25'; }
    let i = 0, paused = false;
    const top = make('div', '', 'dw-top');
    const ground = button('Feel dizzy or uneasy?', () => {
      box.style.background = '#2a1c0e';
      setCap('Open your eyes, look around the room, and feel your feet on the floor.');
    });
    top.append(button('Back to the Sky', leave), ground);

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
      box.style.background = grade;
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

    const dock = make('div', '', 'dw-dock');
    dock.append(pause, make('i'), button('Source, Sanskrit and science', () => { drawer.hidden = !drawer.hidden; }));
    stage(top, visual, cap, dock, light, drawer);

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
