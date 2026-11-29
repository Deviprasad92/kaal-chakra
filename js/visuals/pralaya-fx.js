/* pralaya-fx.js — Maha-Pralaya: everything dissolves into the rising Mahajal, falls silent (Shunya),
   then a single gold point re-ignites the first Lita. Visuals are CSS-driven (see animations.css). */
let running = false;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function simulatePralaya({ onShunya, onRebirth } = {}) {
  if (running) return; running = true;
  const b = document.body;
  b.classList.add('pralaya');           // UI fades, Mahajal rises
  await wait(9000);
  b.classList.remove('pralaya'); b.classList.add('shunya'); onShunya?.();  // the Void
  await wait(4500);
  b.classList.remove('shunya'); b.classList.add('opening'); onRebirth?.(); // first Lita again
  await wait(3500);
  b.classList.remove('opening'); running = false;
}
