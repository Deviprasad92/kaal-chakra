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
    {
    id: 'CARD-02', ring: 1, key: 'big-bang', status: 'full',
    name: 'Big Bang', subtitle: 'The Beginning of Time and Space', kind: 'Event',
    tag: 'both', confidence: 'solid',
    when: { label: '13.8 billion years ago', ya: 13.8e9, fromYa: 13.8e9, toYa: 13.8e9 },
    character: {
      heading: 'Who Worked It Out',
      name: 'Georges Lemaître & Edwin Hubble', role: 'A priest-physicist and an observer',
      bio: 'Lemaître, a Belgian priest and physicist, worked out in 1927 that the universe must be expanding. Two years later Hubble’s measurements of distant galaxies backed it up. Many other observers and thinkers built the full picture after them.',
    },
    tagline: 'The day the clock of the universe first ticked.',
    science: {
      title: 'A hot, dense start that is still growing',
      text: 'All the space, matter and energy we can see began from an extremely hot and dense state and has been expanding ever since. Galaxies move apart from each other, the sky carries a faint leftover glow, and the amounts of hydrogen and helium match what the early universe should have made.',
      evidence: [
        'Galaxies move away from us, faster when farther: Hubble, 1929',
        'Cosmic microwave background, the leftover glow: Penzias and Wilson, 1965',
        'Hydrogen and helium amounts match early-universe predictions',
      ],
    },
    spiritual: {
      title: 'The question before the beginning',
      text: 'Tradition asks the question instead of giving a date. One hymn says that in the beginning there was neither being nor non-being, and wonders whether even the highest seer knows how it all arose. Another speaks of the Golden Womb, Hiranyagarbha, from which everything began.',
      source: 'Rigveda 10.129 (Nasadiya Sukta) and 10.121 (Hiranyagarbha)',
    },
    timeTaken: { label: 'About 40 years of argument', text: 'From Lemaître’s idea in 1927 to the discovery of the leftover glow in 1965, scientists took about four decades to accept that the universe had a beginning.' },
    thoughtShift: { from: 'The universe has always been the same.', to: 'The universe had a beginning and is still growing.' },
    visual: { scene: 'A tiny bright spark at the centre of a dark sky. Rings of light spread outward.', palette: ['#05030f', '#2a1466', '#e2c07d'], caption: 'The first light' },
    connections: ['CARD-03', 'CARD-04'],
  },
  {
    id: 'CARD-03', ring: 1, key: 'first-stars', status: 'full',
    name: 'First stars and galaxies', subtitle: 'The First Lamps', kind: 'Event',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 13.6 billion years ago', ya: 13.6e9, fromYa: 13.7e9, toYa: 13.5e9 },
    character: {
      heading: 'The Main Characters',
      name: 'The first stars', role: 'Giant, short-lived suns',
      bio: 'Made only of hydrogen and helium, these suns are thought to have been far heavier than ours, and they burned out within a few million years. What they forged and scattered became the stuff of later stars, planets and people.',
    },
    tagline: 'The first lamps in a dark universe.',
    science: {
      title: 'Gravity lights the dark',
      text: 'About 100 to 250 million years after the Big Bang, clouds of hydrogen and helium collapsed and the first stars switched on. In their deaths they made the first heavier elements, such as carbon and oxygen. The first stars have not been seen directly, but telescopes like James Webb are finding some of the earliest galaxies they lit.',
      evidence: [
        'James Webb Space Telescope: very early galaxies seen from 2022 onward',
        'Heavy elements in old stars point to earlier generations of stars',
      ],
    },
    timeTaken: { label: 'Hundreds of millions of years of darkness', text: 'After the Big Bang the universe stayed dark for a long stretch, until gravity gathered enough gas to ignite the first stars.' },
    thoughtShift: { from: 'Space is only empty darkness.', to: 'Stars are factories that make the elements of everything.' },
    visual: { scene: 'A few bright blue stars burst into a dark cloud of gas.', palette: ['#02030a', '#0e1f55', '#8fb8ff'], caption: 'The first lamps' },
    connections: ['CARD-02', 'CARD-04'],
  },
  {
    id: 'CARD-04', ring: 1, key: 'solar-system', status: 'full',
    name: 'Sun and solar system', subtitle: 'One Cloud, Many Worlds', kind: 'Event',
    tag: 'evidence', confidence: 'solid',
    when: { label: 'About 4.6 billion years ago', ya: 4.6e9, fromYa: 4.6e9, toYa: 4.5e9 },
    character: {
      heading: 'The Main Characters',
      name: 'The Sun and its planets', role: 'A star with a disc of leftovers',
      bio: 'Our Sun is a middle-sized star. The planets, moons and asteroids grew from the same spinning cloud, which is why they all circle in nearly the same flat plane.',
    },
    tagline: 'One spinning cloud became a star and its family.',
    science: {
      title: 'A cloud collapses and spins',
      text: 'A cloud of gas and dust, already enriched by earlier stars, collapsed about 4.6 billion years ago. Most of it fell to the centre and became the Sun. The rest flattened into a disc, and the planets grew out of it.',
      evidence: [
        'Oldest meteorite material dates to about 4.567 billion years ago',
        'Discs of gas and dust are seen around young stars today',
      ],
    },
    timeTaken: { label: 'Tens of millions of years', text: 'From the collapse of the cloud to a Sun with a full set of planets took tens of millions of years.' },
    thoughtShift: { from: 'The Sun and the planets were made separately.', to: 'They grew together from one spinning cloud.' },
    visual: { scene: 'A glowing young Sun inside a flat disc of dust, with small planets forming along it.', palette: ['#0a0604', '#5a2a08', '#ffb347'], caption: 'A star and its disc' },
    connections: ['CARD-03', 'CARD-05'],
  },
  {
    id: 'CARD-05', ring: 1, key: 'earth-moon', status: 'full',
    name: 'Earth and Moon', subtitle: 'A Planet and Its Companion', kind: 'Event',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 4.5 billion years ago', ya: 4.5e9, fromYa: 4.54e9, toYa: 4.4e9 },
    character: {
      heading: 'The Main Characters',
      name: 'Earth and the Moon', role: 'A rocky planet and its partner',
      bio: 'The Moon pulls the tides and helps keep Earth’s tilt steady. Its slow pull on the sea shaped shores, seasons and the rhythms of living things.',
    },
    tagline: 'A planet found its companion.',
    science: {
      title: 'A giant crash made the Moon',
      text: 'Earth formed about 4.54 billion years ago. The leading idea is that a Mars-sized body struck it soon after, and the debris gathered into the Moon. Moon rocks are close to Earth’s own rock in make-up, which supports this.',
      evidence: [
        'Apollo Moon rocks up to about 4.4 billion years old',
        'Moon rocks resemble Earth’s outer rock in make-up',
      ],
    },
    timeTaken: { label: 'Tens of millions of years', text: 'Earth took tens of millions of years to build, and by most estimates the Moon formed soon after.' },
    thoughtShift: { from: 'The Moon is a separate wanderer.', to: 'The Moon was born from Earth’s own story.' },
    visual: { scene: 'A glowing molten Earth with a huge rocky body crashing into it. Debris forms a ring.', palette: ['#0b0503', '#7a1e0a', '#ffb04a'], caption: 'The birth of the Moon' },
    connections: ['CARD-04', 'CARD-06'],
  },
  {
    id: 'CARD-06', ring: 1, key: 'first-life', status: 'full',
    name: 'First life', subtitle: 'The Smallest Beginning', kind: 'Event',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 3.5 billion years ago', ya: 3.5e9, fromYa: 3.8e9, toYa: 3.5e9 },
    character: {
      heading: 'The Main Characters',
      name: 'Early microbes', role: 'Single cells, the first living things we know of',
      bio: 'They had no brain, no shell, no leaf. Just a cell that could feed and copy itself. Every plant, animal and person today descends from them.',
    },
    tagline: 'Life began very small, and it never stopped.',
    science: {
      title: 'Microbes and layered mounds',
      text: 'The oldest clear signs of life are tiny microbes and layered mounds called stromatolites, about 3.5 billion years old, found in Western Australia. Chemical traces in older rocks hint at life even earlier. How life first began is still an open question.',
      evidence: [
        'Stromatolites and microfossils from Western Australia, about 3.5 billion years old (some claims are debated)',
        'Carbon traces in rocks up to about 3.8 billion years old',
      ],
    },
    timeTaken: { label: 'Within a few hundred million years', text: 'Life shows up in the record fairly soon after the oceans formed.' },
    thoughtShift: { from: 'Life appeared fully formed.', to: 'Life began as simple cells and grew over billions of years.' },
    visual: { scene: 'Warm shallow water with tiny glowing cells and layered green mounds.', palette: ['#021210', '#0b4a40', '#7fe3c4'], caption: 'The first cells' },
    connections: ['CARD-05', 'CARD-07'],
  },
  {
    id: 'CARD-07', ring: 1, key: 'oxygen', status: 'full',
    name: 'Photosynthesis and oxygen', subtitle: 'Microbes That Changed the Air', kind: 'Event',
    tag: 'evidence', confidence: 'solid',
    when: { label: 'About 2.4 billion years ago', ya: 2.4e9, fromYa: 2.7e9, toYa: 2.2e9 },
    character: {
      heading: 'The Main Characters',
      name: 'Cyanobacteria', role: 'Sunlight-eating microbes',
      bio: 'These tiny blue-green cells learned to make food from sunlight, water and carbon dioxide. Their waste gas was oxygen.',
    },
    tagline: 'Tiny cells changed the air for everyone after them.',
    science: {
      title: 'The Great Oxidation',
      text: 'Cyanobacteria released oxygen for a long time before it built up in the air. Around 2.4 billion years ago it rose sharply, an event called the Great Oxidation. It rusted the rocks, changed the seas and sky, and later made large animal life possible.',
      evidence: [
        'Banded iron formations: layered rocks rusted by early oxygen',
        'A change in sulphur chemistry in rocks around 2.4 billion years ago',
      ],
    },
    timeTaken: { label: 'Hundreds of millions of years', text: 'Oxygen built up slowly at first, then rose fast, over several hundred million years.' },
    thoughtShift: { from: 'Air is simply there, a given.', to: 'Living things made the air we breathe.' },
    visual: { scene: 'Blue-green water with bubbles rising into a pale sky.', palette: ['#031018', '#0b5a66', '#9ff0e0'], caption: 'The first breath of oxygen' },
    connections: ['CARD-06', 'CARD-08'],
  },
  {
    id: 'CARD-08', ring: 1, key: 'first-animals', status: 'full',
    name: 'First animals', subtitle: 'The Sea Begins to Move', kind: 'Event',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 600 million years ago', ya: 6e8, fromYa: 6e8, toYa: 5.4e8 },
    character: {
      heading: 'The Main Characters',
      name: 'The first animals', role: 'Soft bodies on the sea floor',
      bio: 'They had no bones or shells. Many looked like fronds, discs or quilts. Then, within a few tens of millions of years, the sea held eyes, shells, legs and hunters.',
    },
    tagline: 'The sea began to move.',
    science: {
      title: 'Soft bodies, then a burst of new shapes',
      text: 'Soft-bodied animals appear in the fossil record about 600 million years ago, in a time called the Ediacaran. About 540 million years ago a burst of new body shapes appears, often called the Cambrian explosion.',
      evidence: [
        'Ediacaran fossils, such as Mistaken Point in Canada, about 570 million years old',
        'Cambrian fossils, such as the Burgess Shale, about 508 million years old',
      ],
    },
    timeTaken: { label: 'Nearly 3 billion years of single cells came first', text: 'Between the first microbes and the first animals lies almost three billion years.' },
    thoughtShift: { from: 'Life was only microscopic.', to: 'Life grew bodies, moved, and began to hunt and hide.' },
    visual: { scene: 'A dim sea floor with soft frond shapes and a small creature gliding.', palette: ['#020a14', '#06344f', '#69d2ff'], caption: 'The first animals' },
    connections: ['CARD-07', 'CARD-09'],
  },
  {
    id: 'CARD-09', ring: 1, key: 'mammals-rise', status: 'full',
    name: 'Mammals rise after the dinosaurs', subtitle: 'After the Great Fall', kind: 'Event',
    tag: 'evidence', confidence: 'solid',
    when: { label: 'About 66 million years ago', ya: 6.6e7, fromYa: 6.6e7, toYa: 6.0e7 },
    character: {
      heading: 'Who Worked It Out',
      name: 'Luis and Walter Alvarez', role: 'A father-and-son team, physicist and geologist',
      bio: 'In 1980 they found a thin clay layer rich in iridium in rocks of exactly this age, and proposed that a huge asteroid caused the extinction. The Chicxulub crater in Mexico was linked to it about a decade later.',
    },
    tagline: 'After the great fall, the small ones inherited the Earth.',
    science: {
      title: 'An asteroid, and a new world',
      text: 'About 66 million years ago an asteroid struck near today’s Yucatán in Mexico, while huge volcanic eruptions were also happening in India. Most large dinosaurs died out. Small mammals survived and, over the next few million years, spread into many new forms.',
      evidence: [
        'Chicxulub impact crater, Mexico',
        'A thin iridium-rich clay layer found around the world at this time',
      ],
    },
    timeTaken: { label: 'A moment to end, millions of years to refill', text: 'The large dinosaurs were gone in a very short time on the geological scale. Mammals took several million years to fill the empty places.' },
    thoughtShift: { from: 'Great changes in life are always slow.', to: 'One event can reshape all life.' },
    visual: { scene: 'A fiery streak in the sky over a dark landscape. A tiny furry creature watches from a burrow.', palette: ['#120805', '#5a1a0a', '#ff9a3c'], caption: 'The day the sky burned' },
    connections: ['CARD-08', 'CARD-10'],
  },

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
