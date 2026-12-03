/* pralaya-fx.js — Cinematic Maha-Pralaya:
   Stage 1 (0-8s): Rising Mahajal (Cosmic Ocean) engulfs planets, stars & rings.
   Stage 2 (8-12.5s): Shunya (Absolute Void & Silence).
Stage 3 (12.5-16s): Prana-Bindu re-ignites the first Lita. */
import { BRAHMA_AGE_YEARS, fmtBig } from '../core/cosmic-constants.js';
let running = false;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function simulatePralaya({ onShunya, onRebirth } = {}) {
  if (running) return;
  running = true;
  const b = document.body;

  // Create temporary full-screen dissolution canvas
  const fx = document.createElement('canvas');
  Object.assign(fx.style, {
    position: 'fixed', inset: '0', width: '100vw', height: '100vh',
    zIndex: '9999', pointerEvents: 'none', transition: 'opacity 1.2s ease'
  });
  document.body.appendChild(fx);
  const ctx = fx.getContext('2d');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const resize = () => { fx.width = innerWidth * dpr; fx.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  resize();

  let phase = 'mahajal'; // 'mahajal' -> 'shunya' -> 'rebirth' -> 'done'
  const tStart = performance.now();

  function render(now) {
    if (phase === 'done') return;
    const w = innerWidth, h = innerHeight, elapsed = (now - tStart) / 1000;
    ctx.clearRect(0, 0, w, h);

    if (phase === 'mahajal') {
      const p = Math.min(1, elapsed / 8.5);
      // Darken sky into deep abyssal blue-black
      ctx.fillStyle = `rgba(3, 6, 16, ${p * 0.96})`;
      ctx.fillRect(0, 0, w, h);

      // Rising Mahajal wave
      const waterY = h * (1.05 - p * 1.15);
      const grad = ctx.createLinearGradient(0, waterY - 80, 0, h);
      grad.addColorStop(0, 'rgba(79, 209, 197, 0.25)');
      grad.addColorStop(0.25, 'rgba(14, 32, 56, 0.92)');
      grad.addColorStop(1, 'rgba(3, 3, 5, 1)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 24) {
        const wave = Math.sin(x * 0.008 + elapsed * 3.2) * 16 + Math.cos(x * 0.015 - elapsed * 2.1) * 10;
        ctx.lineTo(x, waterY + wave);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Poetic cosmic inscription
      ctx.textAlign = 'center';
      ctx.font = '12px "JetBrains Mono", monospace';
      ctx.fillStyle = `rgba(226, 192, 125, ${Math.sin(p * Math.PI) * 0.85})`;
      ctx.fillText(`${fmtBig(BRAHMA_AGE_YEARS)} BRAHMA YEARS COMPLETE · SURYA, CHANDRA & GRAHAS DISSOLVE INTO MAHAJAL`, w / 2, h * 0.46);
    } else if (phase === 'shunya') {
      ctx.fillStyle = '#030305';
      ctx.fillRect(0, 0, w, h);
      const sp = Math.min(1, (elapsed - 8.5) / 4.2);
      ctx.textAlign = 'center';
      ctx.font = '13px "JetBrains Mono", monospace';
      ctx.fillStyle = `rgba(222, 219, 208, ${Math.sin(sp * Math.PI) * 0.75})`;
      ctx.fillText('SHUNYA · THE SILENT VOID', w / 2, h / 2);
    } else if (phase === 'rebirth') {
      const rp = Math.min(1, (elapsed - 12.7) / 3.3);
      ctx.fillStyle = `rgba(3, 3, 5, ${1 - rp})`;
      ctx.fillRect(0, 0, w, h);

      // First Lita singularity ignites at center
      const r = 4 + rp * 48;
      const g = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, r * 3);
      g.addColorStop(0, `rgba(226, 192, 125, ${1 - rp * 0.4})`);
      g.addColorStop(0.4, `rgba(226, 192, 125, ${0.35 * (1 - rp)})`);
      g.addColorStop(1, 'rgba(226, 192, 125, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, r * 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillStyle = `rgba(226, 192, 125, ${Math.sin(rp * Math.PI) * 0.9})`;
      ctx.fillText('PURAKA · THE FIRST BREATH (LITA) BEGINS AGAIN', w / 2, h / 2 + 54);
    }
    if (phase !== 'done') requestAnimationFrame(render);
  }
  requestAnimationFrame(render);

  b.classList.add('pralaya');
  await wait(8500);
  phase = 'shunya';
  b.classList.remove('pralaya');
  b.classList.add('shunya');
  onShunya?.();
  await wait(4200);
  phase = 'rebirth';
  b.classList.remove('shunya');
  b.classList.add('opening');
  onRebirth?.();
  await wait(3300);
  phase = 'done';
  b.classList.remove('opening');
  fx.remove();
  running = false;
}
