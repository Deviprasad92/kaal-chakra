/* AEONARA - Philosopher (darshnik) cards, CARD-48 onward. Merged into NODES by one line at the bottom of history-nodes.js. */
export const PHILOSOPHERS = [
  {
    id: 'CARD-48', ring: 4, key: 'buddha', status: 'full',
    name: 'Buddha', subtitle: 'Siddhartha Gautama, the Awakened One',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 6th to 5th century BCE (dates debated)', ya: 2500, fromYa: 2589, toYa: 2426 },
    character: {
      heading: 'The philosopher', name: 'Siddhartha Gautama', role: 'Founder of the Buddhist path',
      bio: 'Born into the Shakya clan in the Lumbini region, he left home and later taught across the Ganges plain. He wrote nothing himself; his teachings were carried by his followers.'
    },
    tagline: 'Suffering has a cause, and a way out.',
    science: {
      title: 'History lens',
      text: 'No record from his own lifetime survives. His life story was written down long after his death, so every date is an estimate. The 20th-century scholarly view placed his life at c. 563 to 483 BCE. Since a 1988 symposium many scholars place his death later, between about 410 and 370 BCE; Gombrich argues for c. 404 BCE. The first firm anchor is an inscription of Ashoka at Lumbini from c. 249 BCE, naming it as the Buddha\'s birthplace.',
      evidence: [
        'Ashoka\'s Lumbini pillar inscription (his 20th regnal year, c. 249 BCE)',
        'Archaeological evidence for Buddhism is scarce before Ashoka and abundant after',
        'Pali Canon first written down in Sri Lanka in the first century BCE'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Pali (Theravada) sources date him c. 623 to 543 BCE; Sanskrit sources preserved in East Asia place his death about 100 years before Ashoka. Tradition names four places: birth at Lumbini, awakening at Bodh Gaya, the first sermon at Sarnath, and death (parinirvana) at Kushinagar.',
      source: 'Pali Canon (Tipitaka), including the Dhammacakkappavattana Sutta'
    },
    timeTaken: { label: 'From teaching to written canon', text: 'Several centuries of oral transmission before the Pali Canon was written down in the first century BCE.' },
    thoughtShift: { from: 'Suffering is simply the condition of life', to: 'Suffering has a cause, an end, and a path' },
    visual: { scene: 'A seated figure under a peepal tree at dawn, a deer park far behind', palette: ['#c8962e', '#5a7a3a', '#f3e2b5'], caption: 'The Awakened One' },
    teachings: [
      'The Four Noble Truths: suffering (dukkha), its cause, its ending, and the path',
      'The Middle Way between indulgence and harsh self-denial',
      'The Noble Eightfold Path',
      'Dependent origination (paticca-samuppada)',
      'Impermanence and non-self (anicca, anatta)'
    ],
    works: [
      'He wrote nothing himself',
      'Pali Canon (Tipitaka), preserved by the Theravada school',
      'Dhammacakkappavattana Sutta, the first sermon at Sarnath',
      'Parallel teachings in the Agama collections of other early schools'
    ],
        connections: ['CARD-24']
  },
  {
    id: 'CARD-49', ring: 4, key: 'mahavira', status: 'full',
    name: 'Mahavira', subtitle: 'Vardhamana, the 24th Tirthankara',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 6th to 5th century BCE (dates debated)', ya: 2540, fromYa: 2625, toYa: 2451 },
    character: {
      heading: 'The philosopher', name: 'Vardhamana Mahavira', role: 'Teacher of the Jain path',
      bio: 'Born in the Vajji region of present-day Bihar, he became a wandering ascetic and is counted by the Jains as the last of their 24 tirthankaras. He lived in the same age as the Buddha.'
    },
    tagline: 'Do no harm, and see every side of the truth.',
    science: {
      title: 'History lens',
      text: 'No writing from his lifetime survives. The traditional dates are 599 to 527 BCE, but many scholars think they are up to a century too early, since he was a contemporary of the Buddha. Some scholars suggest he died around 425 BCE or a little earlier. His story first appears in the Acaranga, written centuries after him.',
      evidence: [
        'The Acaranga, where his story first appears, is placed by one estimate in the 3rd to 2nd century BCE',
        'Buddhist texts mention the Nirgrantha ascetics, not a new founder',
        'Earliest images come from Mathura, 1st century BCE to 2nd century CE'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Jain tradition holds that Vardhamana was born in 599 BCE and renewed an eternal teaching as the 24th tirthankara, rather than founding a new religion. The Svetambara tradition places his nirvana in 527 BCE, the Digambara tradition in 510 BCE. He is said to have reached kevala (omniscience) after strict asceticism and to have died at Pavapuri.',
      source: 'Jain Agamas; Kalpa Sutra (Svetambara tradition)'
    },
    timeTaken: { label: 'From teaching to written scripture', text: 'The teachings were carried orally for a long time. Councils later codified the scriptures, and the two main Jain traditions still differ on his life and texts.' },
    thoughtShift: { from: 'Truth is held from a single side', to: 'Truth has many sides (anekantavada)' },
    visual: { scene: 'A barefoot monk walking a forest path at sunrise, a small deer and a bird beside him', palette: ['#d9a441', '#6b8f4e', '#f6e6c0'], caption: 'The Great Hero' },
    teachings: [
      'Ahimsa: non-violence toward all living beings',
      'Anekantavada: reality is many-sided, so no single view is complete',
      'The five great vows (mahavratas) of the Jain ascetic',
      'Karma and liberation through strict self-discipline'
    ],
    works: [
      'He wrote nothing himself',
      'Jain Agamas, which tradition says were compiled by his chief disciple Indrabhuti Gautama',
      'Acaranga Sutra, where his story first appears',
      'Kalpa Sutra (Svetambara tradition), an account of his life'
    ],
    connections: ['CARD-24', 'CARD-48']
  },
  {
    id: 'CARD-50', ring: 4, key: 'kapila', status: 'full',
    name: 'Kapila', subtitle: 'Sage of Samkhya',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'Undated sage; classical text c. 4th century CE', ya: 2576, fromYa: 2633, toYa: 1676 },
    character: {
      heading: 'The philosopher', name: 'Kapila', role: 'Traditional founder of Samkhya',
      bio: 'Known only through legend. Tradition names him the first master of Samkhya, who passed it to his disciple Asuri. Nothing certain is known about his life.'
    },
    tagline: 'Know the witness apart from nature.',
    science: {
      title: 'History lens',
      text: 'No text from Kapila survives. The oldest surviving Samkhya work is the Samkhyakarika of Ishvarakrishna, dated around the 4th century CE; a Chinese translation existed by the later 6th century. The Samkhya Sutra attributed to Kapila is, in the form we have it, a later text. Some scholars place Kapila in the 6th or 7th century BCE, which would be about a thousand years before the Karika.',
      evidence: [
        'Samkhyakarika, c. 4th century CE, the oldest surviving Samkhya work',
        'Chinese translation by Paramartha, c. 557 to 569 CE',
        'The Karika itself names the line Kapila, Asuri, Panchashika, then Ishvarakrishna'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Indian tradition names Kapila and his disciple Asuri as the first masters of Samkhya and treats them as belonging to remote antiquity. Samkhya is one of the six classical darshanas.',
      source: 'Samkhya Sutra (attributed to Kapila); Samkhyakarika'
    },
    timeTaken: { label: 'From sage to written system', text: 'Kapila is known only through legend; the oldest surviving Samkhya text appears many centuries later, possibly a thousand years or more.' },
    thoughtShift: { from: 'I am what I experience: body, mind and world', to: 'Pure consciousness (purusha) is distinct from nature (prakriti)' },
    visual: { scene: 'A quiet sage seated by a river, a still pond mirroring the sky beside him', palette: ['#b8893a', '#4a7a82', '#efe0b8'], caption: 'The First Master of Samkhya' },
    teachings: [
      'Two eternal realities: purusha (consciousness) and prakriti (nature)',
      'Twenty-five tattvas (principles), of which twenty-four belong to prakriti',
      'Liberation comes from discriminating purusha from prakriti',
      'The classical Karika is atheistic; the later Samkhya Sutra is more open to theism'
    ],
    works: [
      'Samkhya Sutra (attributed to Kapila; a later text in its present form)',
      'Samkhyakarika by Ishvarakrishna, 72 verses in the surviving version',
      'Tattva Samasa, a short text attributed to the school'
    ],
    connections: ['CARD-24']
  },
  {
    id: 'CARD-51', ring: 4, key: 'charvaka', status: 'full',
    name: 'Charvaka', subtitle: 'Brihaspati and the Lokayata school',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'Undated; texts lost; first datable mentions c. 2nd century BCE', ya: 2176, fromYa: 2176, toYa: 2176 },
    character: {
      heading: 'The philosopher', name: 'Brihaspati (Charvaka)', role: 'Named founder of the Lokayata materialist school',
      bio: 'Tradition names Brihaspati as the source of this school; Charvaka and Lokayata are names for the school itself. No reliable biography of any person survives.'
    },
    tagline: 'Trust what you can perceive.',
    science: {
      title: 'History lens',
      text: 'No original Charvaka text has survived. The school is known from quotations and summaries written by its Hindu and Buddhist opponents, so every account of it comes from the other side. The Barhaspatya Sutras are lost; about 54 to 60 verses have been gathered from quotations. A reference in Patanjali, taken by some scholars as pointing to them, suggests they were composed before about 150 BCE.',
      evidence: [
        'Barhaspatya (Lokayata) Sutras are lost, known only from fragmentary quotations',
        'Rival schools refer to them up to the 14th century',
        'Whether the Tattvopaplavasimha of Jayarashi Bhatta is a Charvaka work is disputed'
      ]
    },
    spiritual: {
      title: 'Traditional attribution',
      text: 'Indian tradition names Brihaspati as the source of this school and calls its followers Lokayata, those who hold to this world (loka) alone. The school rejected scriptural authority, so tradition knows it mostly as an opposing view.',
      source: 'Rival Hindu and Buddhist texts, such as the Sarvadarshanasamgraha (14th century)'
    },
    timeTaken: { label: 'Known only through opponents', text: 'The original texts are lost; the school survives in the summaries and refutations of rival authors, up to the 14th century.' },
    thoughtShift: { from: 'Scripture decides what is true', to: 'What can be perceived decides what is true' },
    visual: { scene: 'A lone figure in a busy marketplace looking up at the open sky, scrolls left on the ground', palette: ['#c8962e', '#8a5a3a', '#f3e2b5'], caption: 'The Doctrine of This World' },
    teachings: [
      'Perception is the main source of knowledge, as reported by its opponents',
      'Moderate Charvakas also accepted inference',
      'Matter (earth, water, fire, air) alone gives rise to consciousness',
      'The Vedas and other scriptures carry no authority',
      'Concern with this life; pleasure and well-being as the goal, as its critics describe it'
    ],
    works: [
      'Barhaspatya Sutras (lost; known from quotations)',
      'Tattvopaplavasimha by Jayarashi Bhatta (c. 7th to 8th century CE), whose link to the school is disputed',
      'Sarvadarshanasamgraha (14th century), an account written by an opponent'
    ],
    connections: ['CARD-24', 'CARD-48', 'CARD-49']
  },
  {
    id: 'CARD-52', ring: 4, key: 'kanada', status: 'full',
    name: 'Kanada', subtitle: 'Sage of Vaisheshika',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 6th to 2nd century BCE (debated)', ya: 2426, fromYa: 2626, toYa: 2126 },
    character: {
      heading: 'The philosopher', name: 'Kanada Kashyapa', role: 'Traditional founder of Vaisheshika',
      bio: 'Also called Uluka. His name is usually explained as "particle-eater" or "grain-eater". Almost nothing is known about his life.'
    },
    tagline: 'Divide matter, and you reach the indivisible.',
    science: {
      title: 'History lens',
      text: 'The Vaisheshika Sutra attributed to him was compiled sometime between the 6th and 2nd century BCE and reached its finished form between about 200 BCE and the start of the common era. It mentions Samkhya and Mimamsa but not Buddhism, so some scholars place it early. Some reference works place Kanada as late as the 2nd to 3rd century CE. Greek atomism offers a parallel, though Kanada ties his account to ethics and moral order.',
      evidence: [
        'Kushan-era texts of the 1st and 2nd century CE quote and discuss his doctrines',
        'The Sutra names Samkhya and Mimamsa but not Buddhism',
        'Earliest known commentary: the Padartha Dharma Sangraha of Prashastapada'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Tradition remembers him as the sage Kanada Kashyapa, also called Uluka. The Vaisheshika Sutra opens by defining dharma as the means to prosperity and liberation. The text does not mention God.',
      source: 'Vaisheshika Sutra, opening verses'
    },
    timeTaken: { label: 'From sutra to commentary', text: 'The sutra reached its finished form around the start of the common era; Prashastapada later wrote the earliest known commentary, and Vaisheshika merged with Nyaya by about the 11th century.' },
    thoughtShift: { from: 'Everything can be divided without end', to: 'Division stops at indivisible atoms (paramanu)' },
    visual: { scene: 'A sage in a field gathering fallen grains, tiny glowing specks floating around his hands', palette: ['#d0a040', '#6a8a5a', '#f5e7c2'], caption: 'The Particle-Eater' },
    teachings: [
      'Atomism: paramanu are indivisible and eternal; they combine to form all things',
      'Reality is described through categories (padarthas): substance, quality, action, generality, particularity and inherence',
      'Everyday events such as rainfall, rising fire and growing grass are explained in naturalistic terms',
      'The Sutra does not mention God'
    ],
    works: [
      'Vaisheshika Sutra, ten chapters',
      'Padartha Dharma Sangraha by Prashastapada, the earliest known commentary',
      'Dashapadarthashastra by Candra (648 CE), preserved only in Chinese translation'
    ],
    connections: ['CARD-24', 'CARD-50']
  }
];
