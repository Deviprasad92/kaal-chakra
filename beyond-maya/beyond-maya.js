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

  // The Inner Sky: 112 stars in 7 spiral arms (arm 0, star 0 is Doorway 01)
  const lights = el('g', { class: 'bm-gal' });
  const rnd = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  for (let i = 0; i < 220; i++) {
    const r = 60 + rnd(i) * 420, t = rnd(i + 500) * Math.PI * 2;
    lights.appendChild(el('circle', {
      class: 'bm-dust', cx: (Math.cos(t) * r).toFixed(1), cy: (Math.sin(t) * r).toFixed(1),
      r: (0.8 + rnd(i + 900) * 1.4).toFixed(1)
    }));
  }
  for (let a = 0; a < 7; a++) {
    for (let j = 0; j < 16; j++) {
      const n = a * 16 + j;
      const r = 95 + j * 23.5 + (rnd(n) - 0.5) * 10;
      const t = (a / 7) * Math.PI * 2 + j * 0.22 + (rnd(n + 300) - 0.5) * 0.1;
      const c = el('circle', {
        class: 'bm-light',
        cx: (Math.cos(t) * r).toFixed(1),
        cy: (Math.sin(t) * r).toFixed(1),
        r: n === 0 ? 7 : (j % 5 === 0 ? 5 : 3.2)
      });
      c.style.animationDelay = (2.8 + rnd(n + 50) * 1.4).toFixed(2) + 's';
      lights.appendChild(c);
    }
  }
  svg.appendChild(lights);
  svg.appendChild(el('circle', { class: 'bm-core', r: 12 }));

  const line = document.createElement('p');
  line.className = 'bm-line';
  line.textContent = 'Take one slow breath.';

  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'bm-back';
  back.textContent = 'Return to AEONARA';

  const title = document.createElement('p');
  title.className = 'bm-title';
  title.innerHTML = '<span>The Inner Sky</span><small>Touch a star.</small>';

  world.append(svg, line, title, back);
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
