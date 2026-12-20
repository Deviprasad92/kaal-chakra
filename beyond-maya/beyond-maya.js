(function () {
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  };

  const QUARTERS = ['Breath', 'Sound', 'Sight', 'Body and Senses', 'Emotion', 'Space and Void', 'Everyday Life'];
  const COLORS = ['#f4dca0', '#e8b27a', '#c9d6ee', '#8fd0c8', '#e59aa8', '#a99cf0', '#ffffff'];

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

  // The Inner Sky: a lotus of 7 rings x 16 doors = 112 (ring 0, door 0 is Doorway 01)
  const polar = (r, t) => [r * Math.cos(t), r * Math.sin(t)];
  for (let k = 0; k < 7; k++) {
    const r = 105 + k * 54;
    const wrap = el('g', { class: 'bm-bloom' });
    wrap.style.animationDelay = (2.6 + k * 0.35).toFixed(2) + 's';
    const spin = el('g', { class: 'bm-spin' });
    spin.style.animationDuration = (300 + k * 60) + 's';
    if (k % 2) spin.style.animationDirection = 'reverse';
    spin.appendChild(el('circle', { class: 'bm-track', r }));
    let d = '';
    const doors = [];
    for (let j = 0; j < 16; j++) {
      const t = -Math.PI / 2 + (j / 16) * Math.PI * 2 + k * (Math.PI / 16);
      const p0 = polar(r, t), p1 = polar(r + 44, t), m = polar(r + 22, t);
      const px = -Math.sin(t) * 15, py = Math.cos(t) * 15;
      d += 'M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) +
        'Q' + (m[0] + px).toFixed(1) + ' ' + (m[1] + py).toFixed(1) + ' ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) +
        'Q' + (m[0] - px).toFixed(1) + ' ' + (m[1] - py).toFixed(1) + ' ' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1);
      const c = el('circle', {
        class: k === 0 && j === 0 ? 'bm-light first' : 'bm-light',
        cx: p0[0].toFixed(1), cy: p0[1].toFixed(1),
        r: k === 0 && j === 0 ? 8 : 3.6, 'data-name': QUARTERS[k]
      });
      c.style.fill = COLORS[k];
      doors.push(c);
    }
    const petals = el('path', { class: 'bm-petals', d });
    petals.style.stroke = COLORS[k];
    petals.style.fill = COLORS[k];
    spin.appendChild(petals);
    doors.forEach((c) => spin.appendChild(c));
    wrap.appendChild(spin);
    svg.appendChild(wrap);
  }
  svg.appendChild(el('circle', { class: 'bm-core', r: 12 }));

  const line = document.createElement('p');
  line.className = 'bm-line';
  line.textContent = 'Take one slow breath.';

  const title = document.createElement('p');
  title.className = 'bm-title';
  title.innerHTML = '<span>The Inner Sky</span><small>Touch a light.</small>';

  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'bm-back';
  back.textContent = 'Return to AEONARA';

  world.append(svg, line, title, back);
  document.body.append(enter, world);

  // place the button in the Explore row, right after History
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

  const doorway = document.createElement('script');
  doorway.src = 'beyond-maya/doorway.js';
  document.body.appendChild(doorway);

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
