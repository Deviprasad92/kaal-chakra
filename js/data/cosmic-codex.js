/* cosmic-codex.js — 4-Layer Cosmic Encyclopedia (Education · Science · Jyotish · Rahasya) */
import { BRAHMA_LIFE, BRAHMA_AGE_YEARS, SCHEME, YUGAS_S, CHATUR_S, MANU_S, KALPA_S, BRAHMA_YEAR_S, BRAHMA_LIFE_S, sci, fmtBig } from '../core/cosmic-constants.js';
import { LITA_S, DANDA_S, GHADI_S, PRAHARA_S, DAY_S, LITA_PER_DANDA, DANDA_PER_DAY, LITA_PER_DAY, GHADI_PER_DAY, DANDA_PER_GHADI, LITA_PER_PRAHARA, DANDA_PER_PRAHARA, GHADI_PER_PRAHARA, PRAHARA_PER_DAY, BREATH_PHASE_S, PAKSHA_S, MASA_S, RITU_S, AYANA_S, VARSHA_S, fmtSpan, fmtInt } from '../core/units.js';

const LITA_PER_VARSHA = VARSHA_S / LITA_S; // 1,296,000
const YUGA_SECONDS = YUGAS_S.map(([n, v]) => `${n} ${sci(v)} s`).join(' · ');

export const RING_LORE = [
  {
    n: 'Lita', span: fmtSpan(LITA_S),
    kids: `One slow, conscious Yogic breath: Puraka (in) ${BREATH_PHASE_S}s + Kumbhaka (hold) ${BREATH_PHASE_S}s + Rechaka (out) ${BREATH_PHASE_S}s = ${LITA_S}s. This is 1 Lita (Lata); ${fmtInt(LITA_PER_DAY)} breaths form one complete solar day.`,
    science: `${LITA_S} SI seconds (1/${fmtInt(LITA_PER_DAY)} of a mean solar day of ${fmtInt(DAY_S)} s). Synchronizes slow pranayamic respiration (~${(60 / LITA_S).toFixed(1)} breaths/min) with Earth’s 360° axial rotation.`,
    jyotish: 'Called Prana-Lita in Swara Shastra and Saptakhanda Haribansha. Steady breath balances Ida (lunar) and Pingala (solar) nadis, governing vitality and lifespan.',
    rahasya: 'The single breath is the pendulum of existence: when Prana moves, time and the universe appear; when breath stills in Shunya, eternity is realized.'
  },
  {
    n: 'Danda', span: fmtSpan(DANDA_S),
    kids: `${LITA_PER_DANDA} Yogic breaths (Litas) make 1 Danda. There are ${DANDA_PER_DAY} Dandas in a day—just like 60 minutes in an hour.`,
    science: `${fmtInt(DANDA_S)} seconds (${(DANDA_S / DAY_S).toFixed(5)} solar days). Earth rotates exactly ${360 / DANDA_PER_DAY}° relative to the Sun during 1 Danda.`,
    jyotish: 'The core unit of Vedic horology (Ghati/Danda), historically measured using a calibrated water-clock (Ghatika-yantra) to cast precise birth charts.',
    rahasya: 'Sixty breaths dissolve into one Danda—reminding the seeker that countless passing thoughts merge into a single stream of awareness.'
  },
  {
    n: 'Muhurta', span: fmtSpan(GHADI_S),
    kids: `${DANDA_PER_GHADI} Dandas make 1 Muhurta (Ghadi, ${fmtSpan(GHADI_S)}). ${GHADI_PER_DAY} Muhurtas make one full day and night.`,
    science: `${fmtInt(GHADI_S)} seconds (1/${GHADI_PER_DAY} of a day). Earth turns ${360 / GHADI_PER_DAY}° relative to the Sun in one Muhurta, shifting local solar altitude measurably.`,
    jyotish: 'Each of the 30 Muhurtas carries a distinct planetary quality. Brahma Muhurta (two Muhurtas before sunrise) is supreme for meditation and self-inquiry.',
    rahasya: 'Every Muhurta is a sacred threshold—an invitation to step out of mechanical habit and awaken to the timeless Witness.'
  },
  {
    n: 'Prahara', span: fmtSpan(PRAHARA_S),
    kids: `A Prahara is one-eighth of a day: ${LITA_PER_PRAHARA} Litas = ${DANDA_PER_PRAHARA} Dandas = ${GHADI_PER_PRAHARA} Muhurtas = ${fmtSpan(PRAHARA_S)}. Four Praharas make the day and four make the night.`,
    science: `1/${PRAHARA_PER_DAY} of the sunrise-to-sunrise cycle (${fmtInt(PRAHARA_S)} s nominal). True local Praharas divide actual daylight and darkness into four equal quarters, shifting with season and latitude.`,
    jyotish: 'The 8 watches (Pratah, Madhyahna, Aparahna, Sayahna; Pradosha, Nishitha, Triyama, Usha) govern circadian doshas, classical ragas, and spiritual rituals.',
    rahasya: 'As the 8 watches shift light into darkness and darkness into light, the inner Sakshi (Witness) remains untouched by either.'
  },
  {
    n: 'Ratradibasa', span: fmtSpan(DAY_S),
    kids: `From today’s sunrise to tomorrow’s sunrise is 1 Ratradibasa (Divasa): ${PRAHARA_PER_DAY} Praharas = ${DANDA_PER_DAY} Dandas = ${GHADI_PER_DAY} Muhurtas = ${fmtInt(LITA_PER_DAY)} Litas.`,
    science: `One synodic solar day (~${fmtInt(DAY_S)} s), anchored topocentrically to local Suryodaya (solar disc upper limb at -0.833° accounting for atmospheric refraction).`,
    jyotish: 'A Vedic Savana day begins at local sunrise, assigning the planetary Hora lord that rules the Vaar (weekday) and sets the daily Panchanga rhythm.',
    rahasya: 'Day and night are the cosmic inhalation and exhalation of Prakriti—a complete miniature lifetime lived between two sunrises.'
  },
  {
    n: 'Tithi', span: '≈ 1 day',
    kids: 'As the Moon moves ahead of the Sun in the sky, every 12-degree step creates 1 lunar day called a Tithi.',
    science: 'Defined by the geocentric synodic elongation (λ_Moon − λ_Sun) in 12° increments, varying from ~21.5 h to ~26 h due to the Moon’s elliptical orbit.',
    jyotish: '30 Tithis govern oceanic tides, pranic fluctuations, emotional currents, and sacred observances such as Ekadashi, Purnima, and Amavasya.',
    rahasya: 'Like the waxing and waning Moon, the mind swells with desire and empties in surrender—while the light of Consciousness never diminishes.'
  },
  {
    n: 'Paksha', span: '≈ 15 days',
    kids: '15 Tithis make a fortnight (Paksha): Shukla Paksha when the Moon grows bright, and Krishna Paksha when it fades.',
    science: `Half a synodic lunar month (~14.765 days), spanning 180° of Sun–Moon angular separation. Savana scriptural count (15 Divasa): ${fmtInt(PAKSHA_S)} s.`,
    jyotish: 'Shukla Paksha (bright half) favors outward creation and expansion; Krishna Paksha (dark half) favors inward contemplation, release, and ancestral rites.',
    rahasya: 'Light and shadow are two wings of one bird; wisdom embraces both growth and dissolution with equal stillness.'
  },
  {
    n: 'Masa', span: '≈ 29.5 days',
    kids: '2 Pakshas (30 Tithis) make 1 lunar month—from one New Moon (Amavasya) to the next.',
    science: `Mean synodic month = 29.530589 days; sidereal lunar orbital period = 27.321661 days. Savana scriptural count (30 Divasa): ${fmtInt(MASA_S)} s.`,
    jyotish: 'Named after the Nakshatra occupied by the Full Moon (Chaitra, Vaishakha, Kartika, etc.), harmonizing lunar cycles with the solar calendar via Adhika Masa.',
    rahasya: 'Months turn like spokes on a wheel—forever rotating on the rim while the central hub remains completely still.'
  },
  {
    n: 'Ritu', span: '2 months',
    kids: 'Two months make 1 season (Ritu). Earth experiences 6 distinct Ritus every year.',
    science: `60° segments of Earth’s heliocentric orbit driven by its 23.44° axial obliquity. Savana scriptural count (60 Divasa): ${fmtInt(RITU_S)} s.`,
    jyotish: 'Hemanta, Shishira, Vasanta, Nidagha (Grishma), Varsha, and Sharada regulate seasonal regimen (Ritucharya) and balance Vata, Pitta, and Kapha doshas.',
    rahasya: 'Nature changes its six garments across the year, yet the Soul wearing this body remains beyond heat, cold, and change.'
  },
  {
    n: 'Ayana', span: '6 months',
    kids: 'Half a year: Uttarayana when the Sun travels north (Day of the Gods), and Dakshinayana when it travels south (Night of the Gods).',
    science: `The ~182.6-day solstice-to-solstice transit of the Sun between the Tropics of Capricorn and Cancer. Savana scriptural count (6 Masa): ${fmtInt(AYANA_S)} s.`,
    jyotish: 'Uttarayana (Deva-yana) represents ascending solar energy and spiritual awakening; Dakshinayana (Pitri-yana) represents grounding, devotion, and inwardness.',
    rahasya: 'Beyond the northern and southern paths of the Sun lies the non-dual path of Brahm, from which there is no return to bondage.'
  },
  {
    n: 'Manushya Varsha', span: '1 year',
    kids: '12 months, 6 seasons, and 2 Ayanas make 1 human year—which is just 1 single day and night for the Devas!',
    science: `Scripture counts a Savana year of 360 Divasa = ${fmtInt(VARSHA_S)} s = ${fmtInt(LITA_PER_VARSHA)} Lita as the mathematical base for cosmic cycles, whereas the true sidereal orbital year is 365.25636 days.`,
    jyotish: '1 Human Year = 1 Divya Ratradibasa (Divine Day-Night); 360 Human Years = 1 Divya Varsha, scaling human perception to celestial time.',
    rahasya: 'What feels like a full year to a human is a single breath to the Devas—proving that time is relative to the level of consciousness.'
  },
  {
    n: 'Rashi · Nakshatra · Graha', span: 'live sky',
    kids: 'The giant star-belt around Earth divided into 12 zodiac signs (Rashis), 27 star-mansions (Nakshatras), and 9 moving Grahas.',
    science: '360° ecliptic plane calibrated to the Lahiri sidereal zodiac (13°20′ per Nakshatra, 30° per Rashi) correcting for Earth’s ~25,772-year axial precession.',
    jyotish: 'The living celestial matrix (Kundali) mapping planetary resonance across the 27 Nakshatras, guiding karma, dharma, and auspicious timing.',
    rahasya: 'Yatha Pinde Tatha Brahmande: the 9 Grahas and 27 Nakshatras orbiting in the outer sky are mirrors of the subtle energies moving within your own mind.'
  },
  {
    n: 'Yuga', span: '432,000+ yrs',
    kids: 'A vast world-age. Right now we live in Kali Yuga, the 4th and shortest age of the cycle.',
    science: `Epochal spans in a 4:3:2:1 harmonic ratio (Satya 1.728M, Treta 1.296M, Dwapara 0.864M, Kali 0.432M years). In seconds: ${YUGA_SECONDS}.`,
    jyotish: 'Kali Yuga began in 3102 BCE; as Dharma declines from four pillars to one, inner devotion (Naam-Sankirtana) becomes the most direct path to liberation.',
    rahasya: 'Even in the deepest shadow of Kali Yuga, the supreme light of Brahm shines undimmed within the heart of the awakened seeker.'
  },
  {
    n: 'Chatur-Yuga', span: '4,320,000 yrs',
    kids: 'All 4 Yugas combined (Satya + Treta + Dwapara + Kali), also called Maha-Yuga or Ganda Yuga.',
    science: `4.32 × 10^6 years (12,000 Divine Years) = ${sci(CHATUR_S)} s, forming the fundamental multi-million-year harmonic block of Puranic cosmology.`,
    jyotish: 'One complete Maha-Yuga cycle of creation, preservation, decline, and renewal; 71 of these constitute a single Manvantara.',
    rahasya: 'Four ages turn like four cosmic seasons—teaching that every fall carries the seed of a golden dawn.'
  },
  {
    n: 'Manvantara', span: '306,720,000 yrs',
    kids: '71 Chatur-Yugas make 1 Manvantara (1 Ghadi of Brahma): the reign of one Manu, one Indra, and seven Saptarishis.',
    science: `3.0672 × 10^8 years (~306.7 million years) = ${sci(MANU_S)} s, closely paralleling Earth’s deep geological and supercontinent tectonic cycles.`,
    jyotish: 'We currently inhabit the 28th Chatur-Yuga of the 7th (Vaivasvata) Manvantara, guided by the Saptarishis led by Kashyapa and Vashistha.',
    rahasya: 'Empires, Indras, and entire humanities arise and vanish across Manvantaras; only the unchanging Self remains.'
  },
  {
    n: 'Brahma Day (Kalpa)', span: '4.32 billion yrs',
    kids: '1,000 Chatur-Yugas (14 Manus) equal just 1 daytime of Brahma—almost the exact age of Planet Earth!',
    science: `4.32 × 10^9 years = ${sci(KALPA_S)} s, remarkably matching Earth’s modern radiometric age (~4.54 billion years). Day + night = 2,000 Chatur-Yugas; 1 Brahma Year = 720,000 Chatur-Yugas (${sci(BRAHMA_YEAR_S)} s).`,
    jyotish: 'Across one Kalpa, Vishnu manifests the Dashavatara to restore cosmic order before Naimittika Pralaya submerges the three worlds during Brahma’s night.',
    rahasya: 'Four billion years of cosmic drama are a single waking day in Universal Consciousness.'
  },
  {
    n: 'Brahma’s Life', span: `${sci(BRAHMA_LIFE)} yrs`,
    kids: `${fmtBig(BRAHMA_AGE_YEARS)} Brahma years (${SCHEME.source}). At the end, everything melts into Mahajal and Shunya—and a new breath begins!`,
    science: `${fmtBig(BRAHMA_AGE_YEARS)} Brahma years = ${sci(BRAHMA_LIFE)} human years = ${sci(BRAHMA_LIFE_S)} s = ${sci(BRAHMA_LIFE_S / BigInt(LITA_S))} Lita—every cosmic figure strictly derived from 1 Lita = ${LITA_S} s.`,
    jyotish: 'As described in Mahapurusha Achyutananda Das’s Saptakhanda Haribansha, at Maha-Pralaya the four deluge clouds (Avartaka, Samvartaka, Drona, Pushkara) merge all realms into Mahajal.',
    rahasya: 'When Brahma, Surya, Chandra, and time itself dissolve into Shunya, what remains? You—the indestructible, eternal Brahm (Mukti).'
  }
];

export const LIVING_BEINGS = [
  ['Sthavara', 'Immovable beings: trees, plants and all that stays rooted'],
  ['Jangama', 'Moving beings: animals and humans'],
  ['Kita', 'Crawling beings: insects and worms'],
  ['Patanga', 'Flying beings: moths, birds and winged creatures']
];

export const GRAHA_LORE = {
  Surya: {
    kids: 'The Sun—our nearest star and the giver of light, warmth, and life to Earth.',
    science: 'G2V main-sequence star (1.989 × 10^30 kg); apparent ecliptic motion ~0.9856°/day; drives Earth’s climate and solar rhythms.',
    jyotish: 'Karaka of Atman (Soul), vitality, truth, authority, and the primary regulator of Vedic time (Suryodaya).',
    rahasya: 'The outer Sun illuminating the sky is merely a reflection of the self-luminous Atman shining within.'
  },
  Chandra: {
    kids: 'The Moon—Earth’s companion that lights up the night and pulls the ocean tides.',
    science: 'Mean distance 384,400 km; sidereal orbital period 27.32 days (~13.18°/day); primary driver of ocean tides and axial stability.',
    jyotish: 'Karaka of Manas (Mind), emotions, water, fertility, and the 27 Nakshatras that weave the lunar Panchanga.',
    rahasya: 'Still the restless waves of the Moon-mind, and the calm ocean reflects the infinite sky.'
  },
  Mangala: {
    kids: 'Mars—the red planet of courage, action, and fiery energy.',
    science: 'Orbital period 686.98 days; iron-oxide surface; mean sidereal motion ~0.524°/day.',
    jyotish: 'Karaka of Parakrama (courage), willpower, discipline, Agni tattva, and decisive execution.',
    rahasya: 'When raw worldly fire is turned inward through tapasya, it becomes the flame of spiritual awakening.'
  },
  Budha: {
    kids: 'Mercury—the fastest planet orbiting closest to the Sun.',
    science: 'Orbital period 87.97 days; highest orbital eccentricity among major planets; mean heliocentric speed 47.36 km/s.',
    jyotish: 'Karaka of Buddhi (discriminating intellect), speech, mathematics, and astronomical calculation.',
    rahasya: 'Intellect maps the stars, yet true wisdom begins where analytical thought bows in silence.'
  },
  Brihaspati: {
    kids: 'Jupiter—the giant guardian planet of wisdom, expansion, and truth.',
    science: 'Largest planet (11× Earth diameter, 318× Earth mass); orbital period 11.86 years (~0.083°/day).',
    jyotish: 'Deva-Guru; Karaka of Dharma, sacred scripture, higher wisdom, grace, and cosmic order.',
    rahasya: 'The outer Guru points the way, while the eternal Sadguru abides within your own awareness.'
  },
  Shukra: {
    kids: 'Venus—the brightest morning and evening star of beauty, art, and harmony.',
    science: 'Orbital period 224.7 days; retrograde axial rotation; brightest planetary body visible from Earth.',
    jyotish: 'Karaka of Rasa (devotion, beauty, art, harmony, and regenerative life force).',
    rahasya: 'Transmute fleeting sensory attraction into unconditional devotion (Prema) for the Divine.'
  },
  Shani: {
    kids: 'Saturn—the ringed planet of patience, time, and strict discipline.',
    science: 'Orbital period 29.46 years (~0.033°/day); low-density gas giant encircled by icy rings.',
    jyotish: 'Karaka of Kaala (Time), Karma, detachment, endurance, justice, and humility.',
    rahasya: 'Saturn strips away every false attachment until only the indestructible Truth survives.'
  },
  Rahu: {
    kids: 'The Moon’s North Node—an invisible shadow point where solar and lunar paths cross, causing eclipses.',
    science: 'Ascending lunar node where the Moon’s orbit crosses the ecliptic northward; regresses 360° every 18.61 years (-0.05295°/day).',
    jyotish: 'Shadow node (Chhaya Graha) of intense worldly desire, amplification, illusion (Maya), and karmic breakthroughs.',
    rahasya: 'Recognize the eclipse of Maya for what it is—a passing shadow that can never touch the real Sun.'
  },
  Ketu: {
    kids: 'The Moon’s South Node—the opposite eclipse point that symbolizes letting go.',
    science: 'Descending lunar node, locked exactly 180° opposite Rahu along the line of nodes.',
    jyotish: 'Moksha-karaka; dissolves egoic identity, severs worldly bondage, and turns consciousness inward.',
    rahasya: 'Ketu is the headless witness—the doorway where ego dissolves into total liberation (Mukti).'
  }
};

export const MANUS = [
  { n: 'Swayambhuva',    indra: 'Yajna',     rishis: ['Marichi', 'Atri', 'Angiras', 'Pulastya', 'Pulaha', 'Kratu', 'Vashistha'], verified: true, rahasya: 'The first Manu of the Kalpa: humanity awakens to cosmic law (Rta) and sacred sacrifice.' },
  { n: 'Swarochisha',    indra: 'Rochana',   rishis: ['Urja', 'Stambha', 'Prana', 'Dattoli', 'Rishabha', 'Nischara', 'Charvarivan'], verified: true, rahasya: 'Born of luminous radiance—reminding us that inner light precedes outer form.' },
  { n: 'Uttama',         indra: 'Sushanti',  rishis: ['Kaukundihi', 'Kurundi', 'Dalaya', 'Shankha', 'Pravahita', 'Mita', 'Sammita'], verified: true, rahasya: 'Supreme stillness (Sushanti) sustains creation even across millions of turning years.' },
  { n: 'Tamasa',         indra: 'Shibi',     rishis: ['Jyotirdhama', 'Prithu', 'Kavya', 'Chaitra', 'Agni', 'Vanaka', 'Pivara'], verified: true, rahasya: 'Even in epochs of deep darkness, the Saptarishis preserve the eternal flame of knowledge.' },
  { n: 'Raivata',        indra: 'Vibhu',     rishis: ['Hiranyaroma', 'Vedashri', 'Urdhvabahu', 'Vedabahu', 'Sudhaman', 'Parjanya', 'Mahamuni'], verified: true, rahasya: 'Cosmic abundance flows effortlessly when human action aligns with Vedic harmony.' },
  { n: 'Chakshusha',     indra: 'Manojava',  rishis: ['Sumedha', 'Virajas', 'Havishmat', 'Uttama', 'Madhu', 'Atinama', 'Sahishnu'], verified: true, rahasya: 'True vision (Chakshus) is seeing the One undivided Brahm in all moving and unmoving beings.' },
  { n: 'Vaivasvata',     indra: 'Purandara', rishis: ['Kashyapa', 'Atri', 'Vashistha', 'Vishwamitra', 'Gautama', 'Jamadagni', 'Bharadwaja'], verified: true, current: true, rahasya: 'Our present Manvantara: the age of conscious choice, where human breath can realize eternity.' },
  { n: 'Savarni',        indra: 'Bali',      rishis: ['Galava', 'Diptimat', 'Parashurama', 'Ashwatthama', 'Kripa', 'Rishyashringa', 'Vyasa'], verified: true, next: true, rahasya: 'The coming epoch where surrender like King Bali elevates the soul to divine guardianship.' },
  { n: 'Daksha-Savarni', indra: 'Adbhuta',   rishis: ['Savana', 'Dyutimat', 'Bhavya', 'Vasu', 'Medhatithi', 'Jyotishmat', 'Satya'], verified: true, rahasya: 'Skillful action rooted in truth (Satya) turns every duty into worship.' },
  { n: 'Brahma-Savarni', indra: 'Shanti',    rishis: ['Havishmat', 'Sukriti', 'Satya', 'Apammurti', 'Nabhaga', 'Apratiratha', 'Satyaketu'], verified: true, rahasya: 'Peace (Shanti) is not the absence of motion, but resting in the immutable Source.' },
  { n: 'Dharma-Savarni', indra: 'Vrisha',    rishis: ['Nischara', 'Agnitejas', 'Vapushmat', 'Vishnu', 'Aruni', 'Havishmat', 'Anagha'], verified: true, rahasya: 'Dharma upholds the cosmos just as breath upholds the living body.' },
  { n: 'Rudra-Savarni',  indra: 'Ritudhama', rishis: ['Tapaswi', 'Sutapas', 'Tapomurti', 'Taporati', 'Tapodhriti', 'Tapodyuti', 'Tapodhana'], verified: true, rahasya: 'Through inner austerity (Tapas), the finite mind burns away its illusions.' },
  { n: 'Deva-Savarni',   indra: 'Divaspati', rishis: ['Nirmoha', 'Tattwadarshi', 'Nishprakampa', 'Nirutsuka', 'Dhritimat', 'Avyaya', 'Sutapas'], verified: true, rahasya: 'Free from delusion (Nirmoha), the seer beholds the imperishable Reality.' },
  { n: 'Indra-Savarni',  indra: 'Shuchi',    rishis: ['Agnibahu', 'Shuchi', 'Shukra', 'Magadha', 'Gridhra', 'Yukta', 'Ajita'], verified: true, rahasya: 'The fourteenth and final reign of Brahma’s day—preparing all worlds for peaceful dissolution.' }
];

export const LAWS = [
  { n: 'Prana-Kaala (The Law of the Single Breath)', body: 'Time does not exist outside of consciousness. Your breath (Lita) is the pendulum of the cosmos; when the breath stills, time dissolves.' },
  { n: 'Yatha Pinde Tatha Brahmande (Macro-Micro Unity)', body: 'The 9 Navagrahas and 27 Nakshatras turning in the outer sky are mirrors of the impulses and energies moving inside your own mind.' },
  { n: 'Kaala-Bhakshana (The Law of Impermanence)', body: 'Even Surya, Chandra, Indra, and Brahma have an expiry date. Nothing you cling to can outlive the Kaal-Chakra.' },
  { n: 'Chakra-Niyama (The Law of Cyclical Return)', body: 'Nothing in the universe moves in a straight line. Every thought, season, Yuga, and universe expands from Shunya and collapses back into Shunya.' },
  { n: 'Sakshi-Bhava (The Law of Non-Resistance)', body: 'You cannot stop the 8 Praharas from turning or the 6 Ritus from changing. Suffering is born only when you fight the current moment instead of witnessing it.' },
  { n: 'Pratidhwani (The Law of Karmic Echo)', body: 'Every impulse you project outward travels the curved geometry of the cosmos and strikes your own center first.' },
  { n: 'Punar-Srishti (The Law of Endless Renewal)', body: 'Dissolution (Maha-Pralaya) is never the end; it is the silence required for the next universe—and your next conscious moment—to be born.' }
];

export const AVATARS = [
  ['Matsya', 'The Cosmic Fish — Preserver through the Primal Deluge'],
  ['Kachhapa', 'The Eternal Tortoise — Foundation of the Churning Cosmos'],
  ['Baraha', 'The Boar — Lifter of Earth from the Abyssal Waters'],
  ['Nrisimha', 'The Man-Lion — Destroyer of Tyranny Beyond Time & Space'],
  ['Parashurama', 'The Warrior Sage — Resetter of Corrupted Power'],
  ['Shrirama', 'The Ideal Sovereign — Embodiment of Cosmic Order (Rta)'],
  ['Balarama', 'The Plough-Bearer — Sustainer of Earth & Strength'],
  ['Krishna', 'The Divine Statesman — Master of Maya & Cosmic Consciousness'],
  ['Buddha', 'The Awakened Witness — Silence Beyond Desire & Suffering'],
  ['Kalki', 'The Cosmic Renewer — Dissolver of Kali Yuga into the New Dawn']
];
