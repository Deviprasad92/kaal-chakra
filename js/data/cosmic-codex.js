/* cosmic-codex.js — 4-Layer Cosmic Encyclopedia (Education · Science · Jyotish · Rahasya) */
import { BRAHMA_LIFE, BRAHMA_AGE_YEARS, SCHEME, YUGAS_S, CHATUR_S, MANU_S, KALPA_S, BRAHMA_YEAR_S, BRAHMA_LIFE_S, sci, fmtBig } from '../core/cosmic-constants.js';
import { LITA_S, DANDA_S, GHADI_S, PRAHARA_S, DAY_S, LITA_PER_DANDA, DANDA_PER_DAY, LITA_PER_DAY, GHADI_PER_DAY, DANDA_PER_GHADI, LITA_PER_PRAHARA, DANDA_PER_PRAHARA, GHADI_PER_PRAHARA, PRAHARA_PER_DAY, BREATH_PHASE_S, PAKSHA_S, MASA_S, RITU_S, AYANA_S, VARSHA_S, fmtSpan, fmtInt } from '../core/units.js';

const LITA_PER_VARSHA = VARSHA_S / LITA_S; // 1,296,000
const YUGA_SECONDS = YUGAS_S.map(([n, v]) => `${n} ${sci(v)} s`).join(' · ');

export const RING_LORE = [
  {
    n: 'Lita', span: fmtSpan(LITA_S),
    kids: `One slow, deep breath: Puraka (in) ${BREATH_PHASE_S}s + Kumbhaka (hold) ${BREATH_PHASE_S}s + Rechaka (out) ${BREATH_PHASE_S}s = ${LITA_S}s. This is 1 Lita (also spelled Lata); ${fmtInt(LITA_PER_DAY)} breaths make one full day.`,
    science: `${LITA_S} SI seconds (1/${fmtInt(LITA_PER_DAY)} of a mean solar day of ${fmtInt(DAY_S)} s). Links human respiratory rhythm (~${(60 / LITA_S).toFixed(1)} breaths/min) to Earth’s rotation.`,
    jyotish: 'Also called Prana. In Swara Shastra, steady Litas balance Ida and Pingala nadis and determine longevity.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: How the single breath is the bridge between the mortal body and the eternal Brahm]'
  },
  {
    n: 'Danda', span: fmtSpan(DANDA_S),
    kids: `${LITA_PER_DANDA} slow breaths (Litas) make 1 Danda. There are ${DANDA_PER_DAY} Dandas in a day—just like 60 minutes in an hour.`,
    science: `${fmtInt(DANDA_S)} seconds (${(DANDA_S / DAY_S).toFixed(5)} solar days). Earth turns ${360 / DANDA_PER_DAY}° relative to the Sun during 1 Danda.`,
    jyotish: 'The fundamental unit of Vedic timekeeping (Ghati/Danda), measured traditionally by a sinking water-bowl (Ghatika-yantra).',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Witnessing 60 breaths dissolve into one Danda]'
  },
  {
    n: 'Muhurta', span: fmtSpan(GHADI_S),
    kids: `${DANDA_PER_GHADI} Dandas make 1 Muhurta (also called Ghadi, ${fmtSpan(GHADI_S)}). ${GHADI_PER_DAY} Muhurtas make one full day and night.`,
    science: `${fmtInt(GHADI_S)} seconds (1/${GHADI_PER_DAY} of a day). Earth turns ${360 / GHADI_PER_DAY}° relative to the Sun in one Muhurta.`,
    jyotish: 'Known as Muhurta—the sacred window used to fix auspicious beginnings (Shubha Muhurta) like Brahma Muhurta before dawn.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Every Muhurta as an opportunity to awaken from illusion]'
  },
  {
    n: 'Prahara', span: fmtSpan(PRAHARA_S),
    kids: `A Prahara is one eighth of a day: ${LITA_PER_PRAHARA} Litas = ${DANDA_PER_PRAHARA} Dandas = ${GHADI_PER_PRAHARA} Muhurtas = ${fmtSpan(PRAHARA_S)}. The day has 4 Praharas and the night has 4 Praharas, so ${PRAHARA_PER_DAY} Praharas fill exactly ${DANDA_PER_DAY} Dandas.`,
    science: `1/${PRAHARA_PER_DAY} of the sunrise-to-sunrise cycle (${fmtInt(PRAHARA_S)} s nominal). The real day and night watches are each a quarter of the local daylight or night length, so they vary with season and latitude.`,
    jyotish: 'The 8 watches (Pratah, Madhyahna, Aparahna, Sayahna; Pradosha, Nishitha, Triyama, Usha) govern shifting biological and planetary energies.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: How the mind shifts across the 8 watches while the Witness remains still]'
  },
  {
    n: 'Ratradibasa', span: fmtSpan(DAY_S),
    kids: `From today’s sunrise to tomorrow’s sunrise is 1 Ratradibasa (Divasa): ${PRAHARA_PER_DAY} Praharas = ${DANDA_PER_DAY} Dandas = ${GHADI_PER_DAY} Muhurtas = ${fmtInt(LITA_PER_DAY)} Litas.`,
    science: `One synodic solar day (~${fmtInt(DAY_S)} s), anchored topocentrically to local Suryodaya (solar elevation -0.833°).`,
    jyotish: 'A Vedic Savana day begins at local sunrise, assigning the planetary ruler (Vaar) of the first Hora.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Day and night as the dual dance of Prakriti]'
  },
  {
    n: 'Tithi', span: '≈ 1 day',
    kids: 'As the Moon moves ahead of the Sun in the sky, every 12-degree step creates 1 lunar day called a Tithi.',
    science: 'Defined by the synodic elongation angle (λ_Moon − λ_Sun) in increments of 12° (ranging from ~21.5 h to ~26 h due to orbital eccentricity).',
    jyotish: '30 Tithis govern lunar tides, emotional currents, fasting days (Ekadashi), and Panchanga shuddhi.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: The waxing and waning of the mind like the Moon]'
  },
  {
    n: 'Paksha', span: '≈ 15 days',
    kids: '15 Tithis make a fortnight (Paksha): Shukla Paksha when the Moon grows bright, and Krishna Paksha when it fades.',
    science: `Half a synodic lunar month (~14.765 days), spanning 180° of Sun–Moon angular separation. Savana count (15 Divasa): ${fmtInt(PAKSHA_S)} s.`,
    jyotish: 'Shukla Paksha supports outward growth and initiation; Krishna Paksha supports introspection and release.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Light and darkness as two halves of one wholeness]'
  },
  {
    n: 'Masa', span: '≈ 29.5 days',
    kids: '2 Pakshas (30 Tithis) make 1 lunar month—from one New Moon (Amavasya) to the next.',
    science: `Mean synodic month = 29.530589 days; sidereal lunar orbit = 27.321661 days. Savana count (30 Divasa): ${fmtInt(MASA_S)} s.`,
    jyotish: 'Named after the Nakshatra occupied by the Full Moon (e.g., Chaitra, Vaishakha, Kartika).',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Cycles repeating endlessly without touching the Eternal]'
  },
  {
    n: 'Ritu', span: '2 months',
    kids: 'Two months make 1 season (Ritu). Earth experiences 6 distinct Ritus every year.',
    science: `60° segments of Earth’s heliocentric orbit driven by the 23.44° axial tilt. Savana count (60 Divasa): ${fmtInt(RITU_S)} s.`,
    jyotish: 'Hemanta, Shishira, Vasanta, Nidagha (Grishma), Varsha, and Sharada govern Ayurvedic doshas (Vata, Pitta, Kapha).',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Nature changing its garments while the Soul stays untouched]'
  },
  {
    n: 'Ayana', span: '6 months',
    kids: 'Half a year: Uttarayana when the Sun travels north (Day of the Gods), and Dakshinayana when it travels south (Night of the Gods).',
    science: `The 182.6-day solstice-to-solstice transit of the Sun between Capricorn (270°) and Cancer (90°). Savana count (6 Masa = 180 Divasa): ${fmtInt(AYANA_S)} s.`,
    jyotish: 'Uttarayana is revered as the awakening half (Deva-yana); Dakshinayana is the inward, ancestral half (Pitri-yana).',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Ascending into light beyond the wheel of return]'
  },
  {
    n: 'Manushya Varsha', span: '1 year',
    kids: '12 months, 6 seasons, and 2 Ayanas make 1 human year—which is just 1 single day and night for the Devas!',
    science: `Scripture counts a Savana year of 360 Divasa = ${fmtInt(VARSHA_S)} s = ${fmtInt(LITA_PER_VARSHA)} Lita, and every deep-time span below is built from it. The real sidereal year is 365.25636 days (one full 360° turn of Earth against the stars), about 5.26 days longer: the Savana year is the traditional round count, not a measurement of the sky.`,
    jyotish: '1 Human Year = 1 Divya Ratradibasa; 360 Human Years = 1 Divya Varsha (Divine Year).',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Relativity of time across planes of consciousness]'
  },
  {
    n: 'Rashi · Nakshatra · Graha', span: 'live sky',
    kids: 'The giant star-belt around Earth divided into 12 zodiac signs (Rashis), 27 star-mansions (Nakshatras), and 9 moving Grahas.',
    science: '360° ecliptic plane calibrated to the Lahiri sidereal zodiac (13°20′ per Nakshatra, 30° per Rashi) with live geocentric planetary longitudes.',
    jyotish: 'The exact celestial map at birth (Janma Kundali) or departure, recording karma and cosmic resonance.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: How the outer stars mirror the inner cosmos]'
  },
  {
    n: 'Yuga', span: '432,000+ yrs',
    kids: 'A vast world-age. Right now we live in Kali Yuga, the 4th and shortest age of the cycle.',
    science: `Epochal time spans in ratios of 4:3:2:1 (Satya 1.728M, Treta 1.296M, Dwapara 0.864M, Kali 0.432M years). In seconds: ${YUGA_SECONDS}.`,
    jyotish: 'Kali Yuga began at 3102 BCE (00:00 Ujjain meridian); measures the gradual decline and eventual renewal of Dharma.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Even in the darkest Yuga, the inner light of Brahm is fully present]'
  },
  {
    n: 'Chatur-Yuga', span: '4,320,000 yrs',
    kids: 'All 4 Yugas combined (Satya + Treta + Dwapara + Kali), also called Guru-Yuga or Ganda Yuga. This huge span is just 1 day for the Digpalas.',
    science: `4.32 × 10^6 years (12,000 Divine Years) = ${sci(CHATUR_S)} s.`,
    jyotish: 'One complete Maha-Yuga cycle; 71 of these form a single Manvantara.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Four ages turning like four seasons of consciousness]'
  },
  {
    n: 'Manvantara', span: '306,720,000 yrs',
    kids: '71 Chatur-Yugas make 1 Manvantara (1 Ghadi of Brahma): the reign of one Manu (lawgiver of humanity), one Indra, and seven Saptarishis.',
    science: `3.0672 × 10^8 years (~306.7 million years) = ${sci(MANU_S)} s, comparable to Earth’s major geological and supercontinent cycles.`,
    jyotish: 'We are currently in the 28th Chatur-Yuga of the 7th (Vaivasvata) Manvantara.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Kings, Indras, and worlds pass away; only the Self endures]'
  },
  {
    n: 'Brahma Day (Kalpa)', span: '4.32 billion yrs',
    kids: '1,000 Chatur-Yugas (14 Manus) equal just 1 daytime of Brahma—almost the exact age of Planet Earth!',
    science: `4.32 × 10^9 years = ${sci(KALPA_S)} s, remarkably close to the modern radiometric age of Earth (~4.54 billion years). Day + night (Ahoratra) = 2,000 Chatur-Yugas; 30 Ahoratra = 1 Brahma Month (60,000 Chatur-Yugas); 12 months = 1 Brahma Year (720,000 Chatur-Yugas = ${sci(BRAHMA_YEAR_S)} s).`,
    jyotish: 'During one Kalpa, Vishnu manifests the 10 Avatars and cosmic epics unfold before Naimittika Pralaya submerges the worlds.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Billions of years are a single daydream in Eternal Consciousness]'
  },
  {
    n: 'Brahma’s Life', span: `${sci(BRAHMA_LIFE)} yrs`,
    kids: `${fmtBig(BRAHMA_AGE_YEARS)} Brahma years (${SCHEME.source}). At the end, everything melts into Mahajal and Shunya—and a new breath begins!`,
    science: `${fmtBig(BRAHMA_AGE_YEARS)} Brahma years = ${sci(BRAHMA_LIFE)} human years = ${sci(BRAHMA_LIFE_S)} s = ${sci(BRAHMA_LIFE_S / BigInt(LITA_S))} Lita. Every figure traces back to 1 Lita = ${LITA_S} s.`,
    jyotish: 'Maha-Pralaya: Brahma, Suraloka, Surya, Chandra, and all 9 Grahas dissolve back into the Unmanifest (Avyakta).',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: When time itself ends, what remains? You—the indestructible, eternal Brahm (Mukti)]'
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
    science: 'G-type main-sequence star (1.989 × 10^30 kg); apparent ecliptic motion ~0.9856°/day.',
    jyotish: 'Karaka of Atman (Soul), vitality, father, authority, and cosmic time.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: The outer Sun is a spark of the inner Self]'
  },
  Chandra: {
    kids: 'The Moon—Earth’s companion that lights up the night and pulls the ocean tides.',
    science: 'Mean distance 384,400 km; sidereal period 27.32 days (~13.18°/day).',
    jyotish: 'Karaka of Manas (Mind), emotions, mother, water, and the 27 Nakshatras.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Still the ripples of the Moon-mind to see your true reflection]'
  },
  Mangala: {
    kids: 'Mars—the red planet of courage, action, and fiery energy.',
    science: 'Orbital period 686.98 days; iron-oxide surface; mean motion ~0.524°/day.',
    jyotish: 'Karaka of Parakrama (willpower), discipline, fire, and decisive action.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Transforming raw fire into spiritual awakening]'
  },
    Budha: {
    kids: 'Mercury—the fastest planet orbiting closest to the Sun.',
    science: 'Orbital period 87.97 days; highly eccentric orbit; mean heliocentric speed 47.36 km/s.',
    jyotish: 'Karaka of Buddhi (intellect), speech, calculation, and pattern recognition.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Where intellect falls silent, wisdom begins]'
  },
  Brihaspati: {
    kids: 'Jupiter—the giant guardian planet of wisdom, expansion, and truth.',
    science: 'Largest planet (11× Earth diameter); orbital period 11.86 years (~0.083°/day).',
    jyotish: 'Deva-Guru; Karaka of Dharma, higher knowledge, grace, and expansion.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: The true Guru resides within your own awareness]'
  },
  Shukra: {
    kids: 'Venus—the brightest morning and evening star of beauty, art, and harmony.',
    science: 'Orbital period 224.7 days; retrograde rotation; brightest planetary object from Earth.',
    jyotish: 'Karaka of Rasa (devotion, beauty, love, refinement, and worldly attraction).',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Turning outward craving into unconditional love]'
  },
  Shani: {
    kids: 'Saturn—the ringed planet of patience, time, and strict discipline.',
    science: 'Orbital period 29.46 years (~0.033°/day); iconic ice-and-rock ring system.',
    jyotish: 'Karaka of Kaala (Time), Karma, detachment, endurance, and humility.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Saturn strips away everything false until only Truth remains]'
  },
  Rahu: {
    kids: 'The Moon’s North Node—an invisible shadow point where solar and lunar paths cross, causing eclipses.',
    science: 'Ascending lunar node; regresses 360° every 18.61 years (-0.05295°/day).',
    jyotish: 'Shadow node of intense obsession, illusion (Maya), and worldly hunger.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Seeing through the eclipse of Maya]'
  },
  Ketu: {
    kids: 'The Moon’s South Node—the opposite eclipse point that symbolizes letting go.',
    science: 'Descending lunar node, always exactly 180° opposite Rahu.',
    jyotish: 'Moksha-karaka; dissolves ego attachments and turns awareness inward.',
    rahasya: '[INSCRIBE YOUR ANUBHAVA: Ketu is the doorway to total liberation (Mukti)]'
  }
};

export const MANUS = [
  { n: 'Swayambhuva',    indra: 'Yajna',     rishis: ['Marichi', 'Atri', 'Angiras', 'Pulastya', 'Pulaha', 'Kratu', 'Vashistha'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Swarochisha',    indra: 'Rochana',   rishis: ['Urja', 'Stambha', 'Prana', 'Dattoli', 'Rishabha', 'Nischara', 'Charvarivan'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Uttama',         indra: 'Sushanti',  rishis: ['Kaukundihi', 'Kurundi', 'Dalaya', 'Shankha', 'Pravahita', 'Mita', 'Sammita'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Tamasa',         indra: 'Shibi',     rishis: ['Jyotirdhama', 'Prithu', 'Kavya', 'Chaitra', 'Agni', 'Vanaka', 'Pivara'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Raivata',        indra: 'Vibhu',     rishis: ['Hiranyaroma', 'Vedashri', 'Urdhvabahu', 'Vedabahu', 'Sudhaman', 'Parjanya', 'Mahamuni'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Chakshusha',     indra: 'Manojava',  rishis: ['Sumedha', 'Virajas', 'Havishmat', 'Uttama', 'Madhu', 'Atinama', 'Sahishnu'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Vaivasvata',     indra: 'Purandara', rishis: ['Kashyapa', 'Atri', 'Vashistha', 'Vishwamitra', 'Gautama', 'Jamadagni', 'Bharadwaja'], verified: true, current: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Savarni',        indra: 'Bali',      rishis: ['Galava', 'Diptimat', 'Parashurama', 'Ashwatthama', 'Kripa', 'Rishyashringa', 'Vyasa'], verified: true, next: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Daksha-Savarni', indra: 'Adbhuta',   rishis: ['Savana', 'Dyutimat', 'Bhavya', 'Vasu', 'Medhatithi', 'Jyotishmat', 'Satya'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Brahma-Savarni', indra: 'Shanti',    rishis: ['Havishmat', 'Sukriti', 'Satya', 'Apammurti', 'Nabhaga', 'Apratiratha', 'Satyaketu'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Dharma-Savarni', indra: 'Vrisha',    rishis: ['Nischara', 'Agnitejas', 'Vapushmat', 'Vishnu', 'Aruni', 'Havishmat', 'Anagha'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Rudra-Savarni',  indra: 'Ritudhama', rishis: ['Tapaswi', 'Sutapas', 'Tapomurti', 'Taporati', 'Tapodhriti', 'Tapodyuti', 'Tapodhana'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Deva-Savarni',   indra: 'Divaspati', rishis: ['Nirmoha', 'Tattwadarshi', 'Nishprakampa', 'Nirutsuka', 'Dhritimat', 'Avyaya', 'Sutapas'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' },
  { n: 'Indra-Savarni',  indra: 'Shuchi',    rishis: ['Agnibahu', 'Shuchi', 'Shukra', 'Magadha', 'Gridhra', 'Yukta', 'Ajita'], verified: true, rahasya: '[INSCRIBE YOUR ANUBHAVA]' }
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
