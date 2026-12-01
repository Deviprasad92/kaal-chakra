# KAAL-CHAKRA — The Cosmic Pralaya Calendar & Eternal Codex

🌐 **Live Website:** [https://aeonara.in](https://aeonara.in) — *AEONARA: The Cosmic Time Engine*

A 100% client-side clock of cosmic time: one 24-second breath (**Lita**) scaled up to Brahma's life and **Maha-Pralaya**.
Vanilla HTML/CSS/ES-modules. No build step, no backend.

## Run locally
ES modules need a server (not `file://`):
```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Publish on GitHub Pages
```bash
git init && git add . && git commit -m "KAAL-CHAKRA: phase 1"
git branch -M main
git remote add origin https://github.com/<you>/kaal-chakra.git
git push -u origin main
```
GitHub → Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)`.

## Structure
| Path | Job |
|---|---|
| `js/main.js` | clock bus: simulated time, engines → HUD + astrolabe |
| `js/time-engines/geo-location.js` | timezone→coords (no popup), NOAA Suryodaya/Suryast, shared Sun maths |
| `js/core/units.js` | the only measured constant (Lita = 24 s); Danda, Muhurta, Prahara and the day derive from it |
| `js/core/cosmic-constants.js` | Yuga/Manvantara/Kalpa constants and the active Brahma-life scheme |
| `js/time-engines/micro-time.js` | Lita · Danda · Muhurta · Prahara from local sunrise |
| `js/time-engines/lunar-stellar.js` | Vaar · Tithi · Karana · Nakshatra (Lahiri sidereal) |
| `js/time-engines/solar-divine.js` | Rashi · Ritu · Ayana · 9 Navagrahas |
| `js/time-engines/cosmic-yugas.js` | Yugas → Manvantara → Brahma → Maha-Pralaya (BigInt) |
| `js/data/cosmic-codex.js` | 14 Manus, 7 Laws (text to inscribe), 10 Avatars |
| `js/visuals/*`, `js/audio/*` | astrolabe canvas, Pralaya sequence, 432Hz + 40Hz ambience |

## Accuracy notes
- Sunrise/sunset: NOAA algorithm. Moon: Meeus ch. 47, ~0.01°. Planets: Schlyter low-precision elements, ~1–2°. Rahu/Ketu: mean node.
- Sidereal positions use the Lahiri ayanamsa. Ritu mapping is an assumption (see `solar-divine.js`).
- **Brahma's life**: `ACTIVE_SCHEME` in `js/core/cosmic-constants.js` is `'standard'` (100 Brahma years, now in year 51) or `'brief'` (1,830,000 Brahma years, Saptakhanda Haribansha).
- Manu data marked `verified:false` must be cross-checked with your source.

## Roadmap
Phase 1 (this): engines + HUD + astrolabe + Pralaya + audio. Next: planet/Manu click inspector on canvas, log-scale scrubber, the 7 Laws text, polish.

## UI layout (v2)
- `index.html`: all markup (top bar, toolbar, side cards, dock, modal, drawer).
- `css/void-theme.css`: full design system (buttons, cards, toolbar, dock, responsive rules).
- `js/visuals/astrolabe-canvas.js` `layout()`: fits the whole 17-ring wheel between the side cards, toolbar and dock.
- `js/visuals/codex-inspector.js`: wires the Explore modes and the Sakshi view; no injected CSS any more.
