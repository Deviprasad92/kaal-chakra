/* AEONARA - History VIEW controller.
   History is not a page: it is a second view of the same wheel. This file only switches the body class
   (the CSS dissolves the clock HUD), tells the wheel to dissolve to History, and shows the story card. */
import { renderStoryCard } from './history-card.js';

export function initHistoryView(astro) {
  const body = document.body;
  const btn = document.getElementById('historyBtn');
  const card = document.getElementById('histCard');
  const cardBody = document.getElementById('histCardBody');
  const closeBtn = document.getElementById('histCardClose');
  if (!btn || !card || !cardBody) return null;
  let on = false;

  function openCard(nd) {
    astro.history.setSelected(nd.id);
    renderStoryCard(cardBody, nd, openCard);
    card.scrollTop = 0;
    card.classList.add('open');
  }
  function closeCard() {
    card.classList.remove('open');
    astro.history.setSelected(null);
  }
  function setView(next) {
    if (next === on) return;
    on = next;
    body.classList.toggle('history-mode', on);
    btn.classList.toggle('on', on);
    btn.setAttribute('aria-pressed', String(on));
    astro.setHistoryView(on);
    if (!on) closeCard();
  }

  btn.onclick = () => setView(!on);
  if (closeBtn) closeBtn.onclick = closeCard;
  // the View buttons (Micro, Celestial, Cosmic, All Rings) are clock views: pressing one leaves History
  document.querySelectorAll('[data-focus]').forEach((b) => b.addEventListener('click', () => setView(false)));
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !on) return;
    const about = document.getElementById('aboutModal');
    if (about && !about.hidden) return; // the About dialog handles its own Escape
    if (card.classList.contains('open')) closeCard(); else setView(false);
  });
  if (new URLSearchParams(location.search).get('view') === 'history') setView(true); // direct link: aeonara.in/?view=history

  return {
    setView,
    isOn: () => on,
    // called by the wheel when a history node is clicked; a ghost node (clock view) switches to History first
    onNode(nd, inHistory) { if (!inHistory) setView(true); openCard(nd); },
  };
}
