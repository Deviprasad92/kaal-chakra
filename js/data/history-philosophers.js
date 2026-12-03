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
  },
  {
    id: 'CARD-53', ring: 4, key: 'gautama-nyaya', status: 'full',
    name: 'Gautama Akshapada', subtitle: 'Teacher of Nyaya, the science of reasoning',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 6th century BCE to 2nd century CE (debated)', ya: 2176, fromYa: 2626, toYa: 1826 },
    character: {
      heading: 'The philosopher', name: 'Gautama (Akshapada)', role: 'Traditional author of the Nyaya Sutras',
      bio: 'Almost nothing is known about his life. The Nyaya Sutras may have been composed by more than one author over a period of time.'
    },
    tagline: 'Sound knowledge needs sound reasoning.',
    science: {
      title: 'History lens',
      text: 'The Nyaya Sutras are attributed to Gautama (Akshapada), but the author and the date are unknown. Estimates range from the 6th century BCE to the 2nd century CE; Britannica suggests about the 2nd century BCE, with later sutras added over time. The surviving text was finished before about the 2nd century CE, since Buddhist works of that age refer to it.',
      evidence: [
        'Five books with 528 sutras, by the count of Vachaspati Mishra',
        'Sutra 4.2.25 argues against the Madhyamika school of Buddhism',
        'Earliest surviving commentary: Vatsyayana, 5th to 6th century CE'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Tradition names the sage Gautama, also called Akshapada and Dirghatapas, as the founder of Nyaya. The Sutras hold that liberation, freedom from pain, comes through true knowledge of sixteen categories, the first of which is the means of valid knowledge (pramana).',
      source: 'Nyaya Sutras, opening aphorism'
    },
    timeTaken: { label: 'From sutra to commentary', text: 'The Nyaya Sutras took shape over centuries, with later sutras added. The earliest surviving commentary, by Vatsyayana, comes some centuries after the text was finished.' },
    thoughtShift: { from: 'Claims rest on authority or intuition alone', to: 'Claims are tested by valid means of knowledge and rules of debate' },
    visual: { scene: 'Two scholars debating under a banyan tree, one counting points on his fingers while a crowd listens', palette: ['#c8962e', '#5a6e8a', '#f2e3b9'], caption: 'The Science of Reasoning' },
    teachings: [
      'Four valid means of knowledge: perception, inference, comparison and testimony',
      'Sixteen categories (padarthas) for studying knowledge, reality and debate',
      'A five-step argument: claim, reason, example, application and conclusion',
      'Liberation comes from true knowledge, which ends pain'
    ],
    works: [
      'Nyaya Sutras, five books',
      'Nyaya Bhashya by Vatsyayana, the earliest surviving commentary',
      'Nyayavarttika by Uddyotakara, 6th to 7th century CE'
    ],
    connections: ['CARD-24', 'CARD-52']
  },
  {
    id: 'CARD-54', ring: 4, key: 'jaimini', status: 'full',
    name: 'Jaimini', subtitle: 'Teacher of Purva Mimamsa',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 4th to 2nd century BCE (debated)', ya: 2276, fromYa: 2426, toYa: 2126 },
    character: {
      heading: 'The philosopher', name: 'Jaimini', role: 'Traditional author of the Mimamsa Sutras',
      bio: 'Tradition calls him a pupil of Badarayana, and the two quote each other. No reliable biography survives.'
    },
    tagline: 'Dharma is what the Vedas direct us to do.',
    science: {
      title: 'History lens',
      text: 'The Mimamsa Sutras attributed to Jaimini contain about 3,000 sutras. Scholars date them from around the 4th century BCE to the 2nd century BCE. One scholarly view holds that they are the earliest of the six darshana texts to survive. The main surviving commentary, by Shabara, comes around the 4th century CE.',
      evidence: [
        'Jaimini and Badarayana quote each other in their sutras',
        'Commentary by Shabara, c. 4th century CE',
        'Later defenders: Kumarila and Prabhakara, 7th to 8th century CE'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Tradition names Jaimini as the author of the Purva Mimamsa Sutras, the inquiry into the ritual part of the Vedas. Its central question is dharma, what ought to be done, which it holds is known through the injunctions of the Vedas.',
      source: 'Mimamsa Sutras (Purva Mimamsa)'
    },
    timeTaken: { label: 'From sutra to commentary', text: 'The sutras date to the last centuries BCE. Shabara wrote the key surviving commentary around the 4th century CE, and Kumarila and Prabhakara carried the school on in the 7th to 8th centuries.' },
    thoughtShift: { from: 'Vedic texts are read loosely', to: 'Vedic sentences are interpreted by strict rules' },
    visual: { scene: 'A priest beside a small sacred fire, an open palm-leaf manuscript on his knee', palette: ['#b8602a', '#6b5a3a', '#f3dfae'], caption: 'The Inquiry into Dharma' },
    teachings: [
      'Dharma is what the Vedic injunctions direct a person to do',
      'The focus is the ritual part of the Vedas and the right action it describes',
      'Rules for interpreting Vedic sentences (hermeneutics)',
      'Knowledge is taken as valid in itself unless a defect is found (developed by Shabara)'
    ],
    works: [
      'Mimamsa Sutras, about 3,000 sutras',
      'Commentary by Shabara, c. 4th century CE',
      'Later works of Kumarila and Prabhakara, 7th to 8th century CE'
    ],
    connections: ['CARD-24', 'CARD-56']
  },
  {
    id: 'CARD-55', ring: 4, key: 'patanjali', status: 'full',
    name: 'Patanjali', subtitle: 'Compiler of the Yoga Sutras',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 2nd century BCE to 4th century CE (debated)', ya: 1926, fromYa: 2176, toYa: 1626 },
    character: {
      heading: 'The philosopher', name: 'Patanjali', role: 'Traditional compiler of the Yoga Sutras',
      bio: 'Tradition names Patanjali as the compiler of the Yoga Sutras. Scholars debate whether he is the same person as the grammarian Patanjali, who wrote the Mahabhashya in the 2nd century BCE.'
    },
    tagline: 'Yoga is the stilling of the mind.',
    science: {
      title: 'History lens',
      text: 'The Yoga Sutras are dated anywhere from the 2nd century BCE to the 4th or 5th century CE. Many scholars narrow this to the 2nd to 4th century CE, and Maas estimates about 400 CE. The grammarian Patanjali is firmly datable to the 2nd century BCE, but the link to the Yoga author is first made in a 10th-century commentary, and many scholars, including Louis Renou, see two different authors. The text may be a synthesis of Samkhya, Yoga and Buddhist Abhidharma ideas.',
      evidence: [
        'Yoga Sutras preserved in more than 120 manuscripts',
        'The Mahabhashya of the grammarian is firmly dated to the 2nd century BCE',
        'The same-author claim first appears in Bhojadeva\'s Rajamartanda, 10th century CE'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Tradition identifies Patanjali with the grammarian and regards him as an avatar of the serpent Adi Shesha. It credits the sage Vyasa with the Yogabhashya, the commentary. The Yoga Sutras define yoga as the stilling of the fluctuations of the mind, leading to samadhi and to kaivalya, isolation or liberation.',
      source: 'Yoga Sutras, chapter 1, sutra 2'
    },
    timeTaken: { label: 'From scattered practice to a written system', text: 'Yoga ideas appear in older texts such as the epics and Upanishads. The Yoga Sutras gather them into one system in the early centuries CE, and Yoga is named a separate school only toward the end of the first millennium CE.' },
    thoughtShift: { from: 'The restless mind is simply who we are', to: 'The mind can be stilled, and the seer revealed' },
    visual: { scene: 'A sage seated in meditation by a still lake at dawn, a coiled serpent resting beside him', palette: ['#7a6ab8', '#4a8a7a', '#f1e2c0'], caption: 'The Stilling of the Mind' },
    teachings: [
      'Yoga is the stilling of the fluctuations of the mind (chitta vritti nirodha)',
      'Eight limbs (ashtanga) of practice, from ethical rules and posture to samadhi',
      'Kriya yoga: discipline, recitation and devotion',
      'Four chapters: Samadhi, Sadhana, Vibhuti and Kaivalya'
    ],
    works: [
      'Yoga Sutras, 195 or 196 sutras depending on the tradition, in four chapters',
      'Yogabhashya, traditionally credited to Vyasa; some scholars date it to the 4th or 5th century CE',
      'Mahabhashya on Panini\'s grammar, by the grammarian Patanjali, whose link to the same author is debated'
    ],
    connections: ['CARD-24', 'CARD-48', 'CARD-50']
  },
  {
    id: 'CARD-56', ring: 4, key: 'badarayana', status: 'full',
    name: 'Badarayana', subtitle: 'Teacher of Vedanta',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 2nd century BCE to 2nd century CE (debated)', ya: 2026, fromYa: 2226, toYa: 1826 },
    character: {
      heading: 'The philosopher', name: 'Badarayana', role: 'Traditional author of the Brahma Sutras',
      bio: 'In some texts he is also called Vyasa, "the one who arranges". Tradition calls him the teacher of Jaimini. Nothing certain is known about his life.'
    },
    tagline: 'The inquiry into Brahman begins here.',
    science: {
      title: 'History lens',
      text: 'The Brahma Sutras, attributed to Badarayana, have been dated in several ways. Their oldest layer may lie between 500 and 200 BCE, with 200 BCE the most likely date. Isaeva notes that most scholars favour a date between the 2nd century BCE and the 2nd century CE, and Deussen places them between 200 BCE and 400 CE. One scholar holds that the present text took shape as late as the 5th century CE.',
      evidence: [
        'Badarayana and Jaimini name each other in their sutras',
        'Four books, each of four chapters',
        'The sutras are very brief, so they are read through later commentaries'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Tradition holds that Badarayana, sometimes called Vyasa, set the teaching of the Upanishads into the Brahma Sutras. The first sutra opens the inquiry into Brahman. Later teachers of Vedanta, including Adi Shankara, wrote commentaries on it.',
      source: 'Brahma Sutras, chapter 1, sutra 1'
    },
    timeTaken: { label: 'From sutra to schools', text: 'The sutras reached something like their present form between the 2nd century BCE and a few centuries CE. Vedanta then grew through commentaries by later teachers.' },
    thoughtShift: { from: 'Ritual action is the heart of the Vedas', to: 'The Upanishads and the inquiry into Brahman are the heart' },
    visual: { scene: 'A sage at the edge of a forest at sunrise, pointing to the sky as students gather around him', palette: ['#d9a441', '#6a8a9a', '#f6e8c4'], caption: 'The Inquiry into Brahman' },
    teachings: [
      'The central theme is Brahman, the Absolute Reality',
      'The first book reconciles (samanvaya) the statements of the Upanishads',
      'Stress falls on the Upanishads, the philosophical part of the Vedas',
      'One scholarly reading holds that liberation comes from knowing that the self is identical with Brahman'
    ],
    works: [
      'Brahma Sutras, also called the Vedanta Sutras or Uttara Mimamsa Sutras',
      'Brahma Sutra Bhashya by Adi Shankara, a later commentary'
    ],
        connections: ['CARD-24', 'CARD-54']
  },
  {
    id: 'CARD-57', ring: 4, key: 'chanakya', status: 'full',
    name: 'Chanakya', subtitle: 'Kautilya, minister and author of the Arthashastra',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'Tradition c. 350 to 275 BCE; text c. 2nd century BCE to 3rd century CE', ya: 2338, fromYa: 2376, toYa: 1726 },
    character: {
      heading: 'The philosopher', name: 'Chanakya (Kautilya, Vishnugupta)', role: 'Minister of Chandragupta Maurya in tradition',
      bio: 'In later legends he is a Brahmin scholar of Taxila who helped Chandragupta Maurya take the throne and then served as his minister. The old sources use the names Chanakya, Kautilya and Vishnugupta, and scholars debate whether they are one person.'
    },
    tagline: 'Statecraft written as a manual.',
    science: {
      title: 'History lens',
      text: 'The author and date of the Arthashastra are unknown. The surviving text was composed, expanded and revised between about the 2nd century BCE and the 3rd century CE, probably by several hands; Olivelle and McClish suggest a compilation in the 1st century CE and a major expansion in the 2nd or 3rd. Whether the minister Chanakya wrote it is debated: Kangle accepted it, while Olivelle and Trautmann see the identification as a later addition. The stories about the minister come from later legends.',
      evidence: [
        'A manuscript was found in 1905 by R. Shamasastry; he published it in 1909 and translated it in 1915',
        'The closing verse credits the person who rescued the land from the Nandas without naming him',
        'Fragments of a north Indian version were found in Patan, Gujarat, in the 1950s'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Tradition remembers Chanakya as the Brahmin of Taxila who helped Chandragupta overthrow the last Nanda king, around 321 BCE, and then served as his prime minister. The Arthashastra is called the manual with which he trained the new king.',
      source: 'Buddhist (Mahavamsa), Jain (Parishishtaparvan) and Kashmiri (Kathasaritsagara) accounts, and the play Mudrarakshasa'
    },
    timeTaken: { label: 'From the minister to the text', text: 'The minister is placed in the late 4th century BCE, but the surviving text took shape over several centuries. It faded from use by the 12th century and was found again in 1905.' },
    thoughtShift: { from: 'Rule depends on birth and good fortune', to: 'Rule is a craft that can be taught' },
    visual: { scene: 'An old scholar with a palm-leaf scroll beside a young king in a stone palace courtyard', palette: ['#b8602a', '#5a6a7a', '#f1dfae'], caption: 'The Manual of Statecraft' },
    teachings: [
      'Politics, economics, military strategy and the work of the state in one treatise',
      'The state as a whole body served best by a strong ruler',
      'Fifteen books covering the ruler, officials, law, the treasury and war',
      'Names Samkhya, Yoga and Lokayata as the three systems of reasoned inquiry'
    ],
    works: [
      'Arthashastra, composed over several centuries',
      'English translation by R. Shamasastry, 1915'
    ],
    connections: ['CARD-24', 'CARD-51', 'CARD-58']
  },
  {
    id: 'CARD-58', ring: 4, key: 'ashoka', status: 'full',
    name: 'Ashoka', subtitle: 'Emperor of the Mauryas, voice of Dhamma',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 268 to 232 BCE (reign)', ya: 2276, fromYa: 2294, toYa: 2258 },
    character: {
      heading: 'The philosopher', name: 'Ashoka', role: 'Third king of the Mauryan Empire',
      bio: 'Grandson of Chandragupta Maurya. His own inscriptions on rocks and pillars record his remorse over the Kalinga war and his idea of dhamma.'
    },
    tagline: 'Conquest by dhamma, not by the sword.',
    science: {
      title: 'History lens',
      text: 'In Rock Edict 13 Ashoka himself says he conquered Kalinga, ancient Odisha, in the eighth year after his anointing, about 261 BCE. He records 150,000 deported, 100,000 killed and many more dead from other causes. Odia legends hold that these figures were greatly exaggerated. At Dhauli and Jaugada, the two edict sites inside Kalinga, Edicts 11 to 13 are left out and two Separate Kalinga Edicts stand in their place. That he turned to Buddhism after the war is an interpretation of the edicts and of Buddhist tradition.',
      evidence: [
        'Major Rock Edict 13: his own account of the Kalinga war and his remorse',
        'Separate Kalinga Edicts at Dhauli and Jaugada, Odisha',
        'Lumbini pillar inscription, set up in his 20th year, c. 249 BCE'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Buddhist tradition remembers Ashoka as the king who gave up war after Kalinga and became a patron of Buddhism, encouraging its spread. His edicts speak of dhamma as pious social conduct and ask for tolerance among the different sects.',
      source: 'Buddhist tradition; Rock Edict 12; Lumbini pillar inscription'
    },
    timeTaken: { label: 'From war to edicts', text: 'The Kalinga war ended about 261 BCE. The Major Rock Edicts that speak of it were carved a few years later, about 256 to 255 BCE.' },
    thoughtShift: { from: 'Greatness means conquest by force', to: 'Greatness means conquest by dhamma' },
    visual: { scene: 'A king in simple robes standing before a tall stone pillar covered with writing, a quiet river valley behind him', palette: ['#c8962e', '#5a7a6a', '#f4e4b8'], caption: 'The Emperor of Dhamma' },
    teachings: [
      'Dhamma: pious social conduct',
      'Dhamma-vijaya: victory by dhamma rather than by war',
      'Respect and tolerance among all sects (Rock Edict 12)',
      'Remorse over the dead of the Kalinga war (Rock Edict 13)'
    ],
    works: [
      'Edicts of Ashoka: 33 inscriptions on rocks, pillars and cave walls',
      'Fourteen Major Rock Edicts',
      'Separate Kalinga Edicts at Dhauli and Jaugada'
    ],
    connections: ['CARD-24', 'CARD-48', 'CARD-57']
  },
  {
    id: 'CARD-59', ring: 4, key: 'thiruvalluvar', status: 'full',
    name: 'Thiruvalluvar', subtitle: 'Valluvar, author of the Tirukkural',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 1st century BCE to 6th century CE (debated)', ya: 1526, fromYa: 2057, toYa: 1426 },
    character: {
      heading: 'The philosopher', name: 'Thiruvalluvar', role: 'Traditional author of the Tirukkural',
      bio: 'Very little is known about him. Later accounts place him in Mylapore, now part of Chennai.'
    },
    tagline: 'Virtue, wealth and love in 1,330 couplets.',
    science: {
      title: 'History lens',
      text: 'The Tirukkural has been dated anywhere from 300 BCE to the 7th century CE. Stuart Blackburn calls about 500 CE the current scholarly consensus, and Kamil Zvelebil places it between 450 and 600 CE. Other scholars favour the 1st century BCE or the early 1st century CE. Zvelebil finds the early dates unsupported by the text itself.',
      evidence: [
        '1,330 couplets in 133 chapters of 10 couplets each, in the kural venba metre',
        'The books on aram and porul resemble Sanskrit works on dharma and artha',
        'Language studies point to a date after the Sangam period'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Traditional accounts call the Tirukkural the last work of the third Sangam. In 1921 the Tamil Nadu government declared 31 BCE the year of Valluvar, and from 1935 the Valluvar Year was added to the calendar.',
      source: 'Traditional Sangam accounts; Tamil Nadu government declaration, 1921'
    },
    timeTaken: { label: 'From couplets to the calendar', text: 'The date is still argued. A government declaration in 1921 fixed 31 BCE as the Valluvar year, and the Valluvar Year entered the calendar in 1935.' },
    thoughtShift: { from: 'Moral teaching is for monks and sages', to: 'Moral teaching covers rulers, households and lovers' },
    visual: { scene: 'A poet at a palm-leaf desk by the sea, a lamp beside him and the sails of boats beyond', palette: ['#d9a441', '#4a7a8a', '#f5e6bd'], caption: 'The Couplets of Thiruvalluvar' },
    teachings: [
      'Aram (virtue): 38 chapters on moral and cosmic order',
      'Porul (wealth): 70 chapters on politics, economy and public life',
      'Inbam (love): 25 chapters on love between man and woman',
      'The opening chapters praise God, rain, renunciation and a life of virtue'
    ],
    works: [
      'Tirukkural (Kural), 1,330 couplets in 133 chapters',
      'Traditionally grouped with the Eighteen Lesser Texts of the late Sangam works'
    ],
    connections: ['CARD-24', 'CARD-57']
  },
  {
    id: 'CARD-60', ring: 4, key: 'nagarjuna', status: 'full',
    name: 'Nagarjuna', subtitle: 'Teacher of the Middle Way',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 150 to 250 CE (dates disputed)', ya: 1826, fromYa: 1876, toYa: 1776 },
    character: {
      heading: 'The philosopher', name: 'Nagarjuna', role: 'Founder of the Madhyamaka school',
      bio: 'A Mahayana Buddhist monk who probably lived mainly in southern India. Very little is reliably known about his life. The two long biographies, in Chinese and Tibetan, were written many centuries later.'
    },
    tagline: 'Nothing exists on its own.',
    science: {
      title: 'History lens',
      text: 'Modern historians do not agree on a specific date, between the 1st and 3rd century CE, or on a place. He is placed around 150 to 250 CE mainly because of letters addressed to a Satavahana king. Many later texts carry his name, and scholars are divided on how many writers called Nagarjuna there were.',
      evidence: [
        'Letters to a Satavahana king give the main clue to his date',
        'Earliest surviving life accounts are in Chinese, written long after him',
        'Many later works are attributed to Nagarjuna'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Tradition says he found the Prajnaparamita sutras, the perfection of wisdom, and brought them back to the world, and was called Nagarjuna after this. Tibetan accounts say he travelled from Andhra to study at Nalanda.',
      source: 'Chinese and Tibetan biographies of Nagarjuna'
    },
    timeTaken: { label: 'From the Buddha to the Middle Way school', text: 'Several centuries after the Buddha, Nagarjuna built a school on the idea of emptiness. It shaped Indian philosophical debate for about a thousand years.' },
    thoughtShift: { from: 'Things have a fixed inherent essence', to: 'Things exist only in dependence; they are empty of inherent essence' },
    visual: { scene: 'A monk reading by lamplight in a hill monastery, mist in the valley below', palette: ['#8a6a3a', '#5a7a8a', '#efe0b6'], caption: 'The Middle Way' },
    teachings: [
      'Emptiness (shunyata): things lack inherent essence (svabhava), which is not the same as non-existence',
      'Dependent origination is identified with emptiness',
      'Two levels of truth: conventional and ultimate',
      'Emptiness is itself empty'
    ],
    works: [
      'Mulamadhyamakakarika (Root Verses on the Middle Way)',
      'Vigrahavyavartani (Dispeller of Disputes)',
      'Shunyatasaptati (Seventy Stanzas on Emptiness)',
      'Yuktishashtika (Sixty Stanzas on Reasoning)'
    ],
    {
    id: 'CARD-61', ring: 4, key: 'asanga-vasubandhu', status: 'full',
    name: 'Asanga and Vasubandhu', subtitle: 'Masters of Yogachara and Abhidharma',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 4th to 5th century CE (debated)', ya: 1600, fromYa: 1726, toYa: 1526 },
    character: {
      heading: 'The philosopher', name: 'Asanga and Vasubandhu', role: 'Brothers and major Buddhist philosophers of Gandhara',
      bio: 'Tradition remembers them as brothers from Purushapura (Peshawar). Asanga shaped Yogachara thought, and Vasubandhu authored key Abhidharma and Yogachara treatises.'
    },
    tagline: 'Experience is shaped through perception and mind.',
    science: {
      title: 'History lens',
      text: 'Scholars debate whether there was one Vasubandhu or two, and place the brothers roughly in the 4th to 5th century CE. Paramartha\'s 6th-century Chinese biography links them with the Gupta era, while some scholars place them slightly earlier or later depending on text chronology and commentaries.',
      evidence: [
        'Chinese biography by Paramartha (6th century CE) and later Sanskrit and Tibetan accounts',
        'Abhidharmakosha and its auto-commentary (Bhashya), preserved in Sanskrit, Tibetan and Chinese',
        'Yogacharabhumi and Vimshatika / Trimshika texts central to Yogachara philosophy'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Buddhist tradition holds that Asanga received teachings from Maitreya in Tushita heaven and later guided his brother Vasubandhu from Sarvastivada/Vaibhashika scholasticism toward Mahayana Yogachara.',
      source: 'Paramartha\'s biography; Yogachara and Abhidharma tradition'
    },
    timeTaken: { label: 'From Abhidharma analysis to Yogachara', text: 'Built on centuries of Abhidharma classification and Madhyamaka debate, shaping East Asian and Tibetan Buddhist philosophy.' },
    thoughtShift: { from: 'External objects stand apart as fixed things', to: 'Mental construction and consciousness-only (vijnaptimatra) come to the fore' },
    visual: { scene: 'Two scholars writing on palm leaves in a courtyard monastery with mountains beyond', palette: ['#c8962e', '#5a7a6a', '#f2e3b9'], caption: 'Masters of Mind and Abhidharma' },
    teachings: [
      'Eight consciousnesses (ashtavijnana), including storehouse consciousness (alayavijnana)',
      'Three natures (trisvabhava): imagined, dependent and perfected',
      'Detailed analysis of mental factors (caittas) and karmic seeds (bija)',
      'Path of insight and awakening in the Yogachara tradition'
    ],
    works: [
      'Yogacharabhumi-shastra and Mahayanasamgraha (associated with Asanga)',
      'Abhidharmakosha and Abhidharmakosha-bhashya (Vasubandhu)',
      'Vimshatika (Twenty Verses) and Trimshika (Thirty Verses) (Vasubandhu)'
    ],
    connections: ['CARD-48', 'CARD-60', 'CARD-63']
  },
  {
    id: 'CARD-62', ring: 4, key: 'bhartrihari', status: 'full',
    name: 'Bhartrihari', subtitle: 'Philosopher of language and the Vakyapadiya',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 5th to 6th century CE (debated)', ya: 1550, fromYa: 1626, toYa: 1476 },
    character: {
      heading: 'The philosopher', name: 'Bhartrihari', role: 'Grammarian and darshnik of the word principle',
      bio: 'A master of Sanskrit grammar and philosophy of language. Historical records distinguish him from later legends that blended him with a king or poet of the same name.'
    },
    tagline: 'Meaning lives whole in the sentence and word.',
    science: {
      title: 'History lens',
      text: 'Scholars generally place the author of the Vakyapadiya around the 5th to early 6th century CE, as Buddhist logicians such as Dignaga and Dharmakirti engage with his ideas on language and meaning. Later folklore merged several figures named Bhartrihari into one story.',
      evidence: [
        'Vakyapadiya (Trika), divided into Brahma-kanda, Vakya-kanda and Pada-kanda',
        'Engagement by Buddhist thinkers from the 6th century CE onward',
        'Commentary traditions including Vritti and Punyaraja\'s gloss'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In the Indian grammatical and philosophical tradition, speech is not mere sound; it reflects Shabda-Brahman, the cosmic word-principle through which awareness and world-order take form.',
      source: 'Vakyapadiya, opening verses on Shabda-Brahman'
    },
    timeTaken: { label: 'From technical grammar to philosophy of language', text: 'Grounded in Panini\'s grammar, Bhartrihari turned grammatical analysis into a full metaphysics of speech and cognition.' },
    thoughtShift: { from: 'Sentences are just strings of separate words', to: 'The sentence and sphota carry unified meaning prior to parts' },
    visual: { scene: 'A scholar seated under a flowering tree at dusk, a brass lamp and palm-leaf bundle nearby', palette: ['#b8602a', '#6b8f4e', '#f4e4b8'], caption: 'Philosophy of Word and Meaning' },
    teachings: [
      'Sphota and vakya: meaning is grasped as a whole flash (pratibha) in the sentence',
      'Shabda-Brahman: reality and language are deeply linked',
      'Critique of conventional word-by-word models of meaning',
      'Role of grammar as a discipline of clarity and discernment'
    ],
    works: [
      'Vakyapadiya (On Words and Sentences)',
      'Commentary on Patanjali\'s Mahabhashya (fragmentary/associated tradition)'
    ],
    connections: ['CARD-54', 'CARD-56', 'CARD-63']
  },
  {
    id: 'CARD-63', ring: 4, key: 'dignaga', status: 'full',
    name: 'Dignaga', subtitle: 'Architect of Buddhist logic and epistemology',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 480 to 540 CE (debated)', ya: 1500, fromYa: 1546, toYa: 1426 },
    character: {
      heading: 'The philosopher', name: 'Dignaga', role: 'Founder of the Buddhist pramana (epistemology) tradition',
      bio: 'Born near Kanchipuram in South India and trained in Buddhist philosophy, he reshaped Indian logic and theory of knowledge through rigorous debate.'
    },
    tagline: 'Perception and inference are the two gates of valid knowledge.',
    science: {
      title: 'History lens',
      text: 'Historians generally place Dignaga around the late 5th to mid-6th century CE, after Vasubandhu and before Dharmakirti. Many of his Sanskrit originals survive through Tibetan and Chinese translations and later Sanskrit fragments.',
      evidence: [
        'Pramanasamuccaya (Compendium of Valid Cognition) and Nyayapravesha tradition',
        'Preservation in Tibetan and Chinese translations and cited Sanskrit fragments',
        'Direct influence on Dharmakirti and later Nyaya-Buddhist debates'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Buddhist tradition sees sharp logical inquiry not as dry dispute, but as a way to clear away conceptual error and delusion on the path to awakening.',
      source: 'Pramanasamuccaya; Tibetan and Chinese Buddhist histories'
    },
    timeTaken: { label: 'From earlier debate rules to formal pramana theory', text: 'Dignaga narrowed valid cognition (pramana) to perception and inference, setting the terms for centuries of Indian logic.' },
    thoughtShift: { from: 'Long lists of valid cognitions and debate tricks', to: 'Two pramanas—direct perception (pratyaksha) and inference (anumana)' },
    visual: { scene: 'A quiet courtyard in a southern monastery with stone pillars and manuscripts in hand', palette: ['#c8962e', '#4a7a82', '#f3e2b5'], caption: 'Logic and Valid Cognition' },
    teachings: [
      'Only two pramanas (means of valid knowledge): perception and inference',
      'Perception is free from conceptual construction (kalpanapodham)',
      'Apoha theory: words refer by exclusion of what a thing is not, rather than a positive universal',
      'Rules of valid inference, sign (hetu) and fallacies'
    ],
    works: [
      'Pramanasamuccaya',
      'Hetucakradamaru (Wheel of Reasons)',
      'Alambanapariksha (Examination of the Object of Cognition)'
    ],
    connections: ['CARD-53', 'CARD-60', 'CARD-61']
  },
  {
    id: 'CARD-64', ring: 4, key: 'gaudapada', status: 'full',
    name: 'Gaudapada', subtitle: 'Author of the Mandukya Karika',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 6th to 7th century CE (debated)', ya: 1426, fromYa: 1526, toYa: 1326 },
    character: {
      heading: 'The philosopher', name: 'Gaudapada', role: 'Early Advaita darshnik and teacher in Govinda\'s lineage',
      bio: 'Known chiefly through the Mandukya Karika, a foundational text of non-dual Vedanta that bridges Upanishadic states of consciousness and non-origination.'
    },
    tagline: 'What is never born does not change or perish.',
    science: {
      title: 'History lens',
      text: 'Scholars place Gaudapada roughly between the 6th and 7th century CE, as his karikas show familiarity with Mahayana Madhyamaka and Yogachara arguments while interpreting the Mandukya Upanishad. Later Advaita tradition names him the teacher of Govinda Bhagavatpada, Adi Shankara\'s guru.',
      evidence: [
        'Mandukya Karika (also called Gaudapada Karika), four chapters including Alatasanti',
        'Philosophical parallels with Madhyamaka and Yogachara terminology and arguments',
        'Commentary tradition linked with Adi Shankara'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Advaita Vedanta honours Gaudapada as an early master of non-duality (advaita) and ajatavada (non-origination), seeing waking, dream and deep sleep as appearances over non-dual awareness (turiya).',
      source: 'Mandukya Karika; Advaita guru-parampara'
    },
    timeTaken: { label: 'From Upanishadic verse to non-dual karikas', text: 'Gaudapada systematized non-dual readings of the Mandukya Upanishad and prepared the ground for classical Advaita Vedanta.' },
    thoughtShift: { from: 'Explaining how the world came to be created', to: 'Ajatavada: questioning whether origination truly happens at the highest level' },
    visual: { scene: 'A calm hilltop hermitage at sunrise looking over mist and trees', palette: ['#d9a441', '#5a7a3a', '#f6e6c0'], caption: 'Non-Duality and the Karika' },
    teachings: [
      'Analysis of waking (vishva/jagrat), dream (taijasa/svapna), deep sleep (prajna/sushupti) and turiya',
      'Ajatavada: doctrine of non-origination',
      'Dream and waking analogies for examining perceived reality',
      'Asparsha-yoga: non-contact yoga leading to peace'
    ],
    works: [
      'Mandukya Karika (Gaudapada Karika), four prakaranas'
    ],
    connections: ['CARD-24', 'CARD-56', 'CARD-60']
  }
