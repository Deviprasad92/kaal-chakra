(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  const enter = document.createElement('button');
  enter.type = 'button';
  enter.className = 'bm-enter';
  enter.textContent = 'Beyond Maya';

  const world = document.createElement('div');
  world.className = 'bm';
  world.setAttribute('role', 'dialog');
  world.setAttribute('aria-label', 'Beyond Maya');

  const svg = el('svg', { viewBox: '-500 -500 1000 1000', 'aria-hidden': 'true' });
  svg.appendChild(el('circle', { class: 'bm-ring', r: 120 }));

  // 112 lights in 7 clusters of 16
  const lights = el('g', {});
  for (let q = 0; q < 7; q++) {
    const a = (q / 7) * Math.PI * 2 - Math.PI / 2;
    const cx = Math.cos(a) * 320, cy = Math.sin(a) * 320;
    for (let i = 0; i < 16; i++) {
      const r = 18 * Math.sqrt(i + 0.6), t = i * 2.39996 + q;
      const c = el('circle', {
        class: 'bm-light',
        cx: (cx + Math.cos(t) * r).toFixed(1),
        cy: (cy + Math.sin(t) * r).toFixed(1),
        r: i % 5 === 0 ? 5 : 3.2
      });
      c.style.animationDelay = (2.5 + Math.random() * 0.5).toFixed(2) + 's';
      lights.appendChild(c);
    }
  }
  svg.appendChild(lights);

  const line = document.createElement('p');
  line.className = 'bm-line';
  line.textContent = 'Take one slow breath.';

  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'bm-back';
  back.textContent = 'Return to AEONARA';

  world.append(svg, line, back);
  document.body.append(enter, world);
  const doorway = document.createElement('script');
  doorway.src = 'beyond-maya/doorway.js';
  document.body.appendChild(doorway);
  /// place the button in the Explore row, right after History
  const history = [...document.querySelectorAll('button, a')].find((b) => /^\s*history\s*$/i.test(b.textContent));
  if (history) {
    history.after(enter);
    enter.classList.add('in-bar');
  }
  // show the button only while the HUD is visible (hidden during the intro)
  const dock = [...document.querySelectorAll('button')].find((b) => /manvantaras/i.test(b.textContent));
  if (dock) setInterval(() => {
    let seen = 1;
    for (let n = dock; n && n !== document.body; n = n.parentElement) {
      const s = getComputedStyle(n);
      seen *= s.visibility === 'hidden' ? 0 : Number(s.opacity);
    }
    enter.style.visibility = seen < 0.5 ? 'hidden' : '';
  }, 500);

  const open = () => { world.classList.add('on'); back.focus(); };
  const close = () => { world.classList.remove('on'); enter.focus(); };

  enter.addEventListener('click', (e) => { e.stopPropagation(); open(); });
  back.addEventListener('click', close);
  // keep clicks, scroll and touch from reaching the wheel underneath
  ['click', 'pointerdown', 'pointermove', 'wheel', 'touchstart', 'touchmove'].forEach((type) =>
    world.addEventListener(type, (e) => e.stopPropagation(), { passive: true }));
  window.addEventListener('keydown', (e) => {
    if (!world.classList.contains('on')) return;
    if (e.key === 'Escape' && !world.querySelector('.dw')) close();
    e.stopPropagation();
  }, true);
})();
