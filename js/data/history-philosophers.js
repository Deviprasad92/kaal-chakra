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
  }
];
