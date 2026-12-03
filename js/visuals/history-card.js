/* AEONARA - History story card renderer.
   DOM only: no globals, no listeners, no selection logic. The caller owns
   open/close state, so the standalone /history/ page and the main wheel's
   History view can share exactly the same card. */
import { RINGS, TAG_LABELS, CONFIDENCE_LABELS, nodeById } from '../data/history-nodes.js';

const h = (tag, cls, text, parent) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  if (parent) parent.appendChild(e);
  return e;
};

// Short nodes keep `when` as a string, full cards keep an object with a label.
export const whenText = (n) => (typeof n.when === 'string' ? n.when : n.when.label);

/* Fill `body` with the story card for node `nd`.
   onOpen(node) is called when a "Connected stories" button is pressed. */
export function renderStoryCard(body, nd, onOpen) {
  body.replaceChildren();
  const rg = RINGS.find((r) => r.r === nd.ring);
  const top = h('div', 'c-top', null, body);
  h('span', 'c-id', nd.id, top);
  h('span', `chip tag-${nd.tag}`, TAG_LABELS[nd.tag], top);
  if (nd.confidence) h('span', 'chip conf', CONFIDENCE_LABELS[nd.confidence], top);
  h('div', 'c-ring', `R${rg.r} · ${rg.name}`, body);

  if (nd.visual) {
    const [a, b, c] = nd.visual.palette;
    const sc = h('div', 'scene', null, body);
    sc.style.background = `radial-gradient(circle at 50% 80%, ${c}cc 0, ${c}00 48%), linear-gradient(180deg, ${a}, ${b})`;
    sc.style.position = 'relative';
    sc.style.overflow = 'hidden';
    const cap = h('b', '', nd.visual.caption, sc);
    const sub = h('small', '', `Illustration placeholder: ${nd.visual.scene}`, sc);

    const img = document.createElement('img');
    img.alt = nd.visual.caption || nd.name;
    img.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .3s ease;z-index:1;';
    img.onload = () => {
      img.style.opacity = '1';
      sub.style.display = 'none';
      cap.style.cssText = 'position:relative;z-index:2;background:rgba(12,10,8,0.72);color:#f5ebd6;padding:3px 8px;border-radius:4px;font-size:11px;backdrop-filter:blur(2px);';
    };
    img.onerror = () => { img.remove(); };
    img.src = `/assets/history/${nd.id}.png?v=3`;
    sc.appendChild(img);
  }
  h('h2', 'c-name', nd.name, body);
  if (nd.subtitle) h('div', 'c-sub', nd.subtitle, body);
  if (nd.tagline) h('p', 'c-tag', nd.tagline, body);
  h('div', 'c-when', whenText(nd), body);

  if (nd.status !== 'full') {
    h('p', 'c-soon', 'This story card is still being written. It will open here with its full story, science and spiritual sides, in a later step.', body);
    return;
  }

  const ch = h('div', 'c-sec', null, body);
  h('h3', '', nd.character.heading || 'The People Behind It', ch);
  h('p', '', nd.character.name, ch).style.fontWeight = '700';
  h('div', 'role', nd.character.role, ch);
  h('p', '', nd.character.bio, ch);

  const two = h('div', 'two', null, body);
  const sci = h('div', 'lens sci', null, two);
  h('h4', '', nd.kind === 'Philosopher' ? 'History says' : 'Science says', sci); h('strong', '', nd.science.title, sci); h('p', '', nd.science.text, sci);
  if (nd.science.evidence && nd.science.evidence.length) { const ul = h('ul', '', null, sci); nd.science.evidence.forEach((t) => h('li', '', t, ul)); }
  if (nd.spiritual) {
    const spi = h('div', 'lens spi', null, two);
    h('h4', '', 'Tradition says', spi); h('strong', '', nd.spiritual.title, spi); h('p', '', nd.spiritual.text, spi);
    if (nd.spiritual.source) h('div', 'src', `Source: ${nd.spiritual.source}`, spi);
  } else { two.style.gridTemplateColumns = '1fr'; }

  if (nd.teachings && nd.teachings.length) {
    const te = h('div', 'c-sec', null, body);
    h('h3', '', 'Teachings', te);
    const ul = h('ul', '', null, te);
    nd.teachings.forEach((t) => h('li', '', t, ul));
  }
  if (nd.works && nd.works.length) {
    const wk = h('div', 'c-sec', null, body);
    h('h3', '', 'Works', wk);
    const ul = h('ul', '', null, wk);
    nd.works.forEach((t) => h('li', '', t, ul));
  }

  const tt = h('div', 'c-sec', null, body);
  h('h3', '', 'Time taken', tt);
  h('p', '', nd.timeTaken.label, tt).style.fontWeight = '700';
  h('p', '', nd.timeTaken.text, tt);

  const ts = h('div', 'c-sec', null, body);
  h('h3', '', 'Thought shift', ts);
  const sh = h('div', 'shift', null, ts);
  h('div', 'from', nd.thoughtShift.from, sh); h('span', '', '→', sh); h('div', 'to', nd.thoughtShift.to, sh);

  const cons = (nd.connections || []).map(nodeById).filter(Boolean);
  if (cons.length) {
    const cs = h('div', 'c-sec', null, body);
    h('h3', '', 'Connected stories', cs);
    const l = h('div', 'links', null, cs);
    cons.forEach((cn) => { const b = h('button', '', cn.name, l); b.onclick = () => onOpen(cn); });
  }
}
