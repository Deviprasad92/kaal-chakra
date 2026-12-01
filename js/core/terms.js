/* terms.js — the language layer. Vedic mode shows the Vedic/Scripture names; Science mode shows plain English names for the SAME numbers.
   Nothing here touches a calculation: engines keep returning Vedic names, and T() only changes what is displayed. */
import { isVedic } from './mode.js';
import { NAKSHATRAS, TITHIS, VAARS } from '../time-engines/lunar-stellar.js';
import { RASHIS, RITUS } from '../time-engines/solar-divine.js';

const ord = (n) => n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const list = (keys, vals) => Object.fromEntries(keys.map((k, i) => [k, vals[i]]));

const SCI = {
  // micro time (Base: 1 Lita / Lata = 24 s)
  Lita: 'Breath (24s)', Lata: 'Breath (24s)', Danda: '24-min block', Muhurta: '48-min block', Ghadi: '48-min block', Prahara: 'Watch', Ratradibasa: 'Day-night',
  Puraka: 'Inhale (8s)', Kumbhaka: 'Hold (8s)', Rechaka: 'Exhale (8s)',
  Pratah: 'Morning', Madhyahna: 'Midday', Aparahna: 'Afternoon', Sayahna: 'Evening',
  Pradosha: 'Dusk', Nishitha: 'Midnight', Triyama: 'Late night', Usha: 'Pre-dawn',
  Suryodaya: 'Sunrise', Suryast: 'Sunset',
  // sky
  Vaar: 'Weekday', Tithi: 'Lunar day', Karana: 'Half lunar day', Yoga: 'Luni-solar union', Nakshatra: 'Lunar mansion',
  Paksha: 'Moon half', Shukla: 'Waxing', Krishna: 'Waning', Purnima: 'Full Moon', Amavasya: 'New Moon', Masa: 'Lunar month',
  Rashi: 'Zodiac sign', 'Rashi (Sun)': 'Sun sign (sidereal)', Ritu: 'Season', Ayana: 'Solstice half', 'Ayana progress': 'Solstice half progress',
  Uttarayana: 'Northward leg', Dakshinayana: 'Southward leg', 'Deva Day': 'Sun in north', 'Deva Night': 'Sun in south',
  'Manushya Varsha': 'Year', Navagraha: 'Planets', 'Navagraha · live sky': 'Planets · live sky',
  Surya: 'Sun', Chandra: 'Moon', Mangala: 'Mars', Budha: 'Mercury', Brihaspati: 'Jupiter', Shukra: 'Venus', Shani: 'Saturn', Rahu: 'North node', Ketu: 'South node',
  // cosmic & pralaya hierarchy (Odia Scripture)
  Yuga: 'Age', 'Chatur-Yuga': 'Age cycle', 'Guru-Yuga': 'Age cycle', Manvantara: 'Cycle', Manvantaras: 'Cycles', Sandhi: 'Interval', 'Brahma Night': 'Creator’s night',
  'Brahma Day (Kalpa)': 'Creator’s day', 'Brahma’s Life': 'Creator’s lifespan', 'Brahma year': 'Creator’s year',
  'Sadashiva Day': 'Dissolver’s day', 'Niranjana Year': 'Unmanifest year', 'Parama Shunyamandala': 'Timeless Void (Time = 0)',
  Satya: 'Age I', Treta: 'Age II', Dwapara: 'Age III', Kali: 'Age IV',
  'Kali Yuga elapsed': 'Age IV elapsed', 'Kali Yuga remaining': 'Age IV remaining', 'Maha-Pralaya in': 'Great Dissolution in', 'Simulate Maha-Pralaya': 'Simulate Great Dissolution',
  // Pralaya clouds & Panchabhuta dissolution
  Avartaka: 'East Cloud (Milk Ocean)', Drona: 'South Cloud (Ghee Ocean)', Pushkara: 'West Cloud (Sugarcane Ocean)', Samvartaka: 'North Cloud',
  Prithvi: 'Earth', Jala: 'Water', Agni: 'Fire', Pavana: 'Air', 'Nirakara Shunya': 'Formless Void',
  // phrases that sit in the page as fixed labels
  'Micro · Lita → Day': 'Micro · Breath → Day', 'Sky · Tithi → Year': 'Sky · Lunar day → Year', 'Cosmic · Yuga → Brahma': 'Cosmic · Age → Creator',
  ...list(VAARS, ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']),
  ...list(TITHIS, TITHIS.map((_, i) => ord(i + 1))),
  ...list(RASHIS, ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces']),
  ...list(RITUS, ['Pre-winter', 'Winter', 'Spring', 'Summer', 'Monsoon', 'Autumn']),
  ...list(NAKSHATRAS, NAKSHATRAS.map((_, i) => `Mansion ${i + 1}`)),
};

export const TERMS = SCI;

/** The name to show in the current mode. Unknown names pass through unchanged. */
export const T = (name) => (isVedic() ? name : (SCI[name] ?? name));

// Fixed labels already in index.html: only these places are rewritten, so live values (which main.js repaints) are never touched.
const STATIC = '.row > span, small, .breath-legend span, .bar-cap span, .sub-title, .legend span, #pralayaBtn';
const originals = new WeakMap(); // text node -> its Vedic text

export function applyTerms(root = document) {
  root.querySelectorAll(STATIC).forEach((el) => {
    el.childNodes.forEach((n) => {
      if (n.nodeType !== 3) return;
      const vedic = originals.get(n) ?? n.data.trim();
      if (!(vedic in SCI)) return;
      originals.set(n, vedic);
      const want = isVedic() ? vedic : SCI[vedic];
      if (n.data.trim() !== want) n.data = n.data.replace(n.data.trim(), want);
    });
  });
}

export function initTerms() {
  applyTerms();
  window.addEventListener('aeonara:mode', () => applyTerms());
}
