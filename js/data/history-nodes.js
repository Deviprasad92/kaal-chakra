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
    {
    id: 'CARD-10', ring: 2, key: 'stone-tools', status: 'full',
    name: 'Stone tools', subtitle: 'The Sharp Edge', kind: 'Invention',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 2.6 million years ago (older finds claimed)', ya: 2.6e6, fromYa: 3.3e6, toYa: 2.6e6 },
    character: {
      heading: 'Who Made Them',
      name: 'Early toolmakers', role: 'Ancestors who struck stone against stone',
      bio: 'We do not know their names, and we are not sure which ancestor species they were. Their sharp flakes let them cut meat, scrape hides and crack bones for the rich food inside.',
    },
    tagline: 'The first time a hand made something sharper than itself.',
    science: {
      title: 'Flakes struck from stone',
      text: 'Early toolmakers struck one stone against another to break off sharp flakes. The best-known early tool style, called Oldowan, appears about 2.6 million years ago. Some finds from Kenya are claimed to be as old as 3.3 million years, but that age is debated.',
      evidence: [
        'Gona, Ethiopia: stone tools about 2.6 million years old',
        'Lomekwi, Kenya: tools claimed to be about 3.3 million years old (debated)',
      ],
    },
    timeTaken: { label: 'Nearly a million years with little change', text: 'The simple flake tools stayed almost the same for a very long time, before shaped hand-axes appeared.' },
    thoughtShift: { from: 'Hands can only take what nature gives.', to: 'Hands can shape the world into tools.' },
    visual: { scene: 'Two hands strike a round stone. A sharp flake flies off in a spray of sparks.', palette: ['#0d0a08', '#3b2a1c', '#d8b98a'], caption: 'The first edge' },
    connections: ['CARD-01', 'CARD-11'],
  },
  {
    id: 'CARD-11', ring: 2, key: 'homo-sapiens', status: 'full',
    name: 'Homo sapiens', subtitle: 'People Like Us', kind: 'Event',
    tag: 'both', confidence: 'estimated',
    when: { label: 'About 300,000 years ago', ya: 300000, fromYa: 315000, toYa: 200000 },
    character: {
      heading: 'The Main Characters',
      name: 'Early Homo sapiens', role: 'The first people with faces like ours',
      bio: 'The oldest known bones were found at Jebel Irhoud in Morocco. Faces already looked modern, though the skull was still longer than ours. The fully rounded modern skull developed later.',
    },
    tagline: 'The branch of the family that became us.',
    science: {
      title: 'Modern people take shape in Africa',
      text: 'Bones from Jebel Irhoud in Morocco, about 300,000 years old, are among the earliest known Homo sapiens. Other finds from Ethiopia, about 230,000 and 160,000 years old, show our species across Africa. Later groups spread to every continent.',
      evidence: [
        'Jebel Irhoud, Morocco: bones and tools, about 300,000 years old',
        'Omo Kibish and Herto, Ethiopia: early modern human skulls',
      ],
    },
    spiritual: {
      title: 'Manu, forefather of humankind',
      text: 'Many traditions remember a first human or first lawgiver. In the Indian tradition it is Manu, and the word manushya, meaning human, is traced to his name. The Cosmic Clock counts the reigns of the Manus as Manvantaras.',
      source: 'Shatapatha Brahmana 1.8 and the Puranas',
    },
    timeTaken: { label: 'Millions of years of ancestors', text: 'Our species is only the latest chapter. It came after millions of years of earlier human ancestors.' },
    thoughtShift: { from: 'Humans appeared suddenly, fully formed.', to: 'Humans grew out of a long family tree.' },
    visual: { scene: 'A family walks across a golden grassland at sunrise, with tall acacia trees behind them.', palette: ['#120a05', '#6a3a14', '#f2c36b'], caption: 'People like us' },
    connections: ['CARD-01', 'CARD-12', 'CARD-16'],
  },
  {
    id: 'CARD-12', ring: 2, key: 'bhasha', status: 'full',
    name: 'Bhasha (language)', subtitle: 'The Voice That Carries Ideas', kind: 'Invention',
    tag: 'both', confidence: 'debated',
    when: { label: 'At least 100,000 years ago (estimate)', ya: 100000, fromYa: 500000, toYa: 50000 },
    character: {
      heading: 'Who Gave It To Us',
      name: 'Our nameless ancestors', role: 'The first speakers',
      bio: 'No one invented language alone. It grew between mothers and children, hunters and neighbours, over countless generations, until sounds could carry stories, plans and names.',
    },
    tagline: 'Sound learned to carry a thought from one mind to another.',
    science: {
      title: 'Speech leaves no fossil',
      text: 'We cannot dig up a spoken word, so scientists work from clues: the shape of the throat and brain, and signs of symbolic thinking such as engraved ochre. Estimates of when language began range from about 500,000 to 50,000 years ago, and the question is still open.',
      evidence: [
        'Blombos Cave, South Africa: engraved ochre, about 75,000 years old',
        'No direct fossil of speech exists, so the date stays uncertain',
      ],
    },
    spiritual: {
      title: 'Vak and Shabda Brahman',
      text: 'The Vedic tradition praises Vak, the Word, as the force that moves through all creation. Later thinkers taught that sound itself is the root of the world, called Shabda Brahman.',
      source: 'Rigveda 10.125 (Vak Sukta); Bhartrihari, Vakyapadiya',
    },
    timeTaken: { label: 'Not known', text: 'Language grew slowly over many generations. Because speech leaves no fossil, we cannot say how long it took.' },
    thoughtShift: { from: 'Sounds can only warn and call.', to: 'Sounds can hold stories, plans and ideas.' },
    visual: { scene: 'People sit in a circle by a fire. Glowing sound-waves rise from their mouths into the dark.', palette: ['#0a0614', '#3a1c5a', '#e2c07d'], caption: 'The first stories' },
    connections: ['CARD-01', 'CARD-14', 'CARD-20'],
  },
  {
    id: 'CARD-13', ring: 2, key: 'ritual-burial', status: 'full',
    name: 'Ritual burial', subtitle: 'Care for the Departed', kind: 'Practice',
    tag: 'both', confidence: 'estimated',
    when: { label: 'About 100,000 years ago', ya: 100000, fromYa: 120000, toYa: 90000 },
    character: {
      heading: 'The Main Characters',
      name: 'The first mourners', role: 'People who buried their dead with care',
      bio: 'Someone dug a grave, laid a body in it and placed red ochre or shell beside it. That small act tells us that loss mattered and that memory was already alive.',
    },
    tagline: 'The first time someone said: do not simply leave them.',
    science: {
      title: 'Graves with offerings',
      text: 'At Qafzeh and Skhul in Israel, people were buried about 100,000 years ago with red ochre and shell objects. Earlier signs of burial are claimed from other sites, but those are debated.',
      evidence: [
        'Qafzeh Cave, Israel: burials with red ochre, about 100,000 years old',
        'Skhul Cave, Israel: burials with shell objects',
      ],
    },
    spiritual: {
      title: 'Antyeshti, the last offering',
      text: 'In the Vedic tradition the funeral rite is called Antyeshti, the last offering, and the departed are remembered in hymns that honour the journey beyond life.',
      source: 'Rigveda 10.14 to 10.18 (funeral hymns)',
    },
    timeTaken: { label: 'Not known', text: 'The first graves are only the earliest we have found. Care for the dead may be much older.' },
    thoughtShift: { from: 'Death is simply the end.', to: 'The dead deserve care, memory and meaning.' },
    visual: { scene: 'A quiet hillside at dusk. A small group stands around a grave scattered with red earth and shells.', palette: ['#0b0507', '#4a1a1f', '#d77a5a'], caption: 'The first farewell' },
    connections: ['CARD-12', 'CARD-14'],
  },
  {
    id: 'CARD-14', ring: 2, key: 'cave-art', status: 'full',
    name: 'Cave art', subtitle: 'Pictures on the Rock', kind: 'Art',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 50,000 years ago or more', ya: 50000, fromYa: 73000, toYa: 40000 },
    character: {
      heading: 'Who Made It',
      name: 'The first painters', role: 'People who drew what they saw and imagined',
      bio: 'They ground ochre into paint and used walls of rock as their page. Some pictures show animals, some show hands, and some show scenes with people and stories. India has rich rock art too, such as the shelters of Bhimbetka.',
    },
    tagline: 'The first walls to hold a thought.',
    science: {
      title: 'Paint, stone and imagination',
      text: 'A painting of a pig and human figures in a cave on Sulawesi, Indonesia, is about 51,000 years old and is among the oldest known pictures that tell a scene. Older scratched designs from South Africa go back about 73,000 years. Claims of even older cave art in Spain are debated.',
      evidence: [
        'Leang Karampuang, Sulawesi: painted scene, about 51,000 years old',
        'Blombos Cave, South Africa: drawn ochre pattern, about 73,000 years old',
      ],
    },
    timeTaken: { label: 'Tens of thousands of years of practice', text: 'From a scratched pattern to a painted scene took a very long time of imagination and practice.' },
    thoughtShift: { from: 'Seeing only what is in front of you.', to: 'Showing what is remembered and imagined.' },
    visual: { scene: 'A torch lights a rock wall. A herd of painted animals and a handprint glow on the stone.', palette: ['#0c0805', '#4a2c14', '#e8a35a'], caption: 'The first gallery' },
    connections: ['CARD-12', 'CARD-13', 'CARD-15'],
  },
  {
    id: 'CARD-15', ring: 2, key: 'sewing', status: 'full',
    name: 'Sewing and clothing', subtitle: 'A Warm Skin of Our Own', kind: 'Invention',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 40,000 to 50,000 years ago', ya: 45000, fromYa: 50000, toYa: 40000 },
    character: {
      heading: 'Who Made It',
      name: 'The first tailors', role: 'People who stitched hides into clothes',
      bio: 'With a bone needle and a thread of sinew or plant fibre, they could cut and join hides to fit the body. Warm, close-fitting clothes opened the cold north to people.',
    },
    tagline: 'We began to carry our own climate with us.',
    science: {
      title: 'The needle with an eye',
      text: 'A bone needle with an eye, about 50,000 years old, was found at Denisova Cave in Siberia. Fitted clothing helped people live through the ice age. Simple wraps and cloaks likely came long before sewing.',
      evidence: [
        'Denisova Cave, Siberia: bone needle with an eye, about 50,000 years old',
      ],
    },
    timeTaken: { label: 'Not known exactly', text: 'Wraps and hides were probably worn long before sewn clothing, so the full story took much longer than the needle shows.' },
    thoughtShift: { from: 'The body must adapt to the climate.', to: 'We can make our own climate to wear.' },
    visual: { scene: 'A figure in stitched fur sits by a fire in snow, a bone needle in hand.', palette: ['#06101a', '#1a3550', '#cfe3f2'], caption: 'The first stitch' },
    connections: ['CARD-01', 'CARD-14'],
  },

  /* ============ R3 · First Civilizations ============ */
    {
    id: 'CARD-16', ring: 3, key: 'agriculture', status: 'full',
    name: 'Agriculture', subtitle: 'Seeds Planted, Villages Born', kind: 'Invention',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 11,500 years ago (different places, different times)', ya: 11500, fromYa: 12000, toYa: 8000 },
    character: {
      heading: 'Who Made It',
      name: 'The first farmers', role: 'Gatherers who began to sow and tend',
      bio: 'No single person invented farming. In the Fertile Crescent, in the Yangtze valley, in the Indus plains and elsewhere, people slowly learned to save seed, plant it and choose the best plants year after year.',
    },
    tagline: 'People stopped only following food and began to grow it.',
    science: {
      title: 'Wild grass becomes grain',
      text: 'In the Fertile Crescent, wheat and barley were being cultivated about 11,500 years ago. Rice was grown in the Yangtze valley about 9,000 years ago. In South Asia, early farming at Mehrgarh, now in Pakistan, begins about 9,000 years ago. Farming grew up in several places on its own.',
      evidence: [
        'Fertile Crescent: early wheat and barley, about 11,500 years ago',
        'Mehrgarh, Pakistan: early farming and herding, from about 9,000 years ago',
      ],
    },
    timeTaken: { label: 'Thousands of years', text: 'Plants changed slowly as people chose seeds. It took thousands of years before whole communities lived by farming.' },
    thoughtShift: { from: 'Take what nature gives, and move on.', to: 'Grow what you need, and stay.' },
    visual: { scene: 'A field of golden grain at sunrise. A woman cuts it with a stone sickle while children carry sheaves.', palette: ['#120c04', '#6a4a12', '#f2d06b'], caption: 'The first harvest' },
    connections: ['CARD-11', 'CARD-17', 'CARD-21'],
  },
  {
    id: 'CARD-17', ring: 3, key: 'pottery', status: 'full',
    name: 'Pottery and settled villages', subtitle: 'Fire Turns Clay to Stone', kind: 'Invention',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 10,000 years ago (earliest pots about 20,000)', ya: 10000, fromYa: 20000, toYa: 9000 },
    character: {
      heading: 'Who Made It',
      name: 'The first potters', role: 'People who shaped clay and fired it',
      bio: 'Potters learned that wet clay, once shaped and fired, becomes hard and holds water. Pots let people cook, store grain and carry water, which made staying in one place far easier.',
    },
    tagline: 'Soft earth, hardened by fire, learned to hold the harvest.',
    science: {
      title: 'Pots and the first villages',
      text: 'Pottery fragments from Xianrendong Cave in China are about 20,000 years old, among the oldest known. Pottery became common with farming villages. At Catalhoyuk in Turkey, thousands of people lived in a dense town about 9,000 years ago.',
      evidence: [
        'Xianrendong Cave, China: pottery about 20,000 years old',
        'Catalhoyuk, Turkey: large settled town, about 9,000 years old',
      ],
    },
    timeTaken: { label: 'Thousands of years', text: 'Early pots appear long before farming, but they became common only when people settled and had grain to store.' },
    thoughtShift: { from: 'Carry only what you can hold in your hands.', to: 'Store, cook and keep for later.' },
    visual: { scene: 'A potter shapes a wet clay pot beside a small kiln. Round huts stand in the background.', palette: ['#100805', '#5a2c12', '#d9884a'], caption: 'The first pots' },
    connections: ['CARD-01', 'CARD-16', 'CARD-19'],
  },
  {
    id: 'CARD-18', ring: 3, key: 'bronze', status: 'full',
    name: 'Bronze', subtitle: 'The First Made Metal', kind: 'Invention',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 3300 BCE (begins at different times in different places)', ya: 5300, fromYa: 5300, toYa: 3200 },
    character: {
      heading: 'Who Made It',
      name: 'The first metalworkers', role: 'Smiths who mixed copper with tin',
      bio: 'They learned that copper melted with a little tin makes bronze, a metal harder than either. It could be cast into blades, tools and bells, but tin was rare, so trade routes grew to carry it.',
    },
    tagline: 'A new material that humans made rather than found.',
    science: {
      title: 'Fire made hotter',
      text: 'Copper melts at about 1,085 degrees Celsius. Smiths used furnaces and blown air to reach such heat, then poured the metal into moulds. Bronze Age cultures grew in the Near East, the Indus region, China and Europe, each at its own time.',
      evidence: [
        'Near East: early bronze objects from about 3300 BCE',
        'Indus cities: bronze tools and figures, such as the small dancing girl of Mohenjo-daro',
      ],
    },
    timeTaken: { label: 'Thousands of years after the first copper', text: 'Copper was worked for thousands of years before smiths found how to alloy it into bronze.' },
    thoughtShift: { from: 'Use the materials as you find them.', to: 'Combine materials to make a better one.' },
    visual: { scene: 'A smith pours glowing metal from a clay crucible into a stone mould. Sparks fly in the dark.', palette: ['#0c0604', '#5a2a0c', '#ff9a3c'], caption: 'The first alloy' },
    connections: ['CARD-01', 'CARD-19', 'CARD-23'],
  },
  {
    id: 'CARD-19', ring: 3, key: 'wheel', status: 'full',
    name: 'Wheel', subtitle: 'The Roll That Moved the World', kind: 'Invention',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 3500 BCE', ya: 5500, fromYa: 5500, toYa: 5100 },
    character: {
      heading: 'Who Made It',
      name: 'Early carpenters and potters', role: 'Makers of wheels, axles and carts',
      bio: 'A wheel that turns on a fixed axle needs very careful carpentry. The craftsmen who made the first ones are unknown, and wheeled carts appear across Europe and the Near East within a few centuries.',
    },
    tagline: 'A circle that learned to carry a load.',
    science: {
      title: 'Carts and potter\u2019s wheels',
      text: 'The earliest evidence for wheeled carts dates from about 3500 to 3350 BCE, including a pot from Bronocice in Poland that shows one. The oldest wheel that survives, from the Ljubljana Marshes in Slovenia, is about 5,150 years old. Potter\u2019s wheels appear in the same age.',
      evidence: [
        'Bronocice, Poland: pot with a cart picture, about 3500 to 3350 BCE',
        'Ljubljana Marshes, Slovenia: oldest surviving wooden wheel, about 5,150 years old',
      ],
    },
    timeTaken: { label: 'Thousands of years after farming', text: 'The wheel came long after farming began, because it needs good tools to cut wood and a precise fit for the axle.' },
    thoughtShift: { from: 'Carry it, or drag it.', to: 'Let it roll.' },
    visual: { scene: 'An ox pulls a wooden cart with two solid wheels along a dusty track at sunset.', palette: ['#0f0905', '#5a3a14', '#e8b45a'], caption: 'The first cart' },
    connections: ['CARD-17', 'CARD-18', 'CARD-20'],
  },
  {
    id: 'CARD-20', ring: 3, key: 'writing', status: 'full',
    name: 'Writing', subtitle: 'Memory Written in Clay', kind: 'Invention',
    tag: 'evidence', confidence: 'solid',
    when: { label: 'About 3200 BCE', ya: 5200, fromYa: 5300, toYa: 5100 },
    character: {
      heading: 'Who Made It',
      name: 'The scribes of Uruk', role: 'Keepers of records in Sumer',
      bio: 'The first scribes pressed marks into wet clay to count grain, sheep and rations. Over time the marks began to stand for sounds and words. Egypt developed hieroglyphs at about the same time, and China developed its own writing much later.',
    },
    tagline: 'For the first time, a word could outlive the speaker.',
    science: {
      title: 'From counting to writing',
      text: 'The oldest known clay tablets come from Uruk in Mesopotamia, about 3300 to 3200 BCE, and mostly record goods and amounts. The marks later grew into cuneiform, a script for whole languages. The Indus cities had their own script on seals, which has not been deciphered.',
      evidence: [
        'Uruk, Mesopotamia: early clay tablets, about 3300 to 3200 BCE',
        'Indus seals: a script that scholars still cannot read',
      ],
    },
    timeTaken: { label: 'Several centuries', text: 'The step from simple counting marks to a full script took several centuries.' },
    thoughtShift: { from: 'Memory lives only in people.', to: 'Memory can be stored outside the mind.' },
    visual: { scene: 'A scribe kneels with a reed stylus and presses marks into a smooth clay tablet.', palette: ['#0e0a06', '#5a4220', '#e0c28a'], caption: 'The first records' },
    connections: ['CARD-12', 'CARD-21', 'CARD-22'],
  },
  {
    id: 'CARD-21', ring: 3, key: 'indus-cities', status: 'full',
    name: 'Indus cities', subtitle: 'Cities Planned in Grids', kind: 'Event',
    tag: 'evidence', confidence: 'solid',
    when: { label: 'About 2600 BCE', ya: 4600, fromYa: 4600, toYa: 3900 },
    character: {
      heading: 'Who Built It',
      name: 'The people of the Indus', role: 'Builders of Harappa, Mohenjo-daro and Dholavira',
      bio: 'We do not know their names or their rulers, because their script is unread. We do know that they built planned cities with straight streets, covered drains, weights in standard units and wide trade with Mesopotamia.',
    },
    tagline: 'Cities with drains, streets and weights, built without a single known name.',
    science: {
      title: 'Planned towns and wide trade',
      text: 'The mature Indus cities flourished from about 2600 to 1900 BCE across today\u2019s Pakistan and north-west India. Mohenjo-daro had a grid of streets and covered drains. Dholavira in Gujarat had large water reservoirs. Their goods have been found as far as Mesopotamia.',
      evidence: [
        'Mohenjo-daro: grid streets and covered drains',
        'Dholavira, Gujarat: stepped water reservoirs',
        'Standard stone weights found at many Indus sites',
      ],
    },
    timeTaken: { label: 'About 4,000 years from early farming', text: 'From the first farming at Mehrgarh to the great planned cities took about four thousand years.' },
    thoughtShift: { from: 'A village grows as it likes.', to: 'A city is planned for thousands.' },
    visual: { scene: 'A brick city at dawn: straight streets, a great bath, and traders with loaded carts.', palette: ['#0d0806', '#5a2e14', '#e0905a'], caption: 'A planned city' },
    connections: ['CARD-16', 'CARD-20', 'CARD-22'],
  },
  {
    id: 'CARD-22', ring: 3, key: 'vedic-oral', status: 'full',
    name: 'Vedic oral tradition', subtitle: 'Knowledge Kept by Voice', kind: 'Tradition',
    tag: 'tradition', confidence: 'debated',
    when: { label: 'Scholars: about 1500 BCE. Tradition: far older', ya: 3500, fromYa: 3500, toYa: 3200 },
    character: {
      heading: 'The Keepers',
      name: 'The Rishis and their reciters', role: 'Seers who heard the hymns, and families who kept them',
      bio: 'In the tradition, seers such as the Angirasas, Vasishtha and Vishvamitra received the hymns, and families memorised and handed them down by voice, from teacher to student, for many generations.',
    },
    tagline: 'A library carried in memory, kept word for word.',
    science: {
      title: 'Scholars date it by language',
      text: 'Scholars place the composition of the Rigveda at roughly 1500 to 1200 BCE, using the language of the hymns and comparison with other ancient texts. No written copy from that age exists, because the hymns were passed by mouth for a very long time.',
      evidence: [
        'Language comparison with other ancient Indo-Aryan and Iranian texts',
        'Recitation methods such as pada-patha guard every syllable and accent',
        'UNESCO recognises Vedic chanting as living intangible heritage',
      ],
    },
    spiritual: {
      title: 'Shruti, the heard knowledge',
      text: 'The tradition calls the Vedas shruti, that which was heard, and holds them to be eternal and not made by any human author. For this reason it gives no date for their beginning. The hymns of Agni open the Rigveda.',
      source: 'Rigveda; the shruti tradition',
    },
    timeTaken: { label: 'Not dated by tradition', text: 'Scholars estimate several centuries of composition. The tradition itself does not put a date on the Vedas.' },
    thoughtShift: { from: 'Knowledge needs a book.', to: 'Knowledge can live in a trained memory.' },
    visual: { scene: 'A teacher and students sit in a circle under a banyan tree, chanting in rhythm as a sacred fire burns.', palette: ['#0c0705', '#4a2810', '#f0a030'], caption: 'The unbroken voice' },
    connections: ['CARD-01', 'CARD-12', 'CARD-24'],
  },
  {
    id: 'CARD-23', ring: 3, key: 'iron', status: 'full',
    name: 'Iron', subtitle: 'The Metal of Many', kind: 'Invention',
    tag: 'evidence', confidence: 'estimated',
    when: { label: 'About 1200 BCE (earlier in some places)', ya: 3200, fromYa: 3500, toYa: 2800 },
    character: {
      heading: 'Who Made It',
      name: 'The first ironsmiths', role: 'Workers who turned ore into hard tools',
      bio: 'Iron ore is common, unlike tin, so iron tools could be made by many more people. Early smelters made a spongy lump called a bloom and hammered it into shape, which made ploughs, axes and swords that were stronger and cheaper.',
    },
    tagline: 'A metal for the field and the forge, within reach of many.',
    science: {
      title: 'Hammered from the bloom',
      text: 'Iron objects spread through the Near East around 1200 BCE and appear in several regions of South Asia from the late second millennium BCE. Because iron ore is widespread, iron tools were cheaper than bronze and farmers could clear forest and plough heavier soil.',
      evidence: [
        'Anatolia and the Near East: iron use grows from about 1200 BCE',
        'South Asia: iron objects in several regions from the late second millennium BCE',
      ],
    },
    timeTaken: { label: 'Centuries after bronze', text: 'Iron came about two thousand years after the first bronze, because smelting and shaping it asked for new skills.' },
    thoughtShift: { from: 'Good tools belong only to the rich.', to: 'Strong tools can be made by many.' },
    visual: { scene: 'A smith hammers a glowing iron bar on an anvil. A plough stands ready in the doorway.', palette: ['#0a0708', '#3a2a2a', '#ff7a3c'], caption: 'The first iron plough' },
    connections: ['CARD-18', 'CARD-16'],
  },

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
