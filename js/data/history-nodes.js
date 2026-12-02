/* history-nodes.js — AEONARA History lens: the 6 era rings and every story node.
   Pure data, no imports. English only.
   ya = approximate years before 2026 (used later to place nodes on a log scale).
   tag: 'evidence' (archaeology, records) | 'tradition' (scripture, oral lineage) | 'both' (two lenses on one idea)
   confidence: 'solid' | 'estimated' | 'debated'
   status: 'full' = complete story card, 'stub' = placeholder to be filled in later steps. */

export const TAG_LABELS = { evidence: 'Evidence', tradition: 'Tradition', both: 'Both lenses' };
export const CONFIDENCE_LABELS = { solid: 'Well established', estimated: 'Estimated', debated: 'Debated' };

export const RINGS = [
  { r: 1, key: 'deep-time',      name: 'Deep Time',            span: '13.8 billion years ago to 3 million years ago', fromYa: 13.8e9, toYa: 3e6,   glow: '124,92,255' },
  { r: 2, key: 'dawn-humans',    name: 'Dawn of Humans',       span: '3 million years ago to 12,000 years ago',        fromYa: 3e6,    toYa: 12000, glow: '226,192,125' },
  { r: 3, key: 'civilizations',  name: 'First Civilizations',  span: '12,000 years ago to 500 BCE',                    fromYa: 12000,  toYa: 2525,  glow: '79,209,197' },
  { r: 4, key: 'classical',      name: 'Classical Wisdom',     span: '500 BCE to 1000 CE',                             fromYa: 2525,   toYa: 1026,  glow: '226,192,125' },
  { r: 5, key: 'machines',       name: 'Machines & Printing',  span: '1000 CE to 1900 CE',                             fromYa: 1026,   toYa: 126,   glow: '79,209,197' },
  { r: 6, key: 'digital-ai',     name: 'Digital & AI',         span: '1900 CE to today',                               fromYa: 126,    toYa: 0,     glow: '124,92,255' },
];

export const NODES = [
  /* ============ CARD-01 · full story card (the template for every other card) ============ */
  {
    id: 'CARD-01', ring: 2, key: 'agni', status: 'full',
    name: 'Agni',
    subtitle: 'The Tamed Fire',
    kind: 'Discovery',
    tag: 'both',
    confidence: 'debated',
    when: { label: 'About 1,000,000 to 400,000 years ago', ya: 700000, fromYa: 1000000, toYa: 400000 },

    character: {
      name: 'Maharshi Angiras & Early Pioneers',
      role: 'Keepers of the first fire',
      bio: 'No single person tamed fire. A long line of nameless ancestors learned to carry it, feed it and keep it alive through rain and night. In the Vedic memory this line is remembered through the Angirasa sages, the first keepers of the sacred fire, and Maharshi Angiras stands as their name.',
    },
    tagline: 'The first light that humans chose to keep.',

    science: {
      title: 'Fire as a tool',
      text: 'Burnt bone and ash from Wonderwerk Cave in South Africa suggest that early humans were using fire about one million years ago. By about 400,000 years ago, hearths used again and again appear at sites such as Qesem Cave in Israel. Cooked food gave more energy from the same meal, and fire gave warmth, light and protection.',
      evidence: [
        'Wonderwerk Cave, South Africa: burnt bone and ash, about 1 million years ago',
        'Qesem Cave, Israel: repeated hearth use, about 400,000 years ago',
      ],
    },
    spiritual: {
      title: 'Fire as a deity and a messenger',
      text: 'In the Vedic tradition Agni is the first god to be called, the messenger who carries the offering from humans to the divine and the witness of every sacred act. The fire in the home and the fire in the body are seen as one flame.',
      source: 'Rigveda, hymn 1.1 (addressed to Agni)',
    },

    timeTaken: {
      label: 'Hundreds of thousands of years',
      text: 'From the first use of wild fire to a fire that was carried, fed and made at will took several hundred thousand years.',
    },
    thoughtShift: {
      from: 'Fire is a wild danger to run from.',
      to: 'Fire is a servant to keep, and a centre to gather around.',
    },

    visual: {
      scene: 'A small cave mouth at night. A circle of figures sits around a glowing hearth. Sparks rise into a sky full of stars.',
      palette: ['#1a0f08', '#c8501e', '#e2c07d'],
      caption: 'The first hearth',
    },
    connections: ['CARD-11', 'CARD-12', 'CARD-18'],  // Homo sapiens, Bhasha, Bronze
  },

  /* ============ R1 · Deep Time ============ */
  { id: 'CARD-02', ring: 1, key: 'big-bang',        name: 'Big Bang',                    when: '13.8 billion years ago',       ya: 13.8e9, tag: 'both',     status: 'stub' },
  { id: 'CARD-03', ring: 1, key: 'first-stars',     name: 'First stars and galaxies',    when: 'About 13.6 billion years ago', ya: 13.6e9, tag: 'evidence', status: 'stub' },
  { id: 'CARD-04', ring: 1, key: 'solar-system',    name: 'Sun and solar system',        when: 'About 4.6 billion years ago',  ya: 4.6e9,  tag: 'evidence', status: 'stub' },
  { id: 'CARD-05', ring: 1, key: 'earth-moon',      name: 'Earth and Moon',              when: 'About 4.5 billion years ago',  ya: 4.5e9,  tag: 'evidence', status: 'stub' },
  { id: 'CARD-06', ring: 1, key: 'first-life',      name: 'First life',                  when: 'About 3.5 billion years ago',  ya: 3.5e9,  tag: 'evidence', status: 'stub' },
  { id: 'CARD-07', ring: 1, key: 'oxygen',          name: 'Photosynthesis and oxygen',   when: 'About 2.4 billion years ago',  ya: 2.4e9,  tag: 'evidence', status: 'stub' },
  { id: 'CARD-08', ring: 1, key: 'first-animals',   name: 'First animals',               when: 'About 600 million years ago',  ya: 6e8,    tag: 'evidence', status: 'stub' },
  { id: 'CARD-09', ring: 1, key: 'mammals-rise',    name: 'Mammals rise after the dinosaurs', when: 'About 66 million years ago', ya: 6.6e7, tag: 'evidence', status: 'stub' },

  /* ============ R2 · Dawn of Humans (Agni is CARD-01 above) ============ */
  { id: 'CARD-10', ring: 2, key: 'stone-tools',     name: 'Stone tools',                 when: 'About 2.6 million years ago',  ya: 2.6e6,  tag: 'evidence', status: 'stub' },
  { id: 'CARD-11', ring: 2, key: 'homo-sapiens',    name: 'Homo sapiens',                when: 'About 300,000 years ago',      ya: 300000, tag: 'evidence', status: 'stub' },
  { id: 'CARD-12', ring: 2, key: 'bhasha',          name: 'Bhasha (language)',           when: 'At least 100,000 years ago (estimate)', ya: 100000, tag: 'both', confidence: 'estimated', status: 'stub' },
  { id: 'CARD-13', ring: 2, key: 'ritual-burial',   name: 'Ritual burial',               when: 'About 100,000 years ago',      ya: 100000, tag: 'evidence', status: 'stub' },
  { id: 'CARD-14', ring: 2, key: 'cave-art',        name: 'Cave art',                    when: 'About 50,000 years ago or more', ya: 50000, tag: 'evidence', status: 'stub' },
  { id: 'CARD-15', ring: 2, key: 'sewing',          name: 'Sewing and clothing',         when: 'About 40,000 to 50,000 years ago', ya: 45000, tag: 'evidence', confidence: 'estimated', status: 'stub' },

  /* ============ R3 · First Civilizations ============ */
  { id: 'CARD-16', ring: 3, key: 'agriculture',     name: 'Agriculture',                 when: 'About 11,500 years ago',       ya: 11500,  tag: 'evidence', status: 'stub' },
  { id: 'CARD-17', ring: 3, key: 'pottery',         name: 'Pottery and settled villages', when: 'About 10,000 years ago (earliest pots older)', ya: 10000, tag: 'evidence', status: 'stub' },
  { id: 'CARD-18', ring: 3, key: 'bronze',          name: 'Bronze',                      when: 'About 3300 BCE',               ya: 5300,   tag: 'evidence', status: 'stub' },
  { id: 'CARD-19', ring: 3, key: 'wheel',           name: 'Wheel',                       when: 'About 3500 BCE',               ya: 5500,   tag: 'evidence', status: 'stub' },
  { id: 'CARD-20', ring: 3, key: 'writing',         name: 'Writing',                     when: 'About 3200 BCE',               ya: 5200,   tag: 'evidence', status: 'stub' },
  { id: 'CARD-21', ring: 3, key: 'indus-cities',    name: 'Indus cities',                when: 'About 2600 BCE',               ya: 4600,   tag: 'evidence', status: 'stub' },
  { id: 'CARD-22', ring: 3, key: 'vedic-oral',      name: 'Vedic oral tradition',        when: 'Scholars: about 1500 BCE. Tradition: far older', ya: 3500, tag: 'tradition', confidence: 'debated', status: 'stub' },
  { id: 'CARD-23', ring: 3, key: 'iron',            name: 'Iron',                        when: 'About 1200 BCE',               ya: 3200,   tag: 'evidence', status: 'stub' },

  /* ============ R4 · Classical Wisdom ============ */
  { id: 'CARD-24', ring: 4, key: 'upanishads',      name: 'Upanishadic inquiry',         when: 'About 600 to 500 BCE',         ya: 2600,   tag: 'both',     status: 'stub' },
  { id: 'CARD-25', ring: 4, key: 'panini',          name: 'Panini’s grammar',            when: 'About 4th century BCE',        ya: 2400,   tag: 'evidence', status: 'stub' },
  { id: 'CARD-26', ring: 4, key: 'euclid',          name: 'Euclid’s geometry',           when: 'About 300 BCE',                ya: 2300,   tag: 'evidence', status: 'stub' },
  { id: 'CARD-27', ring: 4, key: 'ayurveda',        name: 'Ayurveda (Charaka and Sushruta)', when: 'About 2,000 to 2,500 years ago', ya: 2200, tag: 'both', confidence: 'estimated', status: 'stub' },
  { id: 'CARD-28', ring: 4, key: 'paper',           name: 'Paper',                       when: 'About 105 CE (earlier traces exist)', ya: 1900, tag: 'evidence', status: 'stub' },
  { id: 'CARD-29', ring: 4, key: 'shunya',          name: 'Shunya (zero and place value)', when: 'About 3rd to 7th century CE', ya: 1500,  tag: 'both',     confidence: 'estimated', status: 'stub' },
  { id: 'CARD-30', ring: 4, key: 'aryabhata',       name: 'Aryabhata’s astronomy',       when: '499 CE',                       ya: 1527,   tag: 'evidence', status: 'stub' },
  { id: 'CARD-31', ring: 4, key: 'algebra',         name: 'Algebra and the House of Wisdom', when: 'About 820 CE',             ya: 1200,   tag: 'evidence', status: 'stub' },

  /* ============ R5 · Machines & Printing ============ */
  { id: 'CARD-32', ring: 5, key: 'mech-clock',      name: 'Mechanical clock',            when: 'About 1300 CE',                ya: 726,    tag: 'evidence', status: 'stub' },
  { id: 'CARD-33', ring: 5, key: 'printing-press',  name: 'Printing press',              when: 'About 1450 CE',                ya: 576,    tag: 'evidence', status: 'stub' },
  { id: 'CARD-34', ring: 5, key: 'telescope',       name: 'Telescope',                   when: '1609 CE',                      ya: 417,    tag: 'evidence', status: 'stub' },
  { id: 'CARD-35', ring: 5, key: 'principia',       name: 'Principia',                   when: '1687 CE',                      ya: 339,    tag: 'evidence', status: 'stub' },
  { id: 'CARD-36', ring: 5, key: 'steam-engine',    name: 'Steam engine',                when: '1769 CE (Watt)',               ya: 257,    tag: 'evidence', status: 'stub' },
  { id: 'CARD-37', ring: 5, key: 'vaccination',     name: 'Vaccination',                 when: '1796 CE',                      ya: 230,    tag: 'evidence', status: 'stub' },
  { id: 'CARD-38', ring: 5, key: 'telegraph',       name: 'Telegraph',                   when: '1837 CE',                      ya: 189,    tag: 'evidence', status: 'stub' },
  { id: 'CARD-39', ring: 5, key: 'electric-light',  name: 'Electric light',              when: '1879 CE',                      ya: 147,    tag: 'evidence', status: 'stub' },

  /* ============ R6 · Digital & AI ============ */
  { id: 'CARD-40', ring: 6, key: 'relativity',      name: 'Relativity and quantum',      when: '1905 CE',                      ya: 121,    tag: 'evidence', status: 'stub' },
  { id: 'CARD-41', ring: 6, key: 'penicillin',      name: 'Penicillin',                  when: '1928 CE',                      ya: 98,     tag: 'evidence', status: 'stub' },
  { id: 'CARD-42', ring: 6, key: 'computer',        name: 'Electronic computer',         when: '1945 CE',                      ya: 81,     tag: 'evidence', status: 'stub' },
  { id: 'CARD-43', ring: 6, key: 'transistor',      name: 'Transistor',                  when: '1947 CE',                      ya: 79,     tag: 'evidence', status: 'stub' },
  { id: 'CARD-44', ring: 6, key: 'dna',             name: 'DNA structure',               when: '1953 CE',                      ya: 73,     tag: 'evidence', status: 'stub' },
  { id: 'CARD-45', ring: 6, key: 'space-age',       name: 'Space age',                   when: '1957 to 1961 CE',              ya: 67,     tag: 'evidence', status: 'stub' },
  { id: 'CARD-46', ring: 6, key: 'web',             name: 'World Wide Web',              when: '1991 CE',                      ya: 35,     tag: 'evidence', status: 'stub' },
  { id: 'CARD-47', ring: 6, key: 'modern-ai',       name: 'Modern AI',                   when: '2012 CE to today',             ya: 14,     tag: 'evidence', status: 'stub' },
];

export const nodesOfRing = (r) => NODES.filter((n) => n.ring === r);
export const nodeById = (id) => NODES.find((n) => n.id === id);
