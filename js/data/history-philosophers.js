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
    connections: ['CARD-24', 'CARD-48', 'CARD-53']
  },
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
  },
  {
    id: 'CARD-65', ring: 4, key: 'dharmakirti', status: 'full',
    name: 'Dharmakirti', subtitle: 'Master of Buddhist logic and Pramanavarttika',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 7th century CE (debated)', ya: 1376, fromYa: 1476, toYa: 1276 },
    character: {
      heading: 'The philosopher', name: 'Dharmakirti', role: 'Buddhist logician and darshnik of valid cognition',
      bio: 'A major figure in Buddhist epistemology and logic who expanded and defended Dignaga\'s framework against Mimamsa, Nyaya and other schools.'
    },
    tagline: 'Valid cognition turns on causal efficacy and non-contradiction.',
    science: {
      title: 'History lens',
      text: 'Scholars generally place Dharmakirti around the 7th century CE, though exact estimates range from the mid-6th to mid-7th century CE based on references to Dignaga, Bhartrihari, Kumarila and early royal/traveller accounts. His Sanskrit works survive in full or in part and heavily influenced Tibetan Buddhist scholasticism.',
      evidence: [
        'Pramanasamuccaya of Dignaga and Vakyapadiya of Bhartrihari discussed in his works',
        'Pramanavarttika (Commentary on Valid Cognition) and seven major treatises (saptaprakarana)',
        'Extensive Tibetan translation and commentary tradition'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Buddhist tradition, rigorous inquiry into valid cognition (pramana) serves liberation by testing false views and clarifying how awareness engages reality.',
      source: 'Pramanavarttika; Buddhist pramana tradition'
    },
    timeTaken: { label: 'From Dignaga\'s framework to systematic defense', text: 'Dharmakirti developed Dignaga\'s two-pramana model in detail, shaping Buddhist and Brahmanical logic for centuries.' },
    thoughtShift: { from: 'General debate rules and broad lists of cognition', to: 'Sharp criteria of valid cognition and causal efficacy (arthakriya)' },
    visual: { scene: 'A scholar writing at a wooden table by a window overlooking quiet trees and hills', palette: ['#c8962e', '#5a7a6a', '#f2e3b9'], caption: 'Logic and Pramanavarttika' },
    teachings: [
      'Two pramanas: perception (pratyaksha) and inference (anumana)',
      'Arthakriya (capacity for purposeful action/causal efficacy) in testing reality',
      'Detailed analysis of inference, signs (hetu) and logical fallacies',
      'Engagement with rival schools including Mimamsa and Nyaya'
    ],
    works: [
      'Pramanavarttika',
      'Pramanavinishchaya',
      'Nyayabindu'
    ],
    connections: ['CARD-53', 'CARD-62', 'CARD-63']
  },
  {
    id: 'CARD-66', ring: 4, key: 'adi-shankaracharya', status: 'full',
    name: 'Adi Shankaracharya', subtitle: 'Teacher of Advaita Vedanta',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'Scholars c. 8th century CE; some matha traditions older', ya: 1276, fromYa: 2535, toYa: 1200 },
    character: {
      heading: 'The philosopher', name: 'Adi Shankaracharya', role: 'Exponent of Advaita Vedanta and monastic organizer',
      bio: 'A traveling teacher and commentator on the Upanishads, Bhagavad Gita and Brahma Sutras, remembered across India for non-dual Vedanta and matha lineages.'
    },
    tagline: 'Brahman alone is real; the world is non-different in essence.',
    science: {
      title: 'History lens',
      text: 'Most modern historians place Adi Shankaracharya around the 8th century CE (commonly c. 788–820 CE or 8th century CE) based on textual chronology, contemporaries and philosophical debates. Several monastic (matha) traditions maintain much earlier dates, so historians and tradition keep distinct chronologies.',
      evidence: [
        'Commentaries (Bhashyas) on the Prasthanatrayi: principal Upanishads, Bhagavad Gita and Brahma Sutras',
        'Philosophical engagement with Mimamsa, Samkhya, Nyaya-Vaisheshika and Buddhist schools',
        'Monastic lineages preserved in matha traditions across India'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Advaita Vedanta tradition, ignorance (avidya) veils non-dual awareness, and discerning the eternal witness-self (Atman) from the changing world reveals non-duality with Brahman.',
      source: 'Brahma Sutra Bhashya; Vivekacudamani (attributed in tradition); matha parampara'
    },
    timeTaken: { label: 'From Upanishadic and Karika roots to Advaita system', text: 'Drawing on the Upanishads, Badarayana and Gaudapada, his commentaries gave Advaita Vedanta a major systematic form.' },
    thoughtShift: { from: 'Dual separation of self and supreme reality', to: 'Advaita: non-duality of Atman and Brahman' },
    visual: { scene: 'A wandering monastic teacher with a staff and manuscripts beside a quiet river bank', palette: ['#d9a441', '#5a7a3a', '#f6e6c0'], caption: 'Advaita Vedanta' },
    teachings: [
      'Non-duality (Advaita) of Atman and Brahman',
      'Role of avidya (ignorance) and viveka (discernment) on the path of knowledge (jnana)',
      'Commentary tradition uniting Upanishads, Gita and Brahma Sutras',
      'Monastic discipline and inquiry across regional mathas'
    ],
    works: [
      'Brahma Sutra Bhashya',
      'Bhashyas on principal Upanishads and the Bhagavad Gita',
      'Upadeshasahasri'
    ],
    connections: ['CARD-24', 'CARD-56', 'CARD-60']
  },
  {
    id: 'CARD-65', ring: 4, key: 'dharmakirti', status: 'full',
    name: 'Dharmakirti', subtitle: 'Master of Buddhist logic and Pramanavarttika',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 7th century CE (debated)', ya: 1376, fromYa: 1476, toYa: 1276 },
    character: {
      heading: 'The philosopher', name: 'Dharmakirti', role: 'Buddhist logician and darshnik of valid cognition',
      bio: 'A major figure in Buddhist epistemology and logic who expanded and defended Dignaga\'s framework against Mimamsa, Nyaya and other schools.'
    },
    tagline: 'Valid cognition turns on causal efficacy and non-contradiction.',
    science: {
      title: 'History lens',
      text: 'Scholars generally place Dharmakirti around the 7th century CE, though exact estimates range from the mid-6th to mid-7th century CE based on references to Dignaga, Bhartrihari, Kumarila and early royal/traveller accounts. His Sanskrit works survive in full or in part and heavily influenced Tibetan Buddhist scholasticism.',
      evidence: [
        'Pramanasamuccaya of Dignaga and Vakyapadiya of Bhartrihari discussed in his works',
        'Pramanavarttika (Commentary on Valid Cognition) and seven major treatises (saptaprakarana)',
        'Extensive Tibetan translation and commentary tradition'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Buddhist tradition, rigorous inquiry into valid cognition (pramana) serves liberation by testing false views and clarifying how awareness engages reality.',
      source: 'Pramanavarttika; Buddhist pramana tradition'
    },
    timeTaken: { label: 'From Dignaga\'s framework to systematic defense', text: 'Dharmakirti developed Dignaga\'s two-pramana model in detail, shaping Buddhist and Brahmanical logic for centuries.' },
    thoughtShift: { from: 'General debate rules and broad lists of cognition', to: 'Sharp criteria of valid cognition and causal efficacy (arthakriya)' },
    visual: { scene: 'A scholar writing at a wooden table by a window overlooking quiet trees and hills', palette: ['#c8962e', '#5a7a6a', '#f2e3b9'], caption: 'Logic and Pramanavarttika' },
    teachings: [
      'Two pramanas: perception (pratyaksha) and inference (anumana)',
      'Arthakriya (capacity for purposeful action/causal efficacy) in testing reality',
      'Detailed analysis of inference, signs (hetu) and logical fallacies',
      'Engagement with rival schools including Mimamsa and Nyaya'
    ],
    works: [
      'Pramanavarttika',
      'Pramanavinishchaya',
      'Nyayabindu'
    ],
    connections: ['CARD-53', 'CARD-62', 'CARD-63']
  },
  {
    id: 'CARD-66', ring: 4, key: 'adi-shankaracharya', status: 'full',
    name: 'Adi Shankaracharya', subtitle: 'Teacher of Advaita Vedanta',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'Scholars c. 8th century CE; some matha traditions older', ya: 1276, fromYa: 2535, toYa: 1200 },
    character: {
      heading: 'The philosopher', name: 'Adi Shankaracharya', role: 'Exponent of Advaita Vedanta and monastic organizer',
      bio: 'A traveling teacher and commentator on the Upanishads, Bhagavad Gita and Brahma Sutras, remembered across India for non-dual Vedanta and matha lineages.'
    },
    tagline: 'Brahman alone is real; the world is non-different in essence.',
    science: {
      title: 'History lens',
      text: 'Most modern historians place Adi Shankaracharya around the 8th century CE (commonly c. 788–820 CE or 8th century CE) based on textual chronology, contemporaries and philosophical debates. Several monastic (matha) traditions maintain much earlier dates, so historians and tradition keep distinct chronologies.',
      evidence: [
        'Commentaries (Bhashyas) on the Prasthanatrayi: principal Upanishads, Bhagavad Gita and Brahma Sutras',
        'Philosophical engagement with Mimamsa, Samkhya, Nyaya-Vaisheshika and Buddhist schools',
        'Monastic lineages preserved in matha traditions across India'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Advaita Vedanta tradition, ignorance (avidya) veils non-dual awareness, and discerning the eternal witness-self (Atman) from the changing world reveals non-duality with Brahman.',
      source: 'Brahma Sutra Bhashya; Vivekacudamani (attributed in tradition); matha parampara'
    },
    timeTaken: { label: 'From Upanishadic and Karika roots to Advaita system', text: 'Drawing on the Upanishads, Badarayana and Gaudapada, his commentaries gave Advaita Vedanta a major systematic form.' },
    thoughtShift: { from: 'Dual separation of self and supreme reality', to: 'Advaita: non-duality of Atman and Brahman' },
    visual: { scene: 'A wandering monastic teacher with a staff and manuscripts beside a quiet river bank', palette: ['#d9a441', '#5a7a3a', '#f6e6c0'], caption: 'Advaita Vedanta' },
    teachings: [
      'Non-duality (Advaita) of Atman and Brahman',
      'Role of avidya (ignorance) and viveka (discernment) on the path of knowledge (jnana)',
      'Commentary tradition uniting Upanishads, Gita and Brahma Sutras',
      'Monastic discipline and inquiry across regional mathas'
    ],
    works: [
      'Brahma Sutra Bhashya',
      'Bhashyas on principal Upanishads and the Bhagavad Gita',
      'Upadeshasahasri'
    ],
    connections: ['CARD-24', 'CARD-54', 'CARD-56', 'CARD-64']
  },
  {
    id: 'CARD-67', ring: 4, key: 'thales', status: 'full',
    name: 'Thales', subtitle: 'Milesian philosopher of natural principles',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 624 to 546 BCE (dates estimated)', ya: 2611, fromYa: 2650, toYa: 2572 },
    character: {
      heading: 'The philosopher', name: 'Thales of Miletus', role: 'Early Greek natural philosopher and sage',
      bio: 'Lived in Miletus in Ionia (western Anatolia). Remembered in antiquity among the Seven Sages of Greece and as an early inquirer into natural causes rather than myth alone.'
    },
    tagline: 'Water as a foundational principle and natural explanations.',
    science: {
      title: 'History lens',
      text: 'No writings by Thales survive; he is known through later Greek sources, especially Aristotle and Diogenes Laertius. Ancient tradition places him around the late 7th to mid-6th century BCE and links him with geometry, astronomy (including a solar eclipse report in antiquity) and water as an arche (principle).',
      evidence: [
        'Aristotle\'s Metaphysics reports Thales\'s view that water is a foundational principle',
        'Ancient Greek doxography and tradition of the Seven Sages',
        'No surviving primary text from his own hand'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In ancient Greek tradition and later comparative readings, his search for an underlying unity in nature and his remark that "all things are full of gods" echo a sense of living order in the cosmos.',
      source: 'Aristotle, Metaphysics 983b; Diogenes Laertius, Lives of Eminent Philosophers'
    },
    timeTaken: { label: 'From myth-led stories to natural inquiry', text: 'Marked an early shift in Greek thought toward seeking natural principles and geometric/astronomical reasoning.' },
    thoughtShift: { from: 'Natural events explained only through mythic tales', to: 'Inquiry into underlying natural principles such as water' },
    visual: { scene: 'A Greek sage standing by a calm coastal harbour at dawn with a wooden staff', palette: ['#4a7a82', '#c8962e', '#eef3f0'], caption: 'Water and Natural Inquiry' },
    teachings: [
      'Water (hydor) as a foundational principle (arche) in the Milesian account',
      'Explaining earthquakes and cosmic support without relying solely on myth',
      'Early geometry and observational astronomy in ancient accounts'
    ],
    works: [
      'No surviving original writings',
      'Reported in Aristotle\'s Metaphysics and Physics',
      'Accounts in Diogenes Laertius and Simplicius'
    ],
    connections: ['CARD-52', 'CARD-68']
  },
  {
    id: 'CARD-68', ring: 4, key: 'pythagoras', status: 'full',
    name: 'Pythagoras', subtitle: 'Number, harmony and the Pythagorean way',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 570 to 495 BCE (dates estimated)', ya: 2558, fromYa: 2596, toYa: 2521 },
    character: {
      heading: 'The philosopher', name: 'Pythagoras of Samos', role: 'Greek philosopher, mathematician and founder of a community',
      bio: 'Born on Samos and later active in southern Italy (Croton), where he founded a philosophical and ethical community blending mathematics, music and disciplined living.'
    },
    tagline: 'Number and proportion shape harmony in nature and music.',
    science: {
      title: 'History lens',
      text: 'Pythagoras left no surviving writings, and later legends heavily embellished his life. Historians separate his early role in mathematical/musical ratios and ethical community life from later accretions, noting that mathematical theorems linked to his name have much wider ancient Near Eastern and Greek history.',
      evidence: [
        'Early testimonies in Xenophanes, Heraclitus and Aristotle',
        'Ancient Greek accounts linking musical intervals with numerical ratios',
        'Absence of authentic writings directly authored by Pythagoras'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Pythagorean tradition taught purification of the soul through discipline, silence, harmony and philosophical study, with a parallel to Indian/Orphic ideas of rebirth (metempsychosis) and ethical restraint.',
      source: 'Aristotle; Porphyry and Iamblichus (later Pythagorean biographies)'
    },
    timeTaken: { label: 'From acoustic ratios to cosmic harmony', text: 'Connected numerical ratios to musical consonance and shaped later Greek mathematics and philosophy, including Plato.' },
    thoughtShift: { from: 'Music and cosmos felt as separate realms', to: 'Numerical ratio and harmony linking sound, number and order' },
    visual: { scene: 'A lyre and geometric compass resting on a stone table overlooking the Aegean sea at sunrise', palette: ['#c8962e', '#5a6e8a', '#f4e4b8'], caption: 'Number and Harmony' },
    teachings: [
      'Numerical proportions and mathematical order in harmony and cosmos',
      'Ethical discipline, community life and purification of the soul',
      'Rebirth/transmigration of the soul in Pythagorean tradition'
    ],
    works: [
      'No surviving authentic writings by Pythagoras',
      'Later Pythagorean school treatises and biographies (Porphyry, Iamblichus)'
    ],
    connections: ['CARD-67', 'CARD-69', 'CARD-72']
  },
  {
    id: 'CARD-69', ring: 4, key: 'heraclitus', status: 'full',
    name: 'Heraclitus', subtitle: 'Flux, opposites and the Logos',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 535 to 475 BCE (dates estimated)', ya: 2531, fromYa: 2561, toYa: 2501 },
    character: {
      heading: 'The philosopher', name: 'Heraclitus of Ephesus', role: 'Pre-Socratic philosopher of change and the Logos',
      bio: 'From Ephesus in Asia Minor, known for concise, aphoristic fragments on constant change, the tension of opposites and a shared cosmic ordering principle (Logos).'
    },
    tagline: 'Change is constant, held together by an underlying measure.',
    science: {
      title: 'History lens',
      text: 'Heraclitus composed a book (traditionally placed in the temple of Artemis at Ephesus) that survives only in fragments quoted by later authors. Scholars place him around c. 535–475 BCE, before Parmenides and Socrates, and note that his river sayings are preserved in varied forms across later writers.',
      evidence: [
        'Surviving fragments preserved in Plato, Aristotle, Plutarch, Sextus Empiricus and Diogenes Laertius',
        'Ephesian setting in ancient biographical accounts',
        'Fragmentary transmission rather than a complete surviving book'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'His image of ever-living fire and the Logos—a common wisdom or measure amid flux—echoes contemplation of an underlying order behind shifting appearances.',
      source: 'Surviving fragments of Heraclitus (DK 22)'
    },
    timeTaken: { label: 'From aphoristic fragments to enduring debate', text: 'His brief, striking sayings challenged static views of reality and influenced Stoic physics and later philosophy.' },
    thoughtShift: { from: 'Assuming things stay static and separate', to: 'Seeing ongoing change, unity of opposites and the Logos' },
    visual: { scene: 'A swift river winding past dark rocks under a twilight sky with warm amber light', palette: ['#b8602a', '#4a7a82', '#f1dfae'], caption: 'Flux and the Logos' },
    teachings: [
      'Constant change and flux in the sensible world',
      'Unity and dynamic tension of opposites (such as day and night, up and down)',
      'The Logos as an underlying pattern or account shared by all'
    ],
    works: [
      'Surviving fragments of his treatise (Diels-Kranz DK 22)'
    ],
    connections: ['CARD-67', 'CARD-68', 'CARD-70']
  },
  {
    id: 'CARD-70', ring: 4, key: 'parmenides', status: 'full',
    name: 'Parmenides', subtitle: 'Being, non-being and the way of inquiry',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 515 to 450 BCE (dates estimated)', ya: 2501, fromYa: 2541, toYa: 2451 },
    character: {
      heading: 'The philosopher', name: 'Parmenides of Elea', role: 'Founder of the Eleatic school of philosophy',
      bio: 'From Elea in southern Italy, he wrote his philosophy in hexameter verse, contrasting the path of truth ("what is") with deceptive appearance and non-being.'
    },
    tagline: 'What is, is; what is not, cannot be thought or spoken.',
    science: {
      title: 'History lens',
      text: 'Parmenides is placed roughly around the late 6th to mid-5th century BCE. His philosophical poem survives in substantial fragments preserved by Simplicius, Sextus Empiricus and others, and marks a major turning point toward deductive argument in Greek metaphysics.',
      evidence: [
        'Hexameter poem fragments (Way of Truth and Way of Opinion) preserved by later writers',
        'Discussion in Plato\'s Parmenides and Sophist, and Aristotle\'s Physics',
        'Eleatic tradition carried forward by Zeno of Elea and Melissus'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Parmenides frames his teaching as a journey toward a goddess who distinguishes unshakeable truth from mortal opinion—a parallel to philosophical inquiry seeking what endures beyond shifting appearances.',
      source: 'Fragments of Parmenides\'s poem (DK 28)'
    },
    timeTaken: { label: 'From poetic revelation to strict logical argument', text: 'Parmenides pushed Greek thought to test claims of coming-to-be and perishing through logical consistency.' },
    thoughtShift: { from: 'Taking sensory change at face value', to: 'Testing reality through rigorous reasoning on Being and non-being' },
    visual: { scene: 'Two stone paths diverging on a quiet hill beneath a clear morning sky', palette: ['#c8962e', '#5a6e8a', '#f3e2b5'], caption: 'Being and Inquiry' },
    teachings: [
      'Distinction between "what is" (Being) and "what is not" (non-being)',
      'Critique of coming-into-being and perishing under strict logical deduction',
      'Contrast between the Way of Truth and the Way of Opinion (doxa)'
    ],
    works: [
      'Philosophical poem in dactylic hexameter (surviving in fragments)'
    ],
    connections: ['CARD-69', 'CARD-71', 'CARD-72']
  },
  {
    id: 'CARD-71', ring: 4, key: 'socrates', status: 'full',
    name: 'Socrates', subtitle: 'Questioning, self-examination and moral inquiry',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '470 to 399 BCE', ya: 2461, fromYa: 2496, toYa: 2425 },
    character: {
      heading: 'The philosopher', name: 'Socrates of Athens', role: 'Classical Athenian philosopher of dialogue and ethics',
      bio: 'Lived and questioned people in the public spaces of Athens without writing books himself. Executed in 399 BCE following an Athenian trial.'
    },
    tagline: 'An unexamined life is not worth living.',
    science: {
      title: 'History lens',
      text: 'Socrates left no written works; his life and method are known mainly through Plato, Xenophon, Aristophanes and Aristotle, each portraying him with distinct emphases. His birth (c. 470 BCE) and execution in 399 BCE are well anchored in classical Athenian history.',
      evidence: [
        'Dialogues of Plato and works of Xenophon (such as Apology and Memorabilia)',
        'Contemporary satire in Aristophanes\'s Clouds',
        'Historical record of his trial and death in Athens in 399 BCE'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Socrates spoke of an inner divine sign or voice (daimonion) and treated care for the soul and honest self-knowledge as central to a good life.',
      source: 'Plato\'s Apology; Xenophon\'s Memorabilia'
    },
    timeTaken: { label: 'From public dialogue to a philosophical tradition', text: 'His method of probing questions shaped Plato, Aristotle and nearly all subsequent Western ethics and philosophy.' },
    thoughtShift: { from: 'Assuming one already knows virtue and justice', to: 'Testing definitions through dialogue and admitting ignorance' },
    visual: { scene: 'An Athenian courtyard at golden hour with olive trees and columns in soft light', palette: ['#d9a441', '#5a7a3a', '#f6e6c0'], caption: 'Dialogue and Self-Inquiry' },
    teachings: [
      'Socratic questioning (elenchus) to examine beliefs and definitions',
      'Intellectual humility: knowing what one does not know',
      'Care of the soul (epimeleia tes psyches) and the link between knowledge and virtue'
    ],
    works: [
      'Wrote nothing himself',
      'Known through Plato\'s dialogues, Xenophon, Aristophanes and Aristotle'
    ],
    connections: ['CARD-70', 'CARD-72']
  },
  {
    id: 'CARD-72', ring: 4, key: 'democritus', status: 'full',
    name: 'Democritus', subtitle: 'Atomism, void and natural explanation',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 460 to 370 BCE (dates estimated)', ya: 2451, fromYa: 2486, toYa: 2396 },
    character: {
      heading: 'The philosopher', name: 'Democritus of Abdera', role: 'Greek atomist philosopher (with Leucippus)',
      bio: 'From Abdera in Thrace, remembered alongside Leucippus for developing ancient Greek atomism—explaining the physical world through indivisible atoms moving in empty space (the void).'
    },
    tagline: 'Atoms and void in motion explain physical change.',
    science: {
      title: 'History lens',
      text: 'Democritus wrote extensively on physics, ethics, mathematics and natural phenomena, but none of his works survive intact; only fragments and testimonies remain in Aristotle, Theophrastus, Diogenes Laertius and others. Historians note a parallel with Kanada\'s Vaisheshika atomism, while keeping each tradition\'s own context clear.',
      evidence: [
        'Testimonies and fragments in Aristotle, Simplicius and Diogenes Laertius',
        'Ancient atomist tradition linked with Leucippus and later Epicurus',
        'No complete surviving book from Democritus'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Alongside physical atomism, surviving ethical fragments of Democritus emphasize inner cheerfulness (euthymia), moderation and self-restraint as keys to a calm life.',
      source: 'Surviving fragments of Democritus (DK 68); Diogenes Laertius'
    },
    timeTaken: { label: 'From Eleatic puzzle to atomist physics', text: 'Answered Parmenidean puzzles about change by proposing indivisible atoms moving across void, later taken up by Epicurus.' },
    thoughtShift: { from: 'Qualities taken as absolute or purely mysterious', to: 'Composite bodies formed from indivisible atoms and void' },
    visual: { scene: 'Sunbeams slanting through a dusty workshop onto a wooden table and scroll', palette: ['#c8962e', '#5a6e8a', '#f2e3b9'], caption: 'Atoms and the Void' },
    teachings: [
      'Indivisible atoms (atoma) and empty space (kenon / void)',
      'Sensible qualities like sweet, bitter or colour tied to atomic arrangement and perception',
      'Cheerfulness (euthymia) and moderation in ethical fragments'
    ],
    works: [
      'No complete surviving works; known through fragments and testimonies',
      'Ancient catalogues list works on nature, ethics and mathematics'
    ],
    connections: ['CARD-52', 'CARD-68', 'CARD-70', 'CARD-71']
  },
  {
    id: 'CARD-73', ring: 4, key: 'plato', status: 'full',
    name: 'Plato', subtitle: 'Forms, dialogues and the Academy',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '428 to 348 BCE', ya: 2414, fromYa: 2454, toYa: 2374 },
    character: {
      heading: 'The philosopher', name: 'Plato of Athens', role: 'Athenian philosopher and founder of the Academy',
      bio: 'A student of Socrates and teacher of Aristotle who wrote philosophical dialogues and founded the Academy in Athens around the 380s BCE.'
    },
    tagline: 'Intelligible Forms stand behind changing physical things.',
    science: {
      title: 'History lens',
      text: 'Plato\'s life (c. 428–348 BCE) and major dialogues—such as Republic, Phaedo, Symposium and Timaeus—are among the best-preserved corpora of classical antiquity. Scholars study the order and development of his dialogues using stylistic and historical markers.',
      evidence: [
        'Substantial surviving corpus of philosophical dialogues and letters (some disputed)',
        'Founding of the Academy in Athens in the 4th century BCE',
        'Detailed engagement by Aristotle and later Platonists'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Plato\'s dialogues, the soul ascends from sensory appearances toward eternal Forms (Ideas), the Good, and philosophical contemplation—a parallel to classical inquiry seeking enduring reality beyond flux.',
      source: 'Plato, Republic (Books VI–VII) and Phaedo'
    },
    timeTaken: { label: 'From Socratic dialogue to a school of philosophy', text: 'Plato preserved Socrates\'s questioning while building systematic metaphysics, ethics, politics and cosmology at the Academy.' },
    thoughtShift: { from: 'Focusing mainly on ethical definitions in talk', to: 'Theory of Forms, soul, justice and an organized school (Academy)' },
    visual: { scene: 'Olive trees and colonnades of the Academy in Athens with warm afternoon light', palette: ['#c8962e', '#5a7a3a', '#f3e2b5'], caption: 'Forms and the Academy' },
    teachings: [
      'Theory of Forms (intelligible archetypes) and sensible particulars',
      'Immortal soul, recollection (anamnesis) and rational governance of desires',
      'Justice in the soul and the city (Republic)',
      'Philosophical education and dialectic'
    ],
    works: [
      'Republic, Phaedo, Symposium, Phaedrus, Theaetetus, Timaeus and Laws',
      'Founded the Academy in Athens'
    ],
    connections: ['CARD-68', 'CARD-70', 'CARD-71', 'CARD-74']
  },
  {
    id: 'CARD-74', ring: 4, key: 'aristotle', status: 'full',
    name: 'Aristotle', subtitle: 'Logic, classification and the Lyceum',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '384 to 322 BCE', ya: 2373, fromYa: 2410, toYa: 2348 },
    character: {
      heading: 'The philosopher', name: 'Aristotle of Stagira', role: 'Greek philosopher, logician and natural investigator',
      bio: 'Studied at Plato\'s Academy, tutored Alexander of Macedon, and founded the Lyceum in Athens. Wrote across logic, physics, biology, ethics, metaphysics and politics.'
    },
    tagline: 'Systematic observation, logic and virtue in the mean.',
    science: {
      title: 'History lens',
      text: 'Born in Stagira in 384 BCE and died in Chalcis in 322 BCE, Aristotle produced a vast body of surviving treatises—largely lecture or school texts compiled and edited over time. His work shaped logic, natural history and classification for centuries before modern science revised many of his physical and biological claims.',
      evidence: [
        'Surviving treatises on logic (Organon), Physics, Metaphysics, Nicomachean Ethics, Politics and biology',
        'Founding of the Peripatetic school at the Lyceum in Athens',
        'Historical record of his life (c. 384–322 BCE) in ancient sources'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Aristotle links human flourishing (eudaimonia) with virtue (arete) and intellectual contemplation (theoria), which he treats as a highest activity of reason.',
      source: 'Aristotle, Nicomachean Ethics (Books I and X) and Metaphysics (Book XII)'
    },
    timeTaken: { label: 'From Academy student to encyclopedic system', text: 'Aristotle built formal syllogistic logic, categorized sciences and organisms, and left a corpus that later shaped Greek, Islamic and medieval philosophy.' },
    thoughtShift: { from: 'Separating Forms into a transcendent realm apart from things', to: 'Form and matter within substances, four causes, formal logic and empirical study' },
    visual: { scene: 'A covered walkway (peripatos) at the Lyceum with scrolls and natural specimens in soft light', palette: ['#b8602a', '#4a7a82', '#f1dfae'], caption: 'Logic, Classification and the Lyceum' },
    teachings: [
      'Syllogistic logic and categories of predication',
      'Classification of knowledge, substances, form and matter, and the four causes',
      'Virtue ethics (the golden mean) and eudaimonia (flourishing)',
      'Empirical observation in biology, poetics and politics'
    ],
    works: [
      'Organon (Categories, Prior & Posterior Analytics), Physics, Metaphysics',
      'Nicomachean Ethics, Politics, Poetics and History of Animals'
    ],
    connections: ['CARD-53', 'CARD-71', 'CARD-73', 'CARD-75']
  },
  {
    id: 'CARD-75', ring: 4, key: 'epicurus', status: 'full',
    name: 'Epicurus', subtitle: 'Tranquil pleasure, friendship and atomism',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '341 to 270 BCE', ya: 2331, fromYa: 2367, toYa: 2296 },
    character: {
      heading: 'The philosopher', name: 'Epicurus', role: 'Founder of the Epicurean school ("the Garden")',
      bio: 'Athenian citizen who taught a simple, calm way of life centered on friendship, freedom from fear of gods and death, and modest pleasure in his Garden community in Athens.'
    },
    tagline: 'Calm pleasure, simple living and freedom from fear.',
    science: {
      title: 'History lens',
      text: 'Epicurus lived c. 341–270 BCE and wrote prolific works, most of which are lost except three surviving letters (to Herodotus, Pythocles and Menoeceus), Principal Doctrines, Vatican Sayings and fragments from Herculaneum papyri. His physics adapted atomism while adding the "swerve" (clinamen) in later accounts.',
      evidence: [
        'Three letters and Principal Doctrines preserved in Diogenes Laertius (Book 10)',
        'Herculaneum carbonized papyrus fragments and Lucretius\'s poem De Rerum Natura',
        'Historical record of his school in Athens (c. 306–270 BCE)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Epicurean ethics seeks ataraxia (tranquillity of mind) and aponia (absence of bodily pain), teaching that removing unnecessary desires and fear brings quiet inner peace.',
      source: 'Letter to Menoeceus; Principal Doctrines'
    },
    timeTaken: { label: 'From city-state politics to quiet inner peace', text: 'Offered a Hellenistic path focused on personal calm, friendship and naturalistic physics rather than public ambition.' },
    thoughtShift: { from: 'Pleasure seen as mere indulgence or excess', to: 'Pleasure as calm equilibrium, simple needs and freedom from fear' },
    visual: { scene: 'A quiet walled garden in Athens with shaded paths, fig trees and friends conversing', palette: ['#6b8f4e', '#c8962e', '#f3e2b5'], caption: 'Tranquil Pleasure and the Garden' },
    teachings: [
      'Ataraxia (peace of mind) and simple, natural desires',
      'Dispelling fear of death ("when we exist, death is not; when death exists, we are not")',
      'Atomist physics and empiricist canon of truth (sensations, preconceptions, feelings)',
      'Value of friendship and quiet community'
    ],
    works: [
      'Letters to Herodotus, Pythocles and Menoeceus; Principal Doctrines',
      'On Nature (surviving in fragments, including Herculaneum scrolls)'
    ],
    connections: ['CARD-51', 'CARD-72', 'CARD-74', 'CARD-76']
  },
  {
    id: 'CARD-76', ring: 4, key: 'zeno-stoic', status: 'full',
    name: 'Zeno (Stoic)', subtitle: 'Living in agreement with nature and the Stoa',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 334 to 262 BCE (dates estimated)', ya: 2324, fromYa: 2360, toYa: 2288 },
    character: {
      heading: 'The philosopher', name: 'Zeno of Citium', role: 'Founder of Stoic philosophy',
      bio: 'Originally from Citium in Cyprus, he came to Athens and taught at the Stoa Poikile (Painted Porch), giving Stoicism its name and uniting logic, physics and ethics.'
    },
    tagline: 'Virtue is the sole good; live in harmony with nature.',
    science: {
      title: 'History lens',
      text: 'Zeno is generally dated around c. 334–262 BCE. None of his complete books survive; his doctrines are reconstructed from fragments and summaries in Diogenes Laertius, Cicero, Plutarch, Sextus Empiricus and later Stoics like Cleanthes and Chrysippus.',
      evidence: [
        'Doxographical summaries in Diogenes Laertius (Book 7) and later classical commentators',
        'Development of Stoicism by successors such as Cleanthes and Chrysippus',
        'Fragmentary preservation of Zeno\'s own writings'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Stoicism views the cosmos as permeated by rational order (Logos) and teaches self-mastery, duty and inner resilience in alignment with nature.',
      source: 'Diogenes Laertius, Lives of Eminent Philosophers (Zeno)'
    },
    timeTaken: { label: 'From the Painted Porch to a wide Hellenistic school', text: 'Zeno\'s teaching at the Stoa grew into one of the most influential ethical systems across the Greek and Roman world.' },
    thoughtShift: { from: 'External fortune or status seen as essential to happiness', to: 'Virtue alone as sufficient for a good life, in harmony with nature' },
    visual: { scene: 'A colonnade of the Painted Porch in Athens overlooking open daylight and stone steps', palette: ['#c8962e', '#5a6e8a', '#f4e4b8'], caption: 'Life According to Nature' },
    teachings: [
      'Living in agreement with nature (homologoumenos te physei zen)',
      'Virtue (wisdom, courage, justice, temperance) as the highest good',
      'Distinction between virtue, vice and "indifferents" (preferred or dispreferred)',
      'Threefold division of philosophy: logic, physics and ethics'
    ],
    works: [
      'No complete surviving works; known through fragments and later testimonies',
      'Ancient titles include Republic and On the Life According to Nature'
    ],
    connections: ['CARD-69', 'CARD-71', 'CARD-75', 'CARD-77']
  },
  {
    id: 'CARD-77', ring: 4, key: 'epictetus-marcus-aurelius', status: 'full',
    name: 'Epictetus aur Marcus Aurelius', subtitle: 'Stoic practice from enslavement to empire',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '50 to 135 CE / 121 to 180 CE', ya: 1900, fromYa: 1976, toYa: 1846 },
    character: {
      heading: 'The philosopher', name: 'Epictetus and Marcus Aurelius', role: 'Roman-era Stoic teacher and Roman emperor',
      bio: 'Epictetus (c. 50–135 CE), born enslaved and later teaching in Nicopolis, shaped practical Stoic discipline; Marcus Aurelius (121–180 CE), Roman emperor, wrote private Stoic reflections (Meditations) while ruling.'
    },
    tagline: 'Focus on what is up to you; bear outer events with calm reason.',
    science: {
      title: 'History lens',
      text: 'Epictetus\'s talks were recorded by his pupil Arrian in the Discourses and Enchiridion (Manual). Marcus Aurelius\'s reign (161–180 CE) and personal Greek notebooks (Meditations) are historically attested across Roman imperial records and surviving manuscripts.',
      evidence: [
        'Arrian\'s Discourses and Enchiridion of Epictetus',
        'Marcus Aurelius\'s Meditations (Ta eis heauton) and Roman historical records',
        'Direct textual link: Marcus Aurelius cites Epictetus in his Meditations'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Both emphasize daily self-examination, acceptance of cosmic order, duty toward others and inner freedom even under outward hardship or high authority.',
      source: 'Epictetus, Enchiridion; Marcus Aurelius, Meditations'
    },
    timeTaken: { label: 'From Greek Stoic theory to lived Roman practice', text: 'Bridged early Hellenistic Stoicism and Roman imperial life through practical exercises in judgment, desire and duty.' },
    thoughtShift: { from: 'Abstract school debates alone', to: 'Everyday inner training in distinguishing what is in our control from what is not' },
    visual: { scene: 'A quiet study lamp at night with a stylus and notebook beside a Roman columned terrace', palette: ['#8a6a3a', '#5a6e8a', '#f2e3b9'], caption: 'Stoic Practice and Reflection' },
    teachings: [
      'Distinguishing what depends on us (prohairesis / judgments and actions) from what does not',
      'Self-discipline, emotional steadiness and duty to the human community',
      'Daily philosophical reflection and acceptance of events'
    ],
    works: [
      'Discourses and Enchiridion (recorded by Arrian from Epictetus)',
      'Meditations by Marcus Aurelius'
    ],
    connections: ['CARD-71', 'CARD-76', 'CARD-78']
  },
  {
    id: 'CARD-78', ring: 4, key: 'plotinus', status: 'full',
    name: 'Plotinus', subtitle: 'Neoplatonism and emanation from "The One"',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '204 to 270 CE', ya: 1789, fromYa: 1822, toYa: 1756 },
    character: {
      heading: 'The philosopher', name: 'Plotinus', role: 'Founder of Neoplatonism and author of the Enneads',
      bio: 'Studied in Alexandria under Ammonius Saccas and later taught philosophy in Rome, where his pupil Porphyry edited his writings into six groups of nine treatises (the Enneads).'
    },
    tagline: 'All things flow from "The One" and return toward source.',
    science: {
      title: 'History lens',
      text: 'Plotinus\'s life (c. 204–270 CE) and circle in Rome are well documented in Porphyry\'s Life of Plotinus. His treatises, compiled as the Enneads, systematically interpreted Plato while incorporating Aristotelian and Stoic elements.',
      evidence: [
        'The Enneads (54 treatises in six books of nine), edited by Porphyry',
        'Porphyry\'s biography of Plotinus',
        'Major influence on later pagan and Christian philosophy'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Plotinus describes reality as radiating from "The One" (the Good) through Intellect (Nous) and Soul, while the human soul turns inward and upward toward union or contact with the One—a parallel to contemplative non-dual inquiry.',
      source: 'Plotinus, Enneads (especially IV.8, V.1 and VI.9)'
    },
    timeTaken: { label: 'From Middle Platonism to late antique Neoplatonism', text: 'Reshaped Platonic metaphysics in the 3rd century CE and became a dominant philosophical stream in late antiquity.' },
    thoughtShift: { from: 'Platonism read mainly through school commentaries', to: 'Hierarchical emanation from the One through Intellect and Soul with inward return' },
    visual: { scene: 'Soft golden light radiating through quiet arches into a calm Roman courtyard at dusk', palette: ['#d9a441', '#7a6ab8', '#f6e6c0'], caption: 'Neoplatonism and "The One"' },
    teachings: [
      'The One (beyond being and multiplicity) as source of all reality',
      'Hypostases: the One, Intellect (Nous) and Soul (Psyche)',
      'Inward purification, contemplation and return (epistrophe) toward the source'
    ],
    works: [
      'The Enneads (six enneads of nine treatises each, edited by Porphyry)'
    ],
    connections: ['CARD-73', 'CARD-74', 'CARD-77', 'CARD-79']
  },
  {
    id: 'CARD-79', ring: 4, key: 'augustine', status: 'full',
    name: 'Augustine', subtitle: 'Time, soul, will and Christian philosophy',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '354 to 430 CE', ya: 1634, fromYa: 1672, toYa: 1596 },
    character: {
      heading: 'The philosopher', name: 'Augustine of Hippo', role: 'Late antique philosopher and bishop of Hippo Regius',
      bio: 'Born in Thagaste (North Africa), taught rhetoric in Carthage, Rome and Milan, and served as bishop of Hippo. Wrote extensively on memory, time, will, grace and city life.'
    },
    tagline: 'Inward self-examination, memory, time and the will.',
    science: {
      title: 'History lens',
      text: 'Augustine (354–430 CE) is among the most thoroughly documented figures of late antiquity, with a large surviving body of books, letters and sermons. Historians examine his philosophical analyses of time in Confessions Book 11 and his synthesis of Platonic themes with Christian theology.',
      evidence: [
        'Surviving works including Confessions, The City of God, On the Trinity and On Free Choice of the Will',
        'Letters and biographical details preserved in late antique records',
        'Deep influence on medieval European philosophy and theology'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Augustine\'s Christian tradition, the restless human heart seeks truth and peace in God, while inward reflection on memory and awareness reveals how past, present and future are measured in the mind.',
      source: 'Augustine, Confessions (Books X–XI) and The City of God'
    },
    timeTaken: { label: 'From late antique rhetoric to an enduring Western synthesis', text: 'Shaped centuries of thought on interiority, time, human will and political community from late antiquity through the Middle Ages.' },
    thoughtShift: { from: 'External cosmological or civic focus alone', to: 'Deep interiority: examining memory, awareness of time and the human will' },
    visual: { scene: 'A North African courtyard at sunset with an open codex on a stone table', palette: ['#b8602a', '#5a6e8a', '#f3e2b5'], caption: 'Time, Soul and Will' },
    teachings: [
      'Reflection on time (past as memory, present as attention, future as expectation) in Confessions 11',
      'Inward turn to the soul, memory and inner truth',
      'Will, moral responsibility and two symbolic cities (Earthly and Heavenly)'
    ],
    works: [
      'Confessions, The City of God (De Civitate Dei), On the Trinity, On Free Choice of the Will'
    ],
    connections: ['CARD-73', 'CARD-77', 'CARD-78', 'CARD-80']
  },
  {
    id: 'CARD-80', ring: 4, key: 'boethius', status: 'full',
    name: 'Boethius', subtitle: 'Fortune, reason and the Consolation of Philosophy',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 480 to 524 CE (dates estimated)', ya: 1524, fromYa: 1546, toYa: 1502 },
    character: {
      heading: 'The philosopher', name: 'Anicius Manlius Severinus Boethius', role: 'Roman statesman, translator and philosopher',
      bio: 'Served in high office under Theodoric in Italy, translated and commented on Greek logic works, and wrote The Consolation of Philosophy while imprisoned before his execution around 524 CE.'
    },
    tagline: 'True good endures beyond shifting fortune through reason.',
    science: {
      title: 'History lens',
      text: 'Boethius (c. 480–524 CE) played a key role in transmitting Greek logical texts and mathematical/musical learning into Latin tradition. The Consolation of Philosophy, written in alternating verse and prose (menippean/prosimetric form), became one of the most widely read books of the Middle Ages.',
      evidence: [
        'The Consolation of Philosophy (De Consolatione Philosophiae), composed c. 523–524 CE',
        'Latin translations and commentaries on Aristotle\'s logical works and Porphyry\'s Isagoge',
        'Historical records of his Roman consulship and execution under Theodoric'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In the Consolation, Lady Philosophy guides the prisoner from grief over fickle fortune toward recognizing the supreme good, providence and timelessness.',
      source: 'Boethius, The Consolation of Philosophy (Books II–V)'
    },
    timeTaken: { label: 'From Roman late antiquity to medieval learning', text: 'Served as a crucial bridge carrying classical logic and philosophical consolation into medieval Europe.' },
    thoughtShift: { from: 'Measuring well-being by outward rank and fortune', to: 'Seeking steady good through reason, providence and inner composure' },
    visual: { scene: 'A quiet stone cell lit by a narrow high window with a wooden desk and parchment', palette: ['#5a6e8a', '#c8962e', '#eef3f0'], caption: 'Fortune and Consolation' },
    teachings: [
      'Unreliability of external fortune versus the true, self-sufficient good',
      'Reason, providence and the distinction between time and timelessness',
      'Transmission of classical logic and liberal arts into Latin learning'
    ],
    works: [
      'The Consolation of Philosophy',
      'Latin translations and commentaries on Aristotelian logic; treatises on arithmetic and music'
    ],
    connections: ['CARD-74', 'CARD-78', 'CARD-79']
  },
  {
    id: 'CARD-81', ring: 4, key: 'confucius', status: 'full',
    name: 'Confucius', subtitle: 'Ren, learning and ethical conduct',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '551 to 479 BCE', ya: 2541, fromYa: 2577, toYa: 2505 },
    character: {
      heading: 'The philosopher', name: 'Kongzi (Confucius)', role: 'Spring and Autumn period teacher and philosopher',
      bio: 'Lived in the state of Lu during China\'s Spring and Autumn period. Focused on moral self-cultivation, education, ritual propriety (li), filial piety and right governance.'
    },
    tagline: 'Cultivate ren, learning and right conduct in daily life.',
    science: {
      title: 'History lens',
      text: 'Traditional dates for Kongzi are 551–479 BCE, though modern scholars note that the Analects (Lunyu) was compiled and edited over generations after his death rather than written down directly by him. Later imperial dynasties elevated his teachings into state orthodoxy.',
      evidence: [
        'The Analects (Lunyu), compiled from sayings and dialogues over time',
        'Historical setting in the Spring and Autumn period state of Lu',
        'Later canonization and commentary tradition across East Asia'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Confucian tradition, moral cultivation and right relationships express harmony with Tian (Heaven\'s order), turning everyday respect, learning and benevolence into a path of character.',
      source: 'The Analects (Lunyu)'
    },
    timeTaken: { label: 'From oral sayings to an enduring ethical tradition', text: 'His teachings were passed down and compiled into the Analects, shaping East Asian ethics, education and social life for over two millennia.' },
    thoughtShift: { from: 'Relying mainly on hereditary rank or force', to: 'Cultivating moral character (ren), learning and propriety (li)' },
    visual: { scene: 'A teacher instructing students in a quiet courtyard surrounded by bamboo and stone tiles', palette: ['#c8962e', '#5a7a3a', '#f3e2b5'], caption: 'Ren, Learning and Moral Conduct' },
    teachings: [
      'Ren: benevolence, humaneness and care in relationships',
      'Learning (xue) joined with reflection and moral practice',
      'Li: ritual propriety, respect and social harmony',
      'Exemplary character (junzi) and ethical governance'
    ],
    works: [
      'The Analects (Lunyu), compiled by disciples and later editors',
      'Associated with the Five Classics in later tradition'
    ],
    connections: ['CARD-48', 'CARD-82', 'CARD-84', 'CARD-86']
  },
  {
    id: 'CARD-82', ring: 4, key: 'laozi', status: 'full',
    name: 'Laozi', subtitle: 'The Dao and effortless action (wu-wei)',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'Tradition 6th c. BCE; Daodejing scholars ~4th c. BCE (debated)', ya: 2376, fromYa: 2626, toYa: 2226 },
    character: {
      heading: 'The philosopher', name: 'Laozi (Lao Tzu)', role: 'Legendary sage and traditional author of the Daodejing',
      bio: 'Tradition places him as an older archivist or sage linked with the 6th century BCE who composed the Daodejing before departing westward. Modern scholarship views both his biography and the text\'s date as debated.'
    },
    tagline: 'Align with the Dao and act through non-forcing (wu-wei).',
    science: {
      title: 'History lens',
      text: 'While tradition places Laozi in the 6th century BCE as a contemporary of Confucius, many scholars date the compiled Daodejing closer to the 4th century BCE (Warring States period), and debate whether Laozi was a single historical author. Early bamboo slip manuscripts (such as Guodian) show textual variation over time.',
      evidence: [
        'Received Daodejing (Tao Te Ching) in 81 chapters',
        'Warring States bamboo slip texts (such as Guodian slips, c. 300 BCE)',
        'Debate among historians over 6th-century biography versus 4th-century text formation'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Daoist tradition, the Dao is the nameless, unforced source and way of all things, and wu-wei is natural, non-coercive flow—a parallel to letting go of rigid striving.',
      source: 'Daodejing (Tao Te Ching)'
    },
    timeTaken: { label: 'From Warring States verse to Daoist philosophy and religion', text: 'The short chapters of the Daodejing grew into a cornerstone of philosophical Daoism and later Daoist traditions.' },
    thoughtShift: { from: 'Forcing outcomes through rigid control and display', to: 'Following the Dao, simplicity, softness and wu-wei' },
    visual: { scene: 'Misty mountain peaks and a quiet winding path at dawn with soft jade and gold tones', palette: ['#4a7a82', '#6b8f4e', '#eef3f0'], caption: 'The Dao and Wu-Wei' },
    teachings: [
      'The Dao: the generative, unnamable way of nature and cosmos',
      'Wu-wei: effortless, non-coercive action aligned with natural flow',
      'Value of simplicity, humility, flexibility and quietness',
      'Skepticism toward rigid rules and coercive statecraft'
    ],
    works: [
      'Daodejing (Tao Te Ching)',
      'Early bamboo-slip versions such as the Guodian texts'
    ],
    connections: ['CARD-69', 'CARD-81', 'CARD-85']
  },
  {
    id: 'CARD-83', ring: 4, key: 'mozi', status: 'full',
    name: 'Mozi', subtitle: 'Impartial care (jian\'ai) and practical ethics',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 470 to 391 BCE (dates estimated)', ya: 2456, fromYa: 2496, toYa: 2417 },
    character: {
      heading: 'The philosopher', name: 'Mozi (Mo Di)', role: 'Warring States philosopher and founder of Mohism',
      bio: 'Lived during the Warring States period, challenging aristocratic ritual excess and offensive warfare in favor of impartial care for all people, frugality and practical merit.'
    },
    tagline: 'Care impartially for all and oppose destructive warfare.',
    science: {
      title: 'History lens',
      text: 'Scholars generally place Mozi around c. 470–391 BCE. The text bearing his name (Mozi) was compiled by followers over time and includes essays on ethics, anti-war defense, logic, optics and mechanics.',
      evidence: [
        'The Mozi text, compiled by early Mohist followers',
        'Historical context of Warring States warfare and rival schools',
        'Later Mohist dialectics and technical/defensive writings'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Early Mohism appealed to Heaven\'s (Tian\'s) impartial will and ghosts/spirits as witnesses to moral fairness, urging universal mutual care rather than partiality.',
      source: 'Mozi ("Impartial Caring" / Jian\'ai chapters)'
    },
    timeTaken: { label: 'From Warring States critique to an organized school', text: 'Mohism became a major rival to Confucianism in the Warring States period before declining after imperial unification.' },
    thoughtShift: { from: 'Graduated care centered on clan and elaborate ritual', to: 'Jian\'ai: impartial care for all, frugality and opposition to war' },
    visual: { scene: 'Simple wooden tools, measuring plumb-line and a scroll on a plain table in daylight', palette: ['#5a6e8a', '#c8962e', '#f2e3b9'], caption: 'Impartial Care and Frugality' },
    teachings: [
      'Jian\'ai: impartial, inclusive care for others without narrow bias',
      'Opposition to aggressive warfare and waste in lavish rituals/music',
      'Promoting the worthy (shangxian) based on ability rather than birth',
      'Practical standards (sanbiao) for testing arguments'
    ],
    works: [
      'The Mozi (compiled by the Mohist school)'
    ],
    connections: ['CARD-81', 'CARD-84', 'CARD-87']
  },
  {
    id: 'CARD-84', ring: 4, key: 'mencius', status: 'full',
    name: 'Mencius', subtitle: 'Innate goodness of human nature and righteous governance',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 372 to 289 BCE (dates estimated)', ya: 2356, fromYa: 2398, toYa: 2315 },
    character: {
      heading: 'The philosopher', name: 'Mengzi (Mencius)', role: 'Major Warring States Confucian philosopher',
      bio: 'Traveled among Warring States rulers advising humane governance (wangdao) and arguing that human beings possess innate sprouts of moral goodness that grow through nurture.'
    },
    tagline: 'Innate moral sprouts grow when nourished with care.',
    science: {
      title: 'History lens',
      text: 'Mencius is placed around c. 372–289 BCE. The book Mengzi records his dialogues with kings and disciples and was later elevated among the Four Books of Neo-Confucianism.',
      evidence: [
        'The Mengzi (Mencius) text in seven books',
        'Debates on human nature, including exchanges with Gaozi',
        'Later canonization in the Song dynasty Four Books'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Mengzi teaches that everyone has a "heart-mind that cannot bear to see others suffer" and that cultivating one\'s mind and nature connects inner sincerity with Heaven (Tian).',
      source: 'Mengzi (especially 2A6 and 7A1)'
    },
    timeTaken: { label: 'From Kongzi\'s ren to an account of innate moral sprouts', text: 'Expanded early Confucianism by linking ethics to an innate human capacity for compassion, righteousness, propriety and wisdom.' },
    thoughtShift: { from: 'Viewing virtue mainly as outward rule-following', to: 'Nurturing four innate moral sprouts (compassion, shame, deference, discernment)' },
    visual: { scene: 'Young green shoots emerging from rich soil beside a clear stream at morning', palette: ['#6b8f4e', '#c8962e', '#eef3f0'], caption: 'Innate Sprouts of Goodness' },
    teachings: [
      'Innate moral inclination (the four sprouts: ren, yi, li, zhi)',
      'Humane governance (wangdao) prioritizing people\'s livelihood and welfare',
      'Nurturing the heart-mind (xin) and steady moral courage (haoran zhiqi)'
    ],
    works: [
      'The Mengzi (Mencius)'
    ],
    connections: ['CARD-81', 'CARD-83', 'CARD-86']
  },
  {
    id: 'CARD-85', ring: 4, key: 'zhuangzi', status: 'full',
    name: 'Zhuangzi', subtitle: 'Relativity of perspectives and spiritual freedom',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 369 to 286 BCE (dates estimated)', ya: 2353, fromYa: 2395, toYa: 2312 },
    character: {
      heading: 'The philosopher', name: 'Zhuang Zhou (Zhuangzi)', role: 'Warring States Daoist philosopher and writer of parables',
      bio: 'Known for witty stories, dreams and paradoxes that question rigid binaries and celebrate wandering freely (xiaoyao) beyond worldly status.'
    },
    tagline: 'Shift your perspective and wander free of rigid divisions.',
    science: {
      title: 'History lens',
      text: 'Scholars place Zhuang Zhou roughly in the 4th to early 3rd century BCE (c. 369–286 BCE). The surviving Zhuangzi text consists of Inner Chapters (generally seen as closest to Zhuangzi) alongside Outer and Miscellaneous Chapters composed by later followers and editors.',
      evidence: [
        'The Zhuangzi text (33 chapters: Inner, Outer and Miscellaneous)',
        'Historical and textual study distinguishing Inner Chapters from later layers',
        'Influence on Wei-Jin Xuanxue (Dark Learning) and Chan/Zen thought'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Through tales like the butterfly dream and "equalizing things" (qiwu), Zhuangzi points to a spacious awareness free from narrow self-centeredness and fixed opinions.',
      source: 'Zhuangzi ("Free and Easy Wandering" and "Discussion on Making All Things Equal")'
    },
    timeTaken: { label: 'From Warring States parables to Chan/Zen resonance', text: 'His playful, paradoxical stories shaped Daoist philosophy and later resonated deeply with East Asian contemplative traditions.' },
    thoughtShift: { from: 'Assuming one\'s own viewpoint is absolute', to: 'Seeing perspectival relativity and free wandering of spirit' },
    visual: { scene: 'A vast sky above quiet water with a lone bird and drifting clouds in soft light', palette: ['#4a7a82', '#c8962e', '#f3e2b5'], caption: 'Perspectives and Wandering Freedom' },
    teachings: [
      'Relativity of perspectives and questioning rigid "this/that" or "right/wrong" divides',
      'Free and easy wandering (xiaoyao) unburdened by fame or petty strife',
      'Spontaneity, skill in action and dream/waking reflection'
    ],
    works: [
      'The Zhuangzi (Inner, Outer and Miscellaneous Chapters)'
    ],
    connections: ['CARD-82', 'CARD-84', 'CARD-86']
  },
  {
    id: 'CARD-86', ring: 4, key: 'xunzi', status: 'full',
    name: 'Xunzi', subtitle: 'Cultivation through learning, ritual and social order',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 310 to 235 BCE (dates estimated)', ya: 2298, fromYa: 2336, toYa: 2261 },
    character: {
      heading: 'The philosopher', name: 'Xun Kuang (Xunzi)', role: 'Late Warring States Confucian philosopher and teacher',
      bio: 'A major Confucian scholar of the late Warring States period who argued that human desires and raw tendencies require structured learning, ritual (li) and social institutions to shape goodness.'
    },
    tagline: 'Goodness is shaped deliberately through learning and ritual.',
    science: {
      title: 'History lens',
      text: 'Xunzi lived roughly c. 310–235 BCE. Unlike many early Chinese texts compiled anonymously over centuries, the Xunzi is largely attributed to him as a coherent corpus, and his students included Han Feizi and Li Si.',
      evidence: [
        'The Xunzi (32 chapters), including essays on "Encouraging Learning" and "Human Nature is Evil/Raw"',
        'Connection to disciples Han Feizi and Li Si in Warring States history',
        'Naturalistic view of Heaven (Tian) as regular natural order'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Xunzi treats ritual (li) and music as both social harmony and refined inner cultivation, helping people channel emotion and desire into clear, disciplined form.',
      source: 'Xunzi ("Discourse on Ritual" and "Encouraging Learning")'
    },
    timeTaken: { label: 'From late Warring States Confucianism to Qin-Han synthesis', text: 'Bridged classical Confucianism with sharper analysis of institutions, psychology and natural order, influencing later thinkers.' },
    thoughtShift: { from: 'Treating goodness as purely innate without training', to: 'Seeing goodness as consciously cultivated (wei) via learning and ritual' },
    visual: { scene: 'A carved jade vessel and bamboo scrolls on a dark wood table in a quiet hall', palette: ['#5a6e8a', '#6b8f4e', '#f2e3b9'], caption: 'Cultivation Through Learning and Ritual' },
    teachings: [
      'Raw human nature (xing) needs deliberate cultivation (wei) through study and ritual',
      'Ritual (li) as a guide for desires, social roles and cultural refinement',
      'Naturalistic understanding of Heaven (Tian) alongside human responsibility'
    ],
    works: [
      'The Xunzi (32 essays)'
    ],
    connections: ['CARD-81', 'CARD-84', 'CARD-87']
  },
  {
    id: 'CARD-87', ring: 4, key: 'han-fei', status: 'full',
    name: 'Han Fei', subtitle: 'Law, statecraft and Legalist philosophy',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 280 to 233 BCE (dates estimated)', ya: 2282, fromYa: 2306, toYa: 2259 },
    character: {
      heading: 'The philosopher', name: 'Han Feizi', role: 'Warring States prince and systematic Legalist philosopher',
      bio: 'A royal descendant of the state of Han who studied under Xunzi and synthesized Legalist ideas on clear laws, administrative method and political authority for unstable times.'
    },
    tagline: 'Clear laws, accountability and statecraft order a realm.',
    science: {
      title: 'History lens',
      text: 'Han Feizi is dated around c. 280–233 BCE. His writings (Han Feizi) draw together earlier Legalist strands—law (fa), method/technique (shu) and positional power/authority (shi)—and were read with interest by the Qin state prior to unification in 221 BCE.',
      evidence: [
        'The Han Feizi text (55 chapters)',
        'Historical accounts of the late Warring States and Qin rise',
        'Synthesis of earlier Legalist thinkers such as Shang Yang and Shen Buhai'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'While Legalism focused on state order and law rather than inner spiritual mysticism, later Chinese thought weighed its strict institutional realism against Confucian moral cultivation and Daoist spontaneity.',
      source: 'Han Feizi; historical reception in early imperial China'
    },
    timeTaken: { label: 'From Warring States disorder to centralized state theory', text: 'Consolidated Legalist political theory right before China\'s imperial unification under the Qin.' },
    thoughtShift: { from: 'Relying on personal virtue or custom alone to keep order', to: 'Emphasizing public law (fa), administrative accountability and ruler\'s authority' },
    visual: { scene: 'Bamboo slips bound with cord beside a bronze seal and stone tablet in stark light', palette: ['#5a6e8a', '#8a5a3a', '#eef3f0'], caption: 'Law, Method and Statecraft' },
    teachings: [
      'Fa (clear, public laws and consistent rewards/punishments)',
      'Shu (administrative methods for assessing officials and performance)',
      'Shi (positional authority/power of the ruler\'s office)',
      'Skepticism toward relying solely on past precedent or unverified claims'
    ],
    works: [
      'The Han Feizi (55 chapters)'
    ],
    connections: ['CARD-83', 'CARD-86']
  },
  {
    id: 'CARD-88', ring: 4, key: 'sun-tzu', status: 'full',
    name: 'Sun Tzu', subtitle: 'Strategy, adaptability and the Art of War',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'Date and authorship debated (trad. 6th–5th c. BCE; text often Warring States)', ya: 2476, fromYa: 2576, toYa: 2226 },
    character: {
      heading: 'The philosopher', name: 'Sun Tzu (Sun Wu)', role: 'Traditional military strategist and author of The Art of War',
      bio: 'Tradition links Sun Wu with the state of Wu in the late Spring and Autumn period; the text The Art of War sets out strategic principles of intelligence, terrain, deception, timing and restraint.'
    },
    tagline: 'Know conditions, adapt like water and win with minimal waste.',
    science: {
      title: 'History lens',
      text: 'Historians debate whether Sun Wu lived in the late 6th to early 5th century BCE or whether the surviving Art of War (Sunzi Bingfa) was composed and compiled during the Warring States period (perhaps 5th to 3rd century BCE). Bamboo slip copies excavated at Yinqueshan (1972) confirmed early textual transmission.',
      evidence: [
        'The Art of War (13 chapters) and Yinqueshan Han-dynasty bamboo slips (excavated 1972)',
        'Scholarly debate over Spring and Autumn authorship versus Warring States compilation',
        'Commentary tradition spanning Cao Cao, Du Mu and later military/strategic thought'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'The text treats strategic clarity, discipline, adaptability and avoiding needless devastation as forms of practical wisdom aligned with changing circumstances (shi) and moral purpose (dao) in leadership.',
      source: 'The Art of War (Sunzi Bingfa)'
    },
    timeTaken: { label: 'From ancient military maxims to broad strategic study', text: 'Preserved across centuries of Chinese military treatises and later read widely beyond warfare in organizational and strategic planning.' },
    thoughtShift: { from: 'Treating battle as mere brute clash', to: 'Emphasizing intelligence, adaptability, deception, timing and economy of force' },
    visual: { scene: 'A high ridge overlooking valleys and rivers at dawn with a rolled strategy scroll', palette: ['#4a7a82', '#6b8f4e', '#f3e2b5'], caption: 'Strategy and Adaptability' },
    teachings: [
      'Assessing five key factors: moral way/alignment, weather/seasons, terrain, leadership and method',
      'Deception, intelligence and knowing both conditions and oneself',
      'Adaptability to shifting situations and avoiding protracted, ruinous conflict'
    ],
    works: [
      'The Art of War (Sunzi Bingfa), 13 chapters',
      'Yinqueshan bamboo slip fragments (1972 excavation)'
    ],
    connections: ['CARD-82', 'CARD-87']
  },
  {
    id: 'CARD-89', ring: 4, key: 'al-kindi', status: 'full',
    name: 'Al-Kindi', subtitle: 'House of Wisdom philosopher, translation and reason',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 801 to 873 CE (dates estimated)', ya: 1189, fromYa: 1225, toYa: 1153 },
    character: {
      heading: 'The philosopher', name: 'Abu Yusuf Yaqub ibn Ishaq al-Kindi', role: 'Early Islamic philosopher and polymath in Baghdad',
      bio: 'Worked in 9th-century Baghdad linked with the House of Wisdom (Bayt al-Hikma), writing on philosophy, logic, optics, music, mathematics, medicine and cryptography while engaging with translated Greek texts.'
    },
    tagline: 'Truth is welcome from wherever it comes, including the ancients.',
    science: {
      title: 'History lens',
      text: 'Al-Kindi (c. 801–873 CE) is often called the "Philosopher of the Arabs" in later tradition. Historians note his role in adapting Greek philosophical and scientific works into Arabic and framing philosophy as compatible with reasoned inquiry rather than opposed to it.',
      evidence: [
        'On First Philosophy (Fi al-Falsafah al-Ula) and treatises on optics, intellect and time',
        '9th-century Abbasid Baghdad translation and scholarly milieu',
        'Many original Arabic works survive in manuscripts and Latin translations'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Al-Kindi held that truth discovered through sound reason does not conflict with revealed scripture, and examined the intellect (aql) and soul as elevated faculties oriented toward ultimate truth.',
      source: 'Al-Kindi, On First Philosophy and On the Intellect'
    },
    timeTaken: { label: 'From translated Greek texts to Arabic philosophy', text: 'Helped establish philosophical vocabulary and rational inquiry in Arabic, paving the way for Al-Farabi and Ibn Sina.' },
    thoughtShift: { from: 'Treating foreign ancient texts with suspicion', to: 'Welcoming truth from any source and building philosophical inquiry in Arabic' },
    visual: { scene: 'An Abbasid scholar at a low desk with manuscripts, astrolabe and warm lamplight', palette: ['#c8962e', '#4a7a82', '#f3e2b5'], caption: 'Translation, Reason and Inquiry' },
    teachings: [
      'Appreciating truth from prior thinkers regardless of origin while testing claims by reason',
      'Relationship between philosophical inquiry, intellect (aql) and metaphysical first principles',
      'Broad engagement across optics, mathematics, medicine and natural phenomena'
    ],
    works: [
      'On First Philosophy (Fi al-Falsafah al-Ula)',
      'Treatises on the Intellect, Optics (De Aspectibus) and time/finitude'
    ],
    connections: ['CARD-74', 'CARD-78', 'CARD-90']
  },
  {
    id: 'CARD-90', ring: 4, key: 'al-farabi', status: 'full',
    name: 'Al-Farabi', subtitle: 'Logic, classification of sciences and the virtuous city',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 870 to 950 CE (dates estimated)', ya: 1116, fromYa: 1156, toYa: 1076 },
    character: {
      heading: 'The philosopher', name: 'Abu Nasr Muhammad al-Farabi', role: 'Logician, political philosopher and music theorist',
      bio: 'Known as the "Second Teacher" (after Aristotle) in Islamic philosophy, he studied and wrote in Baghdad and later in Aleppo/Damascus on logic, language, metaphysics, music and political community.'
    },
    tagline: 'Reason, harmony and civic order shape a flourishing city.',
    science: {
      title: 'History lens',
      text: 'Al-Farabi (c. 870–950 CE) wrote influential commentaries on Aristotle\'s logic, a major classification of the sciences (Ihsa al-Ulum), and a detailed treatise on music theory. Historians credit him with deepening the integration of Aristotelian logic and Neoplatonic metaphysics in Arabic thought.',
      evidence: [
        'Principles of the Opinions of the People of the Virtuous City (Al-Madina al-Fadila)',
        'Enumeration of the Sciences (Ihsa al-Ulum) and Grand Book of Music (Kitab al-Musiqa al-Kabir)',
        'Commentaries on Aristotelian logic and categories'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Al-Farabi\'s vision, human perfection involves active intellect, moral wisdom and a well-ordered community where leadership guides citizens toward genuine well-being.',
      source: 'Al-Farabi, Al-Madina al-Fadila and Attainment of Happiness'
    },
    timeTaken: { label: 'From early Arabic logic to systematic political philosophy', text: 'Shaped later Islamic philosophers—including Ibn Sina and Ibn Rushd—as well as medieval classifications of knowledge.' },
    thoughtShift: { from: 'Viewing politics or logic in isolation', to: 'Connecting logic, psychology, cosmology and civic virtue in one framework' },
    visual: { scene: 'A quiet courtyard garden with an oud resting beside books and geometric notes', palette: ['#5a6e8a', '#c8962e', '#eef3f0'], caption: 'Logic, Harmony and the Virtuous City' },
    teachings: [
      'Classification of sciences and rigorous study of logic and demonstrative proof',
      'Structure of the "virtuous city" (al-madina al-fadila) and moral leadership',
      'Intellect, imagination and harmony in music and human soul'
    ],
    works: [
      'Al-Madina al-Fadila (The Virtuous City)',
      'Enumeration of the Sciences (Ihsa al-Ulum)',
      'Grand Book of Music (Kitab al-Musiqa al-Kabir)'
    ],
    connections: ['CARD-73', 'CARD-74', 'CARD-78', 'CARD-89', 'CARD-91']
  },
  {
    id: 'CARD-91', ring: 4, key: 'al-biruni', status: 'full',
    name: 'Al-Biruni', subtitle: 'Kitab al-Hind, comparative study and empirical method',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '973 to 1048 CE', ya: 1015, fromYa: 1053, toYa: 978 },
    character: {
      heading: 'The philosopher', name: 'Abu Rayhan Muhammad ibn Ahmad al-Biruni', role: 'Polymath, astronomer, geographer and comparative scholar',
      bio: 'Born in Khwarazm (Central Asia), he worked across courts in Central Asia and Ghazni, making major contributions to astronomy, geodesy, mechanics and comparative study of India.'
    },
    tagline: 'Observe carefully, measure directly and study traditions on their own terms.',
    science: {
      title: 'History lens',
      text: 'Al-Biruni (973–1048 CE) is noted by historians of science for careful measurement, critical evaluation of sources and cross-cultural observation. In his Kitab al-Hind (c. 1030 CE), he learned Sanskrit and studied Indian astronomy, mathematics, calendar systems and philosophical/religious texts directly from sources and scholars.',
      evidence: [
        'Tahqiq ma li-l-Hind (Kitab al-Hind), c. 1030 CE',
        'Al-Qanun al-Mas\'udi (astronomical canon) and geodesy/earth-radius measurements',
        'Extensive correspondence with Ibn Sina on natural philosophy and physics'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Al-Biruni approached Indian traditions with scholarly care—distinguishing educated/philosophical views from popular customs—while holding his own monotheistic worldview and awe at the order of nature.',
      source: 'Al-Biruni, Preface and chapters of Kitab al-Hind'
    },
    timeTaken: { label: 'From courtly science to cross-cultural scholarship', text: 'Produced a landmark comparative study of South Asian learning and left lasting astronomical and mathematical treatises.' },
    thoughtShift: { from: 'Relying on second-hand rumors about foreign cultures', to: 'Direct linguistic study, source comparison and empirical measurement' },
    visual: { scene: 'A brass astrolabe and open manuscript on a stone table overlooking desert hills at dawn', palette: ['#4a7a82', '#c8962e', '#f4e4b8'], caption: 'Kitab al-Hind and Empirical Study' },
    teachings: [
      'Careful observation, measurement and testing accounts against evidence',
      'Studying another tradition through original texts and fair comparison rather than caricature',
      'Astronomy, geography, timekeeping and natural philosophy'
    ],
    works: [
      'Kitab al-Hind (Researches on India, c. 1030 CE)',
      'Al-Qanun al-Mas\'udi and The Remaining Signs of Past Centuries (Athar al-Baqiya)'
    ],
    connections: ['CARD-52', 'CARD-90', 'CARD-92']
  },
  {
    id: 'CARD-92', ring: 4, key: 'ibn-sina', status: 'full',
    name: 'Ibn Sina', subtitle: 'Avicenna: soul, existence, logic and medicine',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '980 to 1037 CE', ya: 1018, fromYa: 1046, toYa: 989 },
    character: {
      heading: 'The philosopher', name: 'Abu Ali al-Husayn ibn Abd Allah ibn Sina (Avicenna)', role: 'Persian philosopher and physician',
      bio: 'Born near Bukhara, he mastered medicine and philosophy early and wrote monumental works synthesizing logic, metaphysics, psychology and medical science across Persian and Arabic courts.'
    },
    tagline: 'Distinguish essence from existence and examine the soul\'s awareness.',
    science: {
      title: 'History lens',
      text: 'Ibn Sina (980–1037 CE) authored two vast encyclopedic works—The Book of Healing (Kitab al-Shifa) on philosophy/science and The Canon of Medicine (Al-Qanun fi al-Tibb)—which remained major reference texts in the Islamic world and Europe for centuries.',
      evidence: [
        'Kitab al-Shifa (The Book of Healing: logic, natural science, mathematics, metaphysics)',
        'Al-Qanun fi al-Tibb (The Canon of Medicine)',
        'Autobiography preserved through his student Al-Juzjani'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In his famous "Floating Man" thought experiment and psychology, Ibn Sina argues for the distinct, non-physical nature of the rational soul\'s self-awareness and explores intellect and spiritual ascent.',
      source: 'Ibn Sina, Kitab al-Shifa (De Anima / Psychology) and Remarks and Admonitions'
    },
    timeTaken: { label: 'From early prodigy to centuries-long influence', text: 'Reshaped Islamic metaphysics and medicine, sparking intense debates (such as Al-Ghazali and Ibn Rushd) and influencing medieval European thought.' },
    thoughtShift: { from: 'Treating existence and essence as undifferentiated', to: 'Distinguishing essence (mahiyya) and existence (wujud), with a systematic psychology of self-awareness' },
    visual: { scene: 'A quiet library room with medical flasks, scrolls and warm candlelit shadows', palette: ['#b8602a', '#5a6e8a', '#f2e3b9'], caption: 'Soul, Metaphysics and Medicine' },
    teachings: [
      'Distinction between essence (what a thing is) and existence (that it is), and necessary vs. contingent existence',
      'Psychology of the soul, internal senses and the "Floating Man" argument for self-awareness',
      'Systematic clinical and theoretical medicine in the Canon'
    ],
    works: [
      'Kitab al-Shifa (The Book of Healing)',
      'Al-Qanun fi al-Tibb (The Canon of Medicine)',
      'Al-Isharat wa-l-Tanbihat (Remarks and Admonitions)'
    ],
    connections: ['CARD-74', 'CARD-90', 'CARD-91']
  },
  {
    id: 'CARD-93', ring: 5, key: 'ramanuja', status: 'full',
    name: 'Ramanuja', subtitle: 'Vishishtadvaita Vedanta and devotional grace',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'Tradition c. 1017 to 1137 CE (dates debated)', ya: 949, fromYa: 1009, toYa: 889 },
    character: {
      heading: 'The philosopher', name: 'Ramanujacharya', role: 'Acharya of Vishishtadvaita Vedanta',
      bio: 'South Indian philosopher and theologian of the Sri Vaishnava tradition, remembered for systematic commentaries on Vedanta and a devotional path centered on Narayana/Vishnu.'
    },
    tagline: 'Brahman is supreme reality, organically related to soul and world.',
    science: {
      title: 'History lens',
      text: 'Sri Vaishnava tradition places Ramanuja around 1017–1137 CE, though some modern scholars note debate over exact lifespan dates and textual layers. His major Sanskrit works—including the Sri Bhashya on the Brahma Sutras and the Vedarthasamgraha—argued carefully against pure non-dualist illusionism while engaging Nyaya, Mimamsa and Advaita.',
      evidence: [
        'Sri Bhashya (commentary on the Brahma Sutras) and Vedarthasamgraha',
        'Engagement with Bodhayana Vritti, Upanishads, Bhagavad Gita and Alvar devotional hymns',
        'Sri Vaishnava temple and monastic (matha) tradition'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Vishishtadvaita teaches qualified non-duality: Brahman is the one supreme reality, while individual souls (chit) and the material world (achit) form an inseparable, real body/attribute of Brahman, approached through devotion (bhakti) and surrender (prapatti).',
      source: 'Ramanuja, Sri Bhashya and Vedarthasamgraha; Sri Vaishnava parampara'
    },
    timeTaken: { label: 'From Alvar poetry and Upanishads to Vishishtadvaita', text: 'Synthesized Tamil Alvar bhakti heritage with Sanskrit Vedanta philosophy, shaping Vaishnava thought across centuries.' },
    thoughtShift: { from: 'Viewing the changing world as mere illusion over an impersonal absolute', to: 'Seeing real souls and world as inseparably rooted in a personal supreme Brahman' },
    visual: { scene: 'A South Indian temple courtyard at dawn with carved stone pillars and warm saffron light', palette: ['#d9a441', '#5a7a3a', '#f6e6c0'], caption: 'Vishishtadvaita and Devotion' },
    teachings: [
      'Vishishtadvaita: non-duality qualified by real attributes/modes (chit, achit and Ishvara)',
      'Bhakti (loving devotion) and prapatti (self-surrender) alongside knowledge and action',
      'Critique of extreme illusionism and defense of the reality of experience and liberation'
    ],
    works: [
      'Sri Bhashya (Brahma Sutra commentary)',
      'Vedarthasamgraha and Bhagavad Gita Bhashya'
    ],
    connections: ['CARD-56', 'CARD-66', 'CARD-99']
  },
  {
    id: 'CARD-94', ring: 5, key: 'al-ghazali', status: 'full',
    name: 'Al-Ghazali', subtitle: 'Reasoning, limits of rationalism and Sufi inwardness',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1058 to 1111 CE', ya: 941, fromYa: 968, toYa: 915 },
    character: {
      heading: 'The philosopher', name: 'Abu Hamid Muhammad ibn Muhammad al-Ghazali', role: 'Jurist, theologian, philosopher and Sufi writer',
      bio: 'Born in Tus (Khorasan), taught at the Nizamiyya madrasa in Baghdad before stepping away into inward spiritual discipline, writing influential works on philosophy, ethics, law and Sufi experience.'
    },
    tagline: 'Test the limits of pure reason and seek direct inward realization.',
    science: {
      title: 'History lens',
      text: 'Al-Ghazali (1058–1111 CE) wrote The Incoherence of the Philosophers (Tahafut al-Falasifah), critically examining twenty metaphysical and physical claims made by Arabic Aristotelians like Ibn Sina, while also writing clear expositions of logic and philosophy. Historians note he used logical method itself to critique overreaching claims of pure deduction.',
      evidence: [
        'Tahafut al-Falasifah (The Incoherence of the Philosophers) and Maqasid al-Falasifah',
        'Ihya Ulum al-Din (The Revival of the Religious Sciences) and Deliverance from Error (Al-Munqidh min al-Dalal)',
        'Later critical reply by Ibn Rushd (Tahafut al-Tahafut)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In his spiritual autobiography and the Ihya, Al-Ghazali describes moving from intellectual disputation toward direct experiential tasting (dhawq) and purification of the heart in Sufi practice.',
      source: 'Al-Ghazali, Al-Munqidh min al-Dalal and Ihya Ulum al-Din'
    },
    timeTaken: { label: 'From academic prestige to inward Sufi synthesis', text: 'His crisis and writing reshaped Islamic theology, ethics and Sufism, prompting major philosophical replies in Andalusia.' },
    thoughtShift: { from: 'Assuming abstract syllogisms alone settle ultimate truths', to: 'Probing limits of pure reason and uniting disciplined ethics with inward experience' },
    visual: { scene: 'A quiet courtyard fountain in Khorasan at dusk with a book resting on a wooden stand', palette: ['#4a7a82', '#c8962e', '#eef3f0'], caption: 'Reason and Inward Experience' },
    teachings: [
      'Critical scrutiny of philosophical claims on eternity of the world, divine knowledge and causality',
      'Use of sound logic alongside ethical and spiritual discipline',
      'Inward purification of the heart and direct experiential knowledge (dhawq)'
    ],
    works: [
      'Tahafut al-Falasifah (The Incoherence of the Philosophers)',
      'Ihya Ulum al-Din (The Revival of the Religious Sciences)',
      'Al-Munqidh min al-Dalal (Deliverance from Error)'
    ],
    connections: ['CARD-90', 'CARD-92', 'CARD-96']
  },
  {
    id: 'CARD-95', ring: 5, key: 'jayadeva', status: 'full',
    name: 'Jayadeva', subtitle: 'Gita Govinda and Sanskrit lyric poetry from Odisha',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 12th century CE (Odisha)', ya: 876, fromYa: 926, toYa: 826 },
    character: {
      heading: 'The philosopher', name: 'Jayadeva Goswami', role: '12th-century Sanskrit poet-philosopher linked with Odisha',
      bio: 'Composer of the Gita Govinda, a lyrical Sanskrit poem-drama centered on the longing, separation and union of Radha and Krishna, deeply woven into Jagannatha and Odia cultural life.'
    },
    tagline: 'Devotional longing and poetry expressed through rhythm and raga.',
    science: {
      title: 'History lens',
      text: 'Scholars generally place Jayadeva in the 12th century CE (contemporary with late Sena/Ganga era cultural currents). Regional traditions connect him with Kenduli/Odisha and Puri\'s Jagannatha temple liturgy, where his songs (ashtapadis) were sung and danced.',
      evidence: [
        'The Gita Govinda (twelve cantos of twenty-four ashtapadi songs set to raga and tala)',
        'Historical/literary placement in the 12th century CE',
        'Performance tradition in Odissi dance and temple music'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Vaishnava and Odia devotional tradition, the intimate yearning between Radha and Krishna embodies the soul\'s longing, separation (viraha) and union with the divine beloved.',
      source: 'Jayadeva, Gita Govinda; Odia and Vaishnava performance tradition'
    },
    timeTaken: { label: 'From Sanskrit lyric verse to enduring temple and dance heritage', text: 'Became a landmark of Sanskrit devotional poetry and shaped Odia music, dance and Vaishnava aesthetics.' },
    thoughtShift: { from: 'Formal courtly ornament alone', to: 'Lyrical ashtapadis uniting musical metre, erotic-devotional longing and aesthetic rasa' },
    visual: { scene: 'Lush riverbank trees at twilight with a palm-leaf manuscript and gentle lamp glow', palette: ['#6b8f4e', '#d9a441', '#f6e6c0'], caption: 'Gita Govinda and Devotional Lyric' },
    teachings: [
      'Expression of longing, separation (viraha) and reunion in devotional aesthetics',
      'Integration of poetic imagery with musical raga and rhythmic tala',
      'Influence on later bhakti and Odia cultural expression'
    ],
    works: [
      'Gita Govinda (twelve cantos, ashtapadis)'
    ],
    connections: ['CARD-93', 'CARD-102', 'CARD-103']
  },
  {
    id: 'CARD-96', ring: 5, key: 'ibn-rushd', status: 'full',
    name: 'Ibn Rushd', subtitle: 'Averroes: commentaries on Aristotle and harmony of reason and law',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1126 to 1198 CE', ya: 864, fromYa: 900, toYa: 828 },
    character: {
      heading: 'The philosopher', name: 'Abu al-Walid Muhammad ibn Ahmad ibn Rushd (Averroes)', role: 'Andalusian philosopher, jurist and physician',
      bio: 'Born in Cordoba (al-Andalus), served as a judge (qadi) and physician while writing extensive commentaries on Aristotle and defending philosophical inquiry.'
    },
    tagline: 'Careful commentary on Aristotle and harmony between reason and scripture.',
    science: {
      title: 'History lens',
      text: 'Ibn Rushd (1126–1198 CE) wrote long, intermediate and short commentaries on nearly all of Aristotle\'s surviving works (except Politics, which he approached via Plato\'s Republic). Translated into Latin and Hebrew, his commentaries ("the Commentator") deeply shaped medieval European and Jewish philosophy.',
      evidence: [
        'Commentaries on Aristotle\'s Physics, Metaphysics, De Anima, Nicomachean Ethics and logic',
        'Fasl al-Maqal (The Decisive Treatise) and Tahafut al-Tahafut (The Incoherence of the Incoherence)',
        'Latin and Hebrew translation corpus in medieval Europe'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Fasl al-Maqal, Ibn Rushd argues that genuine demonstrative truth reached by philosophy cannot contradict true scriptural meaning when each is understood according to its proper method and audience.',
      source: 'Ibn Rushd, Fasl al-Maqal (The Decisive Treatise)'
    },
    timeTaken: { label: 'From Cordoba scholarship to medieval European debate', text: 'His Aristotelian commentaries and replies to Al-Ghazali fueled centuries of philosophical discussion across the Mediterranean and Europe.' },
    thoughtShift: { from: 'Treating philosophy and religious law as inherently opposed', to: 'Arguing for their harmony while distinguishing demonstrative, dialectical and rhetorical methods' },
    visual: { scene: 'An Andalusian courtyard with arches, olive shade and open philosophical manuscripts', palette: ['#5a6e8a', '#c8962e', '#f2e3b9'], caption: 'Aristotelian Commentary and Reason' },
    teachings: [
      'Close textual reading and commentary on Aristotle\'s logic, physics, soul and metaphysics',
      'Harmony of demonstrative philosophy and scriptural interpretation (Fasl al-Maqal)',
      'Critical reply to Al-Ghazali\'s critique of philosophers (Tahafut al-Tahafut)'
    ],
    works: [
      'Long, Middle and Short Commentaries on Aristotle',
      'Fasl al-Maqal (The Decisive Treatise) and Tahafut al-Tahafut'
    ],
    connections: ['CARD-74', 'CARD-92', 'CARD-94', 'CARD-97']
  },
  {
    id: 'CARD-97', ring: 5, key: 'basava', status: 'full',
    name: 'Basava', subtitle: 'Lingayat/Sharana movement, Vachanas and social equality',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 1131 to 1167 CE (dates estimated)', ya: 877, fromYa: 895, toYa: 859 },
    character: {
      heading: 'The philosopher', name: 'Basavanna (Basava)', role: '12th-century Kannada philosopher, reformer and Vachana poet',
      bio: 'Active in Kalyana (Karnataka), he led a reformist movement emphasizing direct devotion to Ishtalinga, equality across caste and gender, honest work (kayaka) and sharing (dasoha) in Kannada Vachanas.'
    },
    tagline: 'Work is worship (kayaka); all are equal in devotion.',
    science: {
      title: 'History lens',
      text: 'Historians generally place Basava in the 12th century CE (c. 1131–1167 CE), during the Kalachuri period in Kalyana. His teachings survive mainly in Kannada Vachana literature—short, direct prose-poems composed by him and fellow sharanas—recorded and preserved in later collections.',
      evidence: [
        'Kannada Vachana poetry and sharana movement records (including Anubhava Mantapa tradition)',
        '12th-century Kalyana historical context in Karnataka',
        'Later hagiographies (such as Basava Purana) written centuries after him'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Lingayat/Sharana tradition, personal devotion to Shiva/Kudalasangamadeva centered on the Ishtalinga transcends rigid birth hierarchies, uniting inner sincerity with honest labor and community sharing.',
      source: 'Basava\'s Kannada Vachanas; Lingayat/Sharana tradition'
    },
    timeTaken: { label: 'From 12th-century Vachanas to an enduring social-spiritual path', text: 'Used accessible Kannada poetry to voice egalitarian ethics and direct devotion, shaping Lingayat community life.' },
    thoughtShift: { from: 'Rigid birth hierarchy and purely external ritual', to: 'Equality in devotion, honest work as service (kayaka) and direct inner candor' },
    visual: { scene: 'A quiet dawn by a river meeting point with simple stone steps and a small lamp', palette: ['#b8602a', '#6b8f4e', '#f4e4b8'], caption: 'Vachanas, Kayaka and Equality' },
    teachings: [
      'Equality across caste and gender in the community of sharanas',
      'Kayaka: honest, dedicated work as an expression of spiritual sincerity',
      'Dasoha: sharing and service to the community; direct, unpretentious speech in Vachanas'
    ],
    works: [
      'Kannada Vachanas attributed to Basavanna',
      'Associated sharana Vachana corpus and later Lingayat texts'
    ],
    connections: ['CARD-93', 'CARD-99', 'CARD-100']
  },
  {
    id: 'CARD-98', ring: 5, key: 'aquinas', status: 'full',
    name: 'Aquinas', subtitle: 'Scholastic synthesis of faith and Aristotelian reason',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1225 to 1274 CE', ya: 776, fromYa: 801, toYa: 752 },
    character: {
      heading: 'The philosopher', name: 'Thomas Aquinas', role: 'Dominican friar and medieval scholastic philosopher-theologian',
      bio: 'Born near Aquino in Italy, studied at Naples and Paris and taught across Europe, building a systematic synthesis of Christian theology with newly recovered Aristotelian philosophy.'
    },
    tagline: 'Grace does not destroy nature, but fulfills and orders it.',
    science: {
      title: 'History lens',
      text: 'Thomas Aquinas (1225–1274 CE) wrote prolifically in structured scholastic disputation—most famously the Summa Theologiae and Summa contra Gentiles. Historians see him as a pivotal medieval figure who integrated Aristotle\'s metaphysics, psychology and ethics into Latin Christian thought.',
      evidence: [
        'Summa Theologiae and Summa contra Gentiles',
        'Commentaries on Aristotle\'s Metaphysics, Physics, De Anima and Nicomachean Ethics',
        '13th-century university and Dominican scholastic records'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Thomistic tradition, natural reason can investigate created order, virtues and natural law, while revelation and grace open truths beyond unaided human reason.',
      source: 'Thomas Aquinas, Summa Theologiae (Prima Pars and Secunda Pars)'
    },
    timeTaken: { label: 'From 13th-century disputations to a structured scholastic system', text: 'His clear, orderly question-and-reply method became foundational to Catholic theology and later neo-scholastic philosophy.' },
    thoughtShift: { from: 'Treating Aristotle\'s newly translated works with alarm', to: 'Integrating Aristotelian reason, natural law and virtue ethics within a structured synthesis' },
    visual: { scene: 'A quiet cloister library with Gothic stone arches and an open parchment folio', palette: ['#5a6e8a', '#c8962e', '#eef3f0'], caption: 'Faith, Reason and Scholastic Order' },
    teachings: [
      'Harmony and distinction between natural reason and revealed faith',
      'Act and potency, essence and existence, and natural law ethics',
      'Cardinal and theological virtues ordered toward human fulfillment'
    ],
    works: [
      'Summa Theologiae and Summa contra Gentiles',
      'Commentaries on Aristotle and De Ente et Essentia'
    ],
    connections: ['CARD-74', 'CARD-79', 'CARD-96']
  },
  {
    id: 'CARD-99', ring: 5, key: 'madhvacharya', status: 'full',
    name: 'Madhvacharya', subtitle: 'Dvaita Vedanta and fivefold real distinction',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 1238 to 1317 CE (dates estimated)', ya: 748, fromYa: 788, toYa: 709 },
    character: {
      heading: 'The philosopher', name: 'Madhvacharya (Anandatirtha)', role: 'Founder of Dvaita (Tattvavada) Vedanta',
      bio: 'Born near Udupi in Karnataka, he established the Krishna matha in Udupi and wrote commentaries arguing for real distinction (bheda) between God (Vishnu/Narayana), individual souls and the world.'
    },
    tagline: 'Real distinctions stand among supreme reality, souls and world.',
    science: {
      title: 'History lens',
      text: 'Tradition dates Madhva roughly to c. 1238–1317 CE, with some scholarly discussion around exact years. He authored thirty-seven works (Sarvamula) offering dualist (Dvaita) readings of the Brahma Sutras, Upanishads and Bhagavad Gita, while critiquing Advaita non-duality.',
      evidence: [
        'Sarvamula corpus, including Brahma Sutra Bhashya, Anuvyakhyana and Gita Bhashya',
        'Establishment of the Udupi matha and Ashtamatha tradition',
        'Active philosophical debate with Advaita and Vishishtadvaita schools'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Dvaita (Tattvavada) tradition, supreme reality (Vishnu/Narayana) is independently real (svatantra), while souls and the physical world are real yet dependent (paratantra), and devotion/grace leads to liberation.',
      source: 'Madhvacharya, Sarvamula texts; Udupi Vaishnava tradition'
    },
    timeTaken: { label: 'From 13th-century Udupi teachings to a major Vedanta school', text: 'Established a lasting dualist Vedanta school in South India with strong devotional and logical commentaries.' },
    thoughtShift: { from: 'Treating difference (bheda) as mere appearance', to: 'Affirming real, enduring distinction (pancha-bheda) and dependent reality of souls and world' },
    visual: { scene: 'A coastal temple pond in Udupi at sunrise with calm water and warm stone steps', palette: ['#c8962e', '#4a7a82', '#f3e2b5'], caption: 'Dvaita Vedanta and Real Distinction' },
    teachings: [
      'Dvaita / Tattvavada: real distinction between independent supreme reality and dependent souls/matter',
      'Pancha-bheda (fivefold distinction among God, individual souls and inanimate matter)',
      'Bhakti (devotion) and divine grace as central to liberation'
    ],
    works: [
      'Sarvamula (37 works), including Brahma Sutra Bhashya and Anuvyakhyana',
      'Bhagavad Gita Bhashya and Mahabharata Tatparya Nirnaya'
    ],
    connections: ['CARD-56', 'CARD-66', 'CARD-93']
  },
  {
    id: 'CARD-100', ring: 5, key: 'sarala-dasa', status: 'full',
    name: 'Sarala Dasa', subtitle: 'Adikabi of Odia literature and the Odia Mahabharata',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 15th century CE (Odisha)', ya: 576, fromYa: 626, toYa: 526 },
    character: {
      heading: 'The philosopher', name: 'Sarala Dasa (Siddheshwara Parida)', role: '15th-century Odia poet-philosopher',
      bio: 'Born in the Jhankada region of Odisha (present-day Jagatsinghpur district), he composed the Odia Mahabharata, Vilanka Ramayana and Chandi Purana in everyday spoken Odia rather than courtly Sanskrit.'
    },
    tagline: 'Bringing epic wisdom and moral reflection into the people\'s own tongue.',
    science: {
      title: 'History lens',
      text: 'Historians place Sarala Dasa in the 15th century CE, during the reign of Gajapati king Kapilendra Deva. His Odia Mahabharata is not a literal word-for-word translation of Vyasa\'s Sanskrit epic, but a creative retelling weaving Odisha\'s geography, folk memory, social observation and Jagannatha-centered synthesis.',
      evidence: [
        'Odia Mahabharata, Vilanka Ramayana and Chandi Purana preserved on palm-leaf manuscripts',
        'Internal historical references to 15th-century Gajapati Odisha under Kapilendra Deva',
        'Landmark role in establishing Odia literary prose and dandi vritta verse'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Odia literary and spiritual tradition, Sarala Dasa is revered as Adikabi (the first great poet), inspired by Goddess Sarala of Jhankada, who saw Lord Jagannatha as the unifying heart of Shaiva, Shakta and Vaishnava devotion.',
      source: 'Sarala Mahabharata; Odia literary tradition'
    },
    timeTaken: { label: 'From Sanskrit monopoly to vernacular epic', text: 'Opened epic philosophy and storytelling to ordinary Odia households, paving the way for the Panchasakha generation.' },
    thoughtShift: { from: 'Sacred epics restricted to Sanskrit scholars', to: 'Expressing dharma, devotion and social insight in living Odia' },
    visual: { scene: 'A rural poet writing with an iron stylus on palm leaves beneath a banyan tree in Odisha', palette: ['#c8962e', '#5a7a3a', '#f3e2b5'], caption: 'Adikabi Sarala Dasa and Odia Mahabharata' },
    teachings: [
      'Accessibility of wisdom and ethical reflection in the vernacular Odia language',
      'Synthesis of Shaiva, Shakta and Vaishnava strands around Jagannatha consciousness',
      'Grounded observation of village life, dharma and human character'
    ],
    works: [
      'Odia Mahabharata',
      'Vilanka Ramayana and Chandi Purana'
    ],
    connections: ['CARD-95', 'CARD-104']
  },
  {
    id: 'CARD-101', ring: 5, key: 'kabir', status: 'full',
    name: 'Kabir', subtitle: 'Nirguna bhakti, direct truth and critique of empty ritual',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 15th century CE (dates debated)', ya: 546, fromYa: 628, toYa: 508 },
    character: {
      heading: 'The philosopher', name: 'Kabir', role: '15th-century weaver-poet and nirguna sant',
      bio: 'Lived and worked as a weaver (julaha) in Varanasi (Kashi), composing sharp, memorable couplets (dohas/sakhis) and songs questioning external orthodoxy in both Hindu and Islamic practice.'
    },
    tagline: 'Seek the formless truth within, beyond outward labels and ritual.',
    science: {
      title: 'History lens',
      text: 'Historians place Kabir in the 15th century CE (traditional dates vary widely, such as 1398–1518 or c. 1440–1518 CE). Because his verses circulated orally before being written down in collections like the Bijak, the Adi Granth (Guru Granth Sahib) and Rajasthani Panchvani manuscripts, scholars distinguish earliest attested strata from later attributed poems.',
      evidence: [
        'Early manuscript traditions: Bijak, Guru Granth Sahib (Adi Granth) and Panchvani collections',
        '15th-century Varanasi textile-weaver historical setting',
        'Debated birth and death years across literary and sectarian records'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In the Sant and Kabirpanthi traditions, Kabir points to direct inward realization of the formless (nirguna) Ram/Satya—beyond sectarian pride, caste division or mechanical ritual.',
      source: 'Kabir Bijak; Guru Granth Sahib (Salok and Shabad of Kabir)'
    },
    timeTaken: { label: 'From oral verses in Kashi to enduring Sant literature', text: 'His pithy dohas traveled across North India and became central to Sant, Sikh and Kabirpanthi traditions.' },
    thoughtShift: { from: 'Equating spirituality with caste status or external ritual', to: 'Direct inward truth (nirguna bhakti), honesty and fearless self-inquiry' },
    visual: { scene: 'A weaver at a wooden handloom in Varanasi with morning sunlight streaming across thread', palette: ['#b8602a', '#c8962e', '#f2e3b9'], caption: 'Nirguna Bhakti and Direct Truth' },
    teachings: [
      'Nirguna bhakti: devotion to the formless, indwelling truth beyond sectarian labels',
      'Sharp critique of caste arrogance, hypocrisy and empty external ritual',
      'Simplicity, honest livelihood and awareness of impermanence'
    ],
    works: [
      'Kabir Bijak',
      'Verses preserved in the Guru Granth Sahib and Rajasthani Panchvani collections'
    ],
    connections: ['CARD-97', 'CARD-102']
  },
  {
    id: 'CARD-102', ring: 5, key: 'guru-nanak', status: 'full',
    name: 'Guru Nanak', subtitle: 'Ek Onkar, truthful living and selfless service (seva)',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1469 to 1539 CE', ya: 522, fromYa: 557, toYa: 487 },
    character: {
      heading: 'The philosopher', name: 'Guru Nanak Dev Ji', role: 'Founder of Sikhism and first Sikh Guru',
      bio: 'Born in Talwandi (Nankana Sahib), traveled widely across South Asia and beyond, and established Kartarpur as a community rooted in shared labor, community kitchen (langar) and devotion to One Creator.'
    },
    tagline: 'One universal truth (Ek Onkar), honest work and selfless service.',
    science: {
      title: 'History lens',
      text: 'Guru Nanak\'s life (1469–1539 CE) is anchored in early Sikh sources and his own hymns (bani), preserved in the Guru Granth Sahib (compiled in 1604 CE by Guru Arjan Dev). Historians highlight his founding of Kartarpur and institutionalization of sangat (congregation) and langar (free communal meal) challenging caste and gender barriers.',
      evidence: [
        'Hymns of Guru Nanak (including Japji Sahib) preserved in the Guru Granth Sahib',
        'Historical founding of Kartarpur and early Janamsakhi biographical traditions',
        'Institutional practices of sangat and langar'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Sikh tradition, Guru Nanak\'s Mul Mantar ("Ek Onkar...") proclaims one timeless, fearless, formless Creator realized through remembrance of the Divine Name (Naam Japna), honest livelihood (Kirat Karni) and sharing with others (Vand Chhakna).',
      source: 'Guru Granth Sahib (Japji Sahib / Mul Mantar)'
    },
    timeTaken: { label: 'From Kartarpur community to a global tradition', text: 'Guided a succession of ten Gurus and a living scriptural tradition centered on equality, service and devotion.' },
    thoughtShift: { from: 'Renouncing society or dividing people by birth', to: 'Household spirituality built on Ek Onkar, honest work, equality and seva' },
    visual: { scene: 'Golden fields beside a river at Kartarpur at dawn with people sharing a simple meal together', palette: ['#d9a441', '#4a7a82', '#f6e6c0'], caption: 'Ek Onkar, Truthful Living and Seva' },
    teachings: [
      'Ek Onkar: unity of the One Creator beyond sectarian division',
      'Three pillars: Naam Japna (meditative remembrance), Kirat Karni (honest work) and Vand Chhakna (sharing/seva)',
      'Equality of all human beings regardless of caste, creed or gender'
    ],
    works: [
      'Japji Sahib, Asa di Var, Sidh Gosht and 974 hymns in the Guru Granth Sahib'
    ],
    connections: ['CARD-97', 'CARD-101', 'CARD-103']
  },
  {
    id: 'CARD-103', ring: 5, key: 'chaitanya', status: 'full',
    name: 'Chaitanya', subtitle: 'Gaudiya Vaishnavism, congregational sankirtan and Puri',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1486 to 1534 CE (Puri)', ya: 516, fromYa: 540, toYa: 492 },
    character: {
      heading: 'The philosopher', name: 'Sri Chaitanya Mahaprabhu (Vishvambhara Mishra)', role: 'Vaishnava saint-philosopher and inspirer of Gaudiya Vaishnavism',
      bio: 'Born in Nabadwip (Bengal), became a Sanskrit scholar before embracing ecstatic Krishna devotion, spending his later years in Puri (Odisha) where he interacted closely with the Panchasakha.'
    },
    tagline: 'Collective chanting of the Divine Name opens devotion to everyone.',
    science: {
      title: 'History lens',
      text: 'Historians date Chaitanya to 1486–1534 CE, with his later decades centered in Puri under Gajapati Prataparudra Deva. He left only eight Sanskrit verses (Shikshashtakam) directly attributed to him, while his disciples—the Six Goswamis of Vrindavan and biographers like Krishnadasa Kaviraja—systematized Gaudiya Vaishnava philosophy.',
      evidence: [
        'Shikshashtakam (eight Sanskrit verses) and early biographies (Chaitanya Charitamrita, Chaitanya Bhagavata)',
        'Historical presence in Puri (16th-century Odisha) and Bengal',
        'Philosophical systematization by Rupa and Jiva Goswami (Achintya Bheda Abheda)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Gaudiya Vaishnava tradition, Chaitanya taught congregational chanting (naam sankirtan) accessible to all without restriction, framed philosophically as Achintya Bheda Abheda (inconceivable simultaneous oneness and difference between soul and Supreme).',
      source: 'Shikshashtakam; Chaitanya Charitamrita'
    },
    timeTaken: { label: 'From Nabadwip and Puri kirtan to a major Vaishnava school', text: 'Transformed eastern Indian devotional culture and deeply shaped Bengal and Odisha\'s spiritual life.' },
    thoughtShift: { from: 'Restricting sacred mantra and devotion to narrow circles', to: 'Public, inclusive naam sankirtan and loving devotion (prema bhakti)' },
    visual: { scene: 'Devotees singing together by lamp-lit temple steps in Puri with ocean breeze at dusk', palette: ['#d9a441', '#b8602a', '#f6e6c0'], caption: 'Naam Sankirtan and Bhakti in Puri' },
    teachings: [
      'Naam sankirtan: collective chanting of divine names open to all people',
      'Humility, tolerance and selfless love (Shikshashtakam)',
      'Achintya Bheda Abheda: simultaneous oneness and difference developed by his school'
    ],
    works: [
      'Shikshashtakam (eight Sanskrit verses)',
      'Teachings preserved in Chaitanya Charitamrita and works of the Vrindavan Goswamis'
    ],
    connections: ['CARD-95', 'CARD-99', 'CARD-104']
  },
  {
    id: 'CARD-104', ring: 5, key: 'panchasakha', status: 'full',
    name: 'Panchasakha', subtitle: 'Five poet-philosophers of 16th-century Odisha and Jagannatha consciousness',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 16th century CE (Odisha)', ya: 476, fromYa: 526, toYa: 426 },
    character: {
      heading: 'The philosopher', name: 'Panchasakha (Balarama Dasa, Jagannatha Dasa, Bhakta Kabi Achyutananda Das, Yashovanta Dasa, Ananta Dasa)', role: '16th-century Odia saint-philosophers and social reformers',
      bio: 'Five close spiritual companions in 16th-century Odisha who brought the Bhagavata, Ramayana, Pinda-Brahmanda yoga and Jagannatha philosophy directly into Odia for ordinary people.'
    },
    tagline: 'The cosmos mirrors the body (Pinda-Brahmanda), and Jagannatha belongs to all.',
    science: {
      title: 'History lens',
      text: 'Historians place the Panchasakha—Balarama Dasa, Jagannatha Dasa, Bhakta Kabi Achyutananda Das, Yashovanta Dasa and Ananta Dasa—in 16th-century Odisha (around the era of Gajapati Prataparudra Deva and Chaitanya\'s stay in Puri). Their palm-leaf texts democratized sacred knowledge in Odia and critiqued caste exclusion.',
      evidence: [
        'Jagannatha Dasa\'s Odia Bhagabata and Balarama Dasa\'s Jagamohana Ramayana and Lakshmi Purana',
        'Bhakta Kabi Achyutananda Das\'s Sunya Samhita, Haribansha and Malika texts',
        '16th-century Puri and coastal Odisha literary and historical records'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Odia spiritual tradition, the Panchasakha united Vaishnava bhakti with Nath/Buddhist-echoing Shunyata (void-consciousness), Pinda-Brahmanda (microcosm-macrocosm correspondence) and devotion to Lord Jagannatha as the universal non-sectarian center.',
      source: 'Odia Bhagabata; Sunya Samhita by Bhakta Kabi Achyutananda Das; Lakshmi Purana'
    },
    timeTaken: { label: 'From Sanskrit scripture to Odia household philosophy', text: 'Made the Odia Bhagabata and Panchasakha literature the moral and philosophical backbone of Odisha\'s villages for five centuries.' },
    thoughtShift: { from: 'Gatekeeping scriptures and temples by birth', to: 'Universal access in Odia, Pinda-Brahmanda unity and Jagannatha-centered equality' },
    visual: { scene: 'Five palm-leaf scholars seated beneath a sacred banyan tree near Puri with manuscripts and earthen lamps', palette: ['#c8962e', '#5a7a3a', '#f3e2b5'], caption: 'Panchasakha of Odisha' },
    teachings: [
      'Pinda-Brahmanda: the human body mirrors the cosmic order and time cycles',
      'Shunya-Purusha and Nirakara devotion integrated with Lord Jagannatha',
      'Social equality, dignity of all castes/women (as in Lakshmi Purana) and scripture in everyday Odia'
    ],
    works: [
      'Odia Bhagabata (Jagannatha Dasa)',
      'Jagamohana Ramayana and Lakshmi Purana (Balarama Dasa)',
      'Sunya Samhita and Saptakhanda Haribansha (Bhakta Kabi Achyutananda Das)',
      'Premabhakti Brahmagita (Yashovanta Dasa) and Hetu Udaya Bhagabata (Ananta Dasa)'
    ],
    connections: ['CARD-95', 'CARD-100', 'CARD-103']
  },
  {
    id: 'CARD-105', ring: 5, key: 'bacon', status: 'full',
    name: 'Bacon', subtitle: 'Empirical induction, experiment and scientific method',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1561 to 1626 CE', ya: 432, fromYa: 465, toYa: 400 },
    character: {
      heading: 'The philosopher', name: 'Francis Bacon', role: 'English philosopher, statesman and pioneer of empirical method',
      bio: 'Served as Lord Chancellor of England while writing Novum Organum and The Advancement of Learning, urging systematic observation, experiment and inductive reasoning over unexamined dogma.'
    },
    tagline: 'Test nature through careful observation and disciplined induction.',
    science: {
      title: 'History lens',
      text: 'Francis Bacon (1561–1626 CE) did not discover major physical laws himself, but articulated a program for collaborative empirical inquiry and inductive method in Novum Organum (1620) and New Atlantis (1626), directly inspiring the founding ethos of the Royal Society of London.',
      evidence: [
        'Novum Organum (1620) and The Advancement of Learning (1605)',
        'Analysis of the four "Idols of the Mind" (Tribe, Cave, Marketplace, Theatre)',
        'Influence on 17th-century Royal Society experimental philosophy'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Bacon distinguished the study of God\'s word (scripture) from the study of God\'s works (nature), viewing disciplined inquiry into nature and relief of human hardship as a responsible calling.',
      source: 'Francis Bacon, The Advancement of Learning and Novum Organum'
    },
    timeTaken: { label: 'From scholastic syllogisms to experimental institutions', text: 'Shifted natural philosophy toward organized observation, tables of evidence and shared scientific societies.' },
    thoughtShift: { from: 'Relying solely on inherited authority and deductive syllogisms', to: 'Systematic experiment, inductive tables and guarding against mental biases ("Idols")' },
    visual: { scene: 'An early modern study table with glass lenses, botanical notes and open ledger by a window', palette: ['#5a6e8a', '#c8962e', '#eef3f0'], caption: 'Experiment and Inductive Method' },
    teachings: [
      'Inductive reasoning grounded in systematic observation and controlled experiment',
      'Identifying cognitive biases ("Idols of the Tribe, Cave, Marketplace and Theatre")',
      'Knowledge applied practically for human benefit and shared inquiry'
    ],
    works: [
      'Novum Organum (1620)',
      'The Advancement of Learning (1605) and New Atlantis (1626)'
    ],
    connections: ['CARD-74', 'CARD-106']
  },
  {
    id: 'CARD-106', ring: 5, key: 'descartes', status: 'full',
    name: 'Descartes', subtitle: 'Methodic doubt, rationalism and mind-body inquiry',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1596 to 1650 CE', ya: 403, fromYa: 430, toYa: 376 },
    character: {
      heading: 'The philosopher', name: 'Rene Descartes', role: 'French philosopher, mathematician and scientist',
      bio: 'Born in La Haye en Touraine and active in the Dutch Republic, he linked algebra and geometry (analytic geometry) and sought clear, certain foundations for knowledge through methodical doubt.'
    },
    tagline: 'Doubt what can be doubted until a clear, certain ground stands.',
    science: {
      title: 'History lens',
      text: 'Rene Descartes (1596–1650 CE) published Discourse on the Method (1637) with essays on geometry, optics and meteorology, followed by Meditations on First Philosophy (1641) and Principles of Philosophy (1644). Historians note his key role in early modern rationalism and analytic geometry, while also pointing to ongoing debate over his substance dualism and mechanistic physics.',
      evidence: [
        'Discourse on the Method (1637) and Meditations on First Philosophy (1641)',
        'Development of coordinate/analytic geometry linking algebra and curves',
        '17th-century correspondence and debates with Gassendi, Hobbes and Princess Elisabeth'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In the Meditations, turning away from sensory illusion toward clear and distinct perception leads to the immediate certainty of thinking existence ("I think, therefore I am" / Cogito) and reflection on mind and God.',
      source: 'Descartes, Discourse on the Method and Meditations on First Philosophy'
    },
    timeTaken: { label: 'From scholastic doubt to early modern rationalism', text: 'Reframed epistemology around systematic doubt, clear and distinct ideas, and a mechanistic view of physical matter.' },
    thoughtShift: { from: 'Relying on inherited authority and sensory appearances', to: 'Methodic doubt, clear and distinct reason, and mind-body distinction' },
    visual: { scene: 'A quiet study room with a candle, geometric diagrams and an open book at night', palette: ['#5a6e8a', '#c8962e', '#eef3f0'], caption: 'Methodic Doubt and Reason' },
    teachings: [
      'Methodic doubt and the certainty of the thinking self (Cogito)',
      'Clarity and distinctness as hallmarks of sound knowledge',
      'Distinction between thinking substance (mind) and extended substance (matter)'
    ],
    works: [
      'Discourse on the Method (1637), Meditations on First Philosophy (1641) and Principles of Philosophy (1644)'
    ],
    connections: ['CARD-105', 'CARD-107', 'CARD-108']
  },
  {
    id: 'CARD-107', ring: 5, key: 'spinoza', status: 'full',
    name: 'Spinoza', subtitle: 'One substance, nature/God and rational ethics',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1632 to 1677 CE', ya: 372, fromYa: 394, toYa: 349 },
    character: {
      heading: 'The philosopher', name: 'Baruch (Benedictus) de Spinoza', role: 'Dutch-Portuguese rationalist philosopher and lens grinder',
      bio: 'Lived quietly in the Dutch Republic grinding optical lenses, excommunicated from his Amsterdam synagogue in 1656, and composed the Ethics in geometric order.'
    },
    tagline: 'One infinite substance—God or Nature (Deus sive Natura)—and peace of mind.',
    science: {
      title: 'History lens',
      text: 'Baruch Spinoza (1632–1677 CE) wrote the Theological-Political Treatise (1670) and completed the Ethics, published posthumously in 1677. Historians note how his monism, critique of superstition and early biblical criticism challenged orthodoxies of his era and later inspired Romantic and modern philosophers.',
      evidence: [
        'Ethics, Demonstrated in Geometrical Order (published posthumously, 1677)',
        'Theological-Political Treatise (Tractatus Theologico-Politicus, 1670)',
        '17th-century Dutch archival records and correspondence'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Spinoza identifies infinite substance as "Deus sive Natura" (God or Nature), viewing human bondage as driven by passive emotions and freedom/blessedness as arising from intuitive understanding and intellectual love of nature/God.',
      source: 'Spinoza, Ethics (Parts I, IV and V)'
    },
    timeTaken: { label: 'From Cartesian dualism to unified substance', text: 'Replaced separate mind and matter substances with infinite attributes of one reality and an ethics of rational serenity.' },
    thoughtShift: { from: 'Multiple independent substances and anthropomorphic deity', to: 'One infinite substance (Deus sive Natura) and freedom through understanding' },
    visual: { scene: 'Optical lenses on a wooden workbench beside a window with calm northern light', palette: ['#4a7a82', '#c8962e', '#f3e2b5'], caption: 'One Substance and Rational Peace' },
    teachings: [
      'Substance monism: one infinite substance expressed through attributes such as thought and extension',
      'Deus sive Natura (God or Nature) and deterministic causal order',
      'Moving from passive bondage of emotions to active reason and intuitive insight'
    ],
    works: [
      'Ethics (1677), Theological-Political Treatise (1670) and Treatise on the Emendation of the Intellect'
    ],
    connections: ['CARD-106', 'CARD-108', 'CARD-110']
  },
  {
    id: 'CARD-108', ring: 5, key: 'kant', status: 'full',
    name: 'Kant', subtitle: 'Critique of reason, boundaries of knowledge and duty',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1724 to 1804 CE', ya: 262, fromYa: 302, toYa: 222 },
    character: {
      heading: 'The philosopher', name: 'Immanuel Kant', role: 'Konigsberg philosopher of critical idealism and deontological ethics',
      bio: 'Spent his entire life in Konigsberg (East Prussia), awakening from "dogmatic slumber" to examine how the mind structures experience, what reason can know, and how moral duty is grounded.'
    },
    tagline: 'Examine the limits of reason so knowledge and morality stand clearly.',
    science: {
      title: 'History lens',
      text: 'Immanuel Kant (1724–1804 CE) authored the three Critiques—Critique of Pure Reason (1781/1787), Critique of Practical Reason (1788) and Critique of Judgment (1790). Historians view his critical philosophy as a major watershed bridging rationalism and empiricism and shaping German idealism and modern philosophy.',
      evidence: [
        'Critique of Pure Reason (1781, 2nd ed. 1787), Critique of Practical Reason (1788) and Critique of Judgment (1790)',
        'Groundwork of the Metaphysics of Morals (1785) and Toward Perpetual Peace (1795)',
        'University of Konigsberg lectures and published works'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Kant drew a boundary between appearances (phenomena) shaped by human forms of intuition and categories, and things-in-themselves (noumena), treating moral law, freedom and practical faith as essential to human dignity.',
      source: 'Kant, Critique of Pure Reason and Critique of Practical Reason'
    },
    timeTaken: { label: 'From pre-critical essays to the Critical turn', text: 'Reoriented metaphysics around the conditions of human cognition and formulated duty-based (categorical imperative) ethics.' },
    thoughtShift: { from: 'Assuming mind passively mirrors an unmediated world', to: 'Showing how mind structures phenomena, distinguishing phenomena from noumena, and grounding duty in practical reason' },
    visual: { scene: 'A quiet study desk in Konigsberg with open books, inkwell and pale morning light', palette: ['#5a6e8a', '#8a5a3a', '#eef3f0'], caption: 'Limits of Reason and Moral Duty' },
    teachings: [
      'Phenomena (appearances structured by space, time and categories) vs. noumena (things-in-themselves)',
      'Synthetic a priori knowledge and critique of speculative metaphysical overreach',
      'Categorical imperative: acting only on maxims one could will as universal law and treating humanity as an end'
    ],
    works: [
      'Critique of Pure Reason (1781/1787), Groundwork of the Metaphysics of Morals (1785), Critique of Practical Reason (1788) and Critique of Judgment (1790)'
    ],
    connections: ['CARD-106', 'CARD-107', 'CARD-110', 'CARD-113']
  },
  {
    id: 'CARD-109', ring: 5, key: 'ram-mohan-roy', status: 'full',
    name: 'Ram Mohan Roy', subtitle: 'Social reform, monotheism and modern Indian dialogue',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1772 to 1833 CE', ya: 223, fromYa: 254, toYa: 193 },
    character: {
      heading: 'The philosopher', name: 'Raja Ram Mohan Roy', role: '18th–19th-century Indian social, religious and educational reformer',
      bio: 'Born in Radhanagar (Bengal), studied Sanskrit, Persian, Arabic and English, translated Upanishads, founded Brahmo Sabha (1828), and campaigned against sati and rigid social practices.'
    },
    tagline: 'Reasoned reform, human dignity and universal truth across traditions.',
    science: {
      title: 'History lens',
      text: 'Ram Mohan Roy (1772–1833 CE) is widely studied by historians as a key figure of early modern Indian reform and public debate. He engaged with colonial administration, press freedom, modern scientific/English education alongside Sanskrit learning, and legislative reform such as the abolition of sati (1829), dying in Bristol in 1833.',
      evidence: [
        'Translations and commentaries on principal Upanishads and Tuhfat-ul-Muwahhiddin (1803–1804)',
        'Founding of the Atmiya Sabha and Brahmo Sabha (1828)',
        '19th-century Bengal public tracts, memorials and Bristol historical records (d. 1833)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Drawing on Upanishadic monotheism and ethical universalism, Roy emphasized worship of the one supreme reality without idolatrous ritualism and called for humane social ethics.',
      source: 'Upanishadic tracts of Ram Mohan Roy; Brahmo Sabha covenant (1828)'
    },
    timeTaken: { label: 'From multilingual scholarship to modern Indian reform', text: 'Bridged classical Indian texts, Islamic/Persian learning and modern civic/educational debates in 19th-century India.' },
    thoughtShift: { from: 'Unquestioned customs like sati or narrow ritualism', to: 'Reasoned social reform, women\'s dignity, modern education and monotheistic universalism' },
    visual: { scene: 'A 19th-century Bengal veranda at dawn with Sanskrit and English manuscripts and ink on a low table', palette: ['#c8962e', '#4a7a82', '#f4e4b8'], caption: 'Reform, Reason and Universalism' },
    teachings: [
      'Social reform including opposition to sati and advocacy for women\'s rights and dignity',
      'Modern education combining scientific and rational inquiry with Indian heritage',
      'Monotheistic devotion and respect across religious traditions'
    ],
    works: [
      'Tuhfat-ul-Muwahhiddin (1803–1804), Upanishad translations and polemical/reform tracts',
      'Founding of Brahmo Sabha (1828)'
    ],
    connections: ['CARD-56', 'CARD-111', 'CARD-114']
  },
  {
    id: 'CARD-110', ring: 5, key: 'schopenhauer', status: 'full',
    name: 'Schopenhauer', subtitle: 'Will, representation and resonance with the Upanishads',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1788 to 1860 CE', ya: 202, fromYa: 238, toYa: 166 },
    character: {
      heading: 'The philosopher', name: 'Arthur Schopenhauer', role: 'German philosopher of the Will and aesthetic/ethical quietude',
      bio: 'Born in Danzig and active mainly in Berlin and Frankfurt, he wrote The World as Will and Representation and famously engaged with translated Upanishads and Buddhist themes.'
    },
    tagline: 'Behind the veil of representation moves blind striving (Will); art and compassion bring stillness.',
    science: {
      title: 'History lens',
      text: 'Arthur Schopenhauer (1788–1860 CE) published The World as Will and Representation in late 1818 (dated 1819) and expanded it in 1844. After decades of neglect, his work gained wide reception from the 1850s onward, influencing Nietzsche, Wagner, Freud and later Western thought, while historians note his selective reading of Indian texts via early translations like Anquetil-Duperron\'s Oupnek\'hat.',
      evidence: [
        'The World as Will and Representation (1819 / 1844) and Parerga and Paralipomena (1851)',
        'Schopenhauer\'s documented reading of Oupnek\'hat (Persian-to-Latin Upanishads) and early Buddhist scholarship',
        'Influence on 19th- and 20th-century European philosophy and psychology'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Schopenhauer saw a parallel between his critique of restless desire/striving ("Will") and Upanishadic/Buddhist insight into detachment, compassion and quietening of egoistic craving.',
      source: 'Schopenhauer, The World as Will and Representation (Vols. 1–2)'
    },
    timeTaken: { label: 'From post-Kantian idealism to an emphasis on Will', text: 'Shifted focus from pure rationalist or Hegelian systems toward blind striving, suffering, aesthetic contemplation and compassion.' },
    thoughtShift: { from: 'Treating pure intellect or historical progress as primary', to: 'Seeing blind Will behind phenomena and finding relief in art, compassion and renunciation' },
    visual: { scene: 'A quiet room in Frankfurt with a sleeping dog, books and soft afternoon light', palette: ['#5a6e8a', '#8a5a3a', '#f2e3b9'], caption: 'Will, Compassion and Upanishadic Echo' },
    teachings: [
      'The world as "representation" (idea) and inner striving ("Will")',
      'Suffering tied to restless desire and relief through aesthetic contemplation, compassion and ascetic quietude',
      'Notable engagement with Upanishadic and Buddhist ideas in 19th-century Europe'
    ],
    works: [
      'The World as Will and Representation (1819, expanded 1844)',
      'On the Fourfold Root of the Principle of Sufficient Reason and Parerga and Paralipomena (1851)'
    ],
    connections: ['CARD-48', 'CARD-56', 'CARD-108', 'CARD-113']
  },
  {
    id: 'CARD-111', ring: 5, key: 'dayananda-saraswati', status: 'full',
    name: 'Dayananda Saraswati', subtitle: 'Arya Samaj and "Back to the Vedas"',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1824 to 1883 CE', ya: 172, fromYa: 202, toYa: 143 },
    character: {
      heading: 'The philosopher', name: 'Maharshi Dayananda Saraswati (Mulashankar Tiwari)', role: '19th-century Vedic scholar, reformer and founder of Arya Samaj',
      bio: 'Born in Tankara (Gujarat), became a wandering ascetic in search of immortal truth, studied under Swami Virjananda in Mathura, and founded the Arya Samaj in 1875 advocating Vedic authority, monotheism and social reform.'
    },
    tagline: 'Return to the Vedas, reject superstition and uplift society through education.',
    science: {
      title: 'History lens',
      text: 'Dayananda Saraswati (1824–1883 CE) founded the Arya Samaj in Bombay in 1875 and wrote Satyarth Prakash (The Light of Truth). Historians note his strong impact on 19th-century North and West Indian education (such as DAV institutions), social reform against child marriage and caste rigidity, and vigorous religious debates.',
      evidence: [
        'Satyarth Prakash (1875) and Rigvedadi Bhashya Bhumika',
        'Founding of the Arya Samaj in 1875 and expansion of schools/gurukuls',
        '19th-century Indian historical and reform records (d. 1883 in Ajmer)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Arya Samaj tradition holds the Vedas as supreme authority, teaches worship of one formless God (Om) and karma/reincarnation, and urges shedding later accretions and idolatrous practices.',
      source: 'Dayananda Saraswati, Satyarth Prakash; Arya Samaj principles'
    },
    timeTaken: { label: 'From ascetic quest to an organized reform movement', text: 'Built a nationwide movement combining Vedic revivalism with modern schooling and social reform.' },
    thoughtShift: { from: 'Relying on later sectarian customs and birth hierarchy', to: 'Calling "Back to the Vedas," monotheistic worship, Vedic schooling and social reform' },
    visual: { scene: 'A sunlit courtyard with a sacred havan fire, open Vedic texts and young students', palette: ['#b8602a', '#c8962e', '#f4e4b8'], caption: 'Back to the Vedas and Arya Samaj' },
    teachings: [
      '"Back to the Vedas" as the foundational source of truth and dharma',
      'Monotheistic devotion to one supreme reality (Om) and law of karma',
      'Social reform: women\'s education, opposition to child marriage and caste discrimination by birth'
    ],
    works: [
      'Satyarth Prakash (The Light of Truth, 1875)',
      'Rigvedadi Bhashya Bhumika and Vedic commentaries'
    ],
    connections: ['CARD-54', 'CARD-109', 'CARD-114']
  },
  {
    id: 'CARD-112', ring: 5, key: 'ramakrishna', status: 'full',
    name: 'Ramakrishna', subtitle: 'Direct spiritual realization and harmony of paths',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1836 to 1886 CE', ya: 165, fromYa: 190, toYa: 140 },
    character: {
      heading: 'The philosopher', name: 'Sri Ramakrishna Paramahamsa (Gadadhar Chattopadhyay)', role: '19th-century mystic and teacher at Dakshineswar',
      bio: 'Served as a temple priest at Dakshineswar near Kolkata, practiced intense sadhana across Hindu, Tantric, Vaishnava, Advaita and other spiritual paths, and taught through vivid everyday parables.'
    },
    tagline: 'As many faiths and paths, so many ways to realize the One truth.',
    science: {
      title: 'History lens',
      text: 'Ramakrishna (1836–1886 CE) wrote no books himself; his conversations and parables were recorded in Bengali by Mahendranath Gupta in Sri Sri Ramakrishna Kathamrita (The Gospel of Sri Ramakrishna). Historians note his profound influence on Swami Vivekananda and modern Indian spirituality.',
      evidence: [
        'Sri Sri Ramakrishna Kathamrita (recorded by Mahendranath Gupta)',
        '19th-century Dakshineswar and Kolkata historical records (1836–1886)',
        'Founding of the Ramakrishna Math and Mission by his disciples after his passing'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Ramakrishna tradition, diverse spiritual disciplines and faiths are seen as genuine paths leading toward direct realization of the Divine ("Jato mat, tato path"—as many views/paths, so many ways).',
      source: 'Sri Sri Ramakrishna Kathamrita; Ramakrishna tradition'
    },
    timeTaken: { label: 'From Dakshineswar parables to a global spiritual movement', text: 'His direct, experiential teachings inspired Vivekananda and shaped modern Vedantic pluralism.' },
    thoughtShift: { from: 'Bookish debate or narrow exclusivity among paths', to: 'Direct inner realization and recognizing truth across diverse spiritual paths' },
    visual: { scene: 'The Hooghly river bank at Dakshineswar at dusk with temple spires and warm lamp light', palette: ['#d9a441', '#4a7a82', '#f6e6c0'], caption: 'Direct Experience and Harmony of Paths' },
    teachings: [
      'Direct realization of truth beyond mere intellectual argument',
      'Harmony of spiritual paths ("Jato mat, tato path")',
      'Pure love, detachment from ego and seeing the Divine in beings'
    ],
    works: [
      'Did not write books himself',
      'Sri Sri Ramakrishna Kathamrita (The Gospel of Sri Ramakrishna)'
    ],
    connections: ['CARD-66', 'CARD-109', 'CARD-114']
  },
  {
    id: 'CARD-113', ring: 5, key: 'nietzsche', status: 'full',
    name: 'Nietzsche', subtitle: 'Revaluation of values, will to power and self-overcoming',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1844 to 1900 CE', ya: 154, fromYa: 182, toYa: 126 },
    character: {
      heading: 'The philosopher', name: 'Friedrich Nietzsche', role: '19th-century German philologist and philosopher',
      bio: 'Appointed professor of classical philology at Basel at age 24 before ill health led him to resign and write aphoristic, polemical works questioning inherited moral, cultural and metaphysical assumptions.'
    },
    tagline: 'Question inherited values and create life-affirming meaning through self-overcoming.',
    science: {
      title: 'History lens',
      text: 'Friedrich Nietzsche (1844–1900 CE) produced major works including The Birth of Tragedy, Thus Spoke Zarathustra, Beyond Good and Evil and On the Genealogy of Morality before a mental collapse in 1889. Historians distinguish his actual texts from later distortions and examine his wide impact on existentialism, psychology and cultural critique.',
      evidence: [
        'Thus Spoke Zarathustra, Beyond Good and Evil and On the Genealogy of Morality',
        'Classical philology training and 19th-century European philosophical context',
        'Editorial history of his notebooks and published books'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'While critical of traditional dogmas, Nietzsche\'s themes of self-overcoming, amor fati (love of fate) and creative vitality echo an intense existential struggle for authentic inner strength.',
      source: 'Nietzsche, Thus Spoke Zarathustra and The Gay Science'
    },
    timeTaken: { label: 'From classical philology to radical cultural critique', text: 'Challenged conventional Western morality and metaphysics in aphoristic prose, resonating across 20th-century philosophy and literature.' },
    thoughtShift: { from: 'Taking inherited moral tables and fixed truths for granted', to: 'Genealogical critique of values, will to power, eternal recurrence and self-overcoming' },
    visual: { scene: 'High alpine mountain trails at sunrise with crisp light and rugged stone', palette: ['#5a6e8a', '#b8602a', '#eef3f0'], caption: 'Revaluation of Values and Self-Overcoming' },
    teachings: [
      'Revaluation of all values and genealogical inquiry into how moral concepts arise',
      'Will to power, self-overcoming and affirming life (amor fati)',
      'Critique of herd conformity and encouragement of creative individuality'
    ],
    works: [
      'The Birth of Tragedy (1872), Thus Spoke Zarathustra (1883–1885), Beyond Good and Evil (1886) and On the Genealogy of Morality (1887)'
    ],
    connections: ['CARD-69', 'CARD-108', 'CARD-110']
  },
  {
    id: 'CARD-114', ring: 5, key: 'vivekananda', status: 'full',
    name: 'Vivekananda', subtitle: 'Practical Vedanta, service to humanity and global dialogue',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1863 to 1902 CE', ya: 145, fromYa: 163, toYa: 124 },
    character: {
      heading: 'The philosopher', name: 'Swami Vivekananda (Narendranath Datta)', role: 'Vedanta philosopher, monk and founder of Ramakrishna Mission',
      bio: 'Chief disciple of Sri Ramakrishna, spoke at the 1893 Parliament of the World\'s Religions in Chicago, and brought Vedantic non-duality into active social service ("Daridra Narayana" / service to humanity) and youth/character building.'
    },
    tagline: 'Awaken inner strength and serve the Divine in every human being.',
    science: {
      title: 'History lens',
      text: 'Swami Vivekananda (1863–1902 CE) traveled across India and between India and the West, delivering lectures compiled as Jnana Yoga, Karma Yoga, Bhakti Yoga and Raja Yoga, and founding the Ramakrishna Mission (1897) for relief, education and service. Historians note his role in shaping modern Vedanta and inspiring Indian self-confidence.',
      evidence: [
        '1893 Parliament of the World\'s Religions addresses and lectures on the four Yogas',
        'Founding of the Ramakrishna Mission (1897) and Belur Math',
        'Complete Works of Swami Vivekananda and historical records (1863–1902)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Practical Vedanta holds that the potential divinity of the soul is realized through self-mastery, fearless inquiry and selfless service to others as worship of the Divine.',
      source: 'Complete Works of Swami Vivekananda (Karma Yoga and Jnana Yoga)'
    },
    timeTaken: { label: 'From Ramakrishna\'s disciple to modern Practical Vedanta', text: 'Translated Advaita and Yoga concepts into accessible modern terms and institutionalized organized seva in India.' },
    thoughtShift: { from: 'Keeping Vedanta confined to seclusion or abstract debate', to: 'Practical Vedanta: uniting inner realization, strength and selfless service to humanity' },
    visual: { scene: 'Calm river waters at Belur Math at sunrise with temple silhouettes and golden light', palette: ['#d9a441', '#4a7a82', '#f6e6c0'], caption: 'Practical Vedanta and Service' },
    teachings: [
      'Practical Vedanta: applying non-dual awareness to everyday courage, ethics and service',
      'Four paths (Karma, Bhakti, Raja and Jnana Yoga) suited to different temperaments',
      'Service to humanity as worship and education/empowerment of the masses'
    ],
    works: [
      'Karma Yoga, Raja Yoga, Bhakti Yoga and Jnana Yoga lectures',
      'Complete Works of Swami Vivekananda'
    ],
    connections: ['CARD-55', 'CARD-66', 'CARD-109', 'CARD-112']
  },
  {
    id: 'CARD-115', ring: 6, key: 'tagore', status: 'full',
    name: 'Tagore', subtitle: 'Humanism, creative freedom and harmony with nature',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1861 to 1941 CE', ya: 125, fromYa: 165, toYa: 85 },
    character: {
      heading: 'The philosopher', name: 'Rabindranath Tagore', role: 'Poet, philosopher, educator and artist from Bengal',
      bio: 'Born in Jorasanko (Kolkata), wrote poetry, essays, songs and plays, founded Santiniketan / Visva-Bharati, and articulated a relational humanism bridging inner freedom, nature and world dialogue.'
    },
    tagline: 'True humanity expands through freedom, creativity and connection with the wider world.',
    science: {
      title: 'History lens',
      text: 'Rabindranath Tagore (1861–1941 CE) became the first non-European Nobel laureate in literature in 1913 (Gitanjali) and established Santiniketan/Visva-Bharati as an experimental learning space. Historians note his nuanced positions on nationalism, colonial education, village reconstruction and his well-documented philosophical exchange with Albert Einstein on truth and human perception.',
      evidence: [
        'Gitanjali, Sadhana, The Religion of Man and essays on nationalism and education',
        'Founding of Santiniketan and Visva-Bharati University',
        'Recorded 1930 conversation between Rabindranath Tagore and Albert Einstein on the nature of reality and truth'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Drawing on Upanishadic and Baul sensibilities, Tagore saw the infinite ("Jibandebata" / Supreme Person) realized not in rigid seclusion, but in living harmony with nature, creativity and love for humanity.',
      source: 'Tagore, Sadhana and The Religion of Man'
    },
    timeTaken: { label: 'From Jorasanko poetry to global cultural philosophy', text: 'Shaped modern Indian aesthetics, alternative education and cross-cultural dialogue across Asia, Europe and the Americas.' },
    thoughtShift: { from: 'Narrow nationalism or mechanical schooling', to: 'Relational humanism, creative expression, harmony with nature and open dialogue across cultures' },
    visual: { scene: 'Shaded trees and open courtyard paths at Santiniketan in soft morning light', palette: ['#6b8f4e', '#c8962e', '#f3e2b5'], caption: 'Humanism, Creativity and Nature' },
    teachings: [
      'Relational humanism: realizing the infinite through human connection, art and freedom',
      'Critique of aggressive nationalism in favor of creative universalism',
      'Holistic education rooted in nature, arts and independent inquiry'
    ],
    works: [
      'Gitanjali, Sadhana (1913), Nationalism (1917) and The Religion of Man (1931)',
      'Songs (Rabindra Sangeet), poems, essays and Visva-Bharati educational works'
    ],
    connections: ['CARD-56', 'CARD-109', 'CARD-114', 'CARD-116']
  },
  {
    id: 'CARD-116', ring: 6, key: 'gandhi', status: 'full',
    name: 'Gandhi', subtitle: 'Satya, ahimsa and satyagraha',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1869 to 1948 CE', ya: 118, fromYa: 157, toYa: 78 },
    character: {
      heading: 'The philosopher', name: 'Mohandas Karamchand Gandhi', role: 'Leader of Indian independence and philosopher of non-violent action',
      bio: 'Born in Porbandar, worked in South Africa before leading mass movements in India, developing satyagraha (truth-force), ahimsa (non-violence), swaraj (self-rule) and constructive village work.'
    },
    tagline: 'Truth and non-violence as both means and ends in life and politics.',
    science: {
      title: 'History lens',
      text: 'M. K. Gandhi (1869–1948 CE) articulated his social and political philosophy in Hind Swaraj (1909) and his autobiography The Story of My Experiments with Truth, and organized non-violent campaigns across South Africa and India. Historians study both the transformative scale of mass mobilization and intense debates over industrialization, caste and political strategy.',
      evidence: [
        'Hind Swaraj (1909) and The Story of My Experiments with Truth',
        'Extensive writings in Indian Opinion, Young India and Harijan',
        '20th-century historical records of South African and Indian movements (1869–1948)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Gandhi rooted ahimsa and satya in ethical and spiritual discipline—drawing on the Bhagavad Gita, Jain and Buddhist non-violence, and moral voices across faiths—insisting that pure ends require pure means.',
      source: 'Gandhi, Hind Swaraj and An Autobiography: The Story of My Experiments with Truth'
    },
    timeTaken: { label: 'From legal practice to experiments in truth and swaraj', text: 'Turned ethical and spiritual principles into organized non-violent resistance and constructive community work.' },
    thoughtShift: { from: 'Treating political power or violent force as the main path to change', to: 'Practicing satya, ahimsa, non-violent satyagraha and unity of means and ends' },
    visual: { scene: 'A simple wooden spinning wheel (charkha) and handwritten notes on a mat in quiet daylight', palette: ['#c8962e', '#6b8f4e', '#f4e4b8'], caption: 'Satya, Ahimsa and Satyagraha' },
    teachings: [
      'Satya (truth) and ahimsa (non-violence) as guiding principles of conduct',
      'Satyagraha: steadfast, non-violent resistance to injustice without hatred',
      'Inseparability of means and ends, swaraj (self-rule) and dignity of labor'
    ],
    works: [
      'Hind Swaraj (1909) and The Story of My Experiments with Truth',
      'Collected Works of Mahatma Gandhi'
    ],
    connections: ['CARD-49', 'CARD-115', 'CARD-120']
  },
  {
    id: 'CARD-117', ring: 6, key: 'sri-aurobindo', status: 'full',
    name: 'Sri Aurobindo', subtitle: 'Integral Yoga and evolutionary consciousness',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1872 to 1950 CE', ya: 115, fromYa: 154, toYa: 76 },
    character: {
      heading: 'The philosopher', name: 'Sri Aurobindo (Aurobindo Ghose)', role: 'Philosopher, yogi, poet and early nationalist thinker',
      bio: 'Educated in England, active in India\'s early independence movement before moving to Puducherry in 1910, where he wrote major works on Integral Yoga, consciousness, culture and human evolution.'
    },
    tagline: 'Consciousness evolves through inner ascent and transformation of life.',
    science: {
      title: 'History lens',
      text: 'Sri Aurobindo (1872–1950 CE) authored The Life Divine, Essays on the Gita, The Synthesis of Yoga and the epic poem Savitri while based in Puducherry. Historians note his transition from early 20th-century political journalism/activism to philosophical and yogic writing.',
      evidence: [
        'The Life Divine, The Synthesis of Yoga, Essays on the Gita and Savitri',
        'Early political writings in Bande Mataram and Karmayogin',
        'Puducherry ashram historical records (1872–1950)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Integral Yoga (Purna Yoga) proposes not rejecting worldly life into mere withdrawal, but integrating mind, vital energy, body and psychic/spiritual awareness toward higher consciousness.',
      source: 'Sri Aurobindo, The Life Divine and The Synthesis of Yoga'
    },
    timeTaken: { label: 'From nationalist writing to Integral Yoga philosophy', text: 'Synthesized Vedic/Upanishadic and Tantric motifs with a modern evolutionary framing of consciousness.' },
    thoughtShift: { from: 'Viewing spiritual realization only as escape from worldly existence', to: 'Integral Yoga: transforming consciousness across inner and outer dimensions of life' },
    visual: { scene: 'Warm morning light entering a quiet verandah in Puducherry with books and calm greenery', palette: ['#d9a441', '#5a7a3a', '#f6e6c0'], caption: 'Integral Yoga and Consciousness' },
    teachings: [
      'Integral Yoga uniting knowledge, devotion, works and inner self-giving',
      'Evolutionary view of matter, life, mind and higher planes of consciousness',
      'Harmony of inner spiritual growth with cultural and social renewal'
    ],
    works: [
      'The Life Divine, The Synthesis of Yoga, Essays on the Gita and Savitri'
    ],
    connections: ['CARD-55', 'CARD-56', 'CARD-115', 'CARD-121']
  },
  {
    id: 'CARD-118', ring: 6, key: 'ramana-maharshi', status: 'full',
    name: 'Ramana Maharshi', subtitle: 'Self-inquiry ("Who am I?") at Arunachala',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1879 to 1950 CE', ya: 108, fromYa: 147, toYa: 76 },
    character: {
      heading: 'The philosopher', name: 'Ramana Maharshi (Venkataraman Iyer)', role: 'Sage of Tiruvannamalai and teacher of vichara (self-inquiry)',
      bio: 'Had a spontaneous awakening of death/self-awareness as a teenager in Madurai, traveled to Tiruvannamalai at the foot of Arunachala hill in 1896, and taught quiet presence and self-inquiry ("Who am I?").'
    },
    tagline: 'Turn attention back to its source and ask: "Who am I?"',
    science: {
      title: 'History lens',
      text: 'Ramana Maharshi (1879–1950 CE) lived at Arunachala in Tiruvannamalai, leaving a modest body of direct teachings (such as Nan Yar? / Who Am I? and Ulladu Narpadu / Forty Verses on Reality) alongside recorded dialogues with visitors. Scholars study his direct non-dual teaching style without institutional sectarianism.',
      evidence: [
        'Nan Yar? (Who Am I?) and Ulladu Narpadu (Forty Verses on Reality)',
        'Recorded dialogues such as Talks with Sri Ramana Maharshi and Day by Day with Bhagavan',
        '20th-century Tiruvannamalai records (1879–1950)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In non-dual inquiry, tracing every arising thought back to its source ("To whom does this thought arise? To me. Who am I?") points toward pure awareness (Atman/Self) beyond ego-identification.',
      source: 'Ramana Maharshi, Nan Yar? (Who Am I?) and Ulladu Narpadu'
    },
    timeTaken: { label: 'From teenage awakening to quiet inquiry at Arunachala', text: 'Distilled non-dual self-inquiry into a direct, stripped-down question practiced by seekers from India and abroad.' },
    thoughtShift: { from: 'Chasing endless outer answers or complex rituals', to: 'Direct self-inquiry (atma-vichara) into the root of the "I"-thought' },
    visual: { scene: 'Arunachala hill at sunrise in soft rose and gold light with a quiet rock ledge', palette: ['#b8602a', '#d9a441', '#f6e6c0'], caption: 'Self-Inquiry: "Who Am I?"' },
    teachings: [
      'Self-inquiry (vichara): tracing thoughts back to their source to ask "Who am I?"',
      'Stillness of mind and letting go of ego-centered identification',
      'Silence and direct presence as central to inner clarity'
    ],
    works: [
      'Nan Yar? (Who Am I?), Ulladu Narpadu (Forty Verses on Reality) and collected verses/dialogues'
    ],
    connections: ['CARD-64', 'CARD-66', 'CARD-117', 'CARD-122']
  },
  {
    id: 'CARD-119', ring: 6, key: 'wittgenstein', status: 'full',
    name: 'Wittgenstein', subtitle: 'Language, meaning in use and limits of expression',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1889 to 1951 CE', ya: 96, fromYa: 137, toYa: 75 },
    character: {
      heading: 'The philosopher', name: 'Ludwig Wittgenstein', role: 'Austrian-British philosopher of logic, language and mind',
      bio: 'Born in Vienna, studied engineering and philosophy at Cambridge, served in World War I, and reshaped 20th-century philosophy twice—first through the Tractatus Logico-Philosophicus and later through Philosophical Investigations.'
    },
    tagline: 'Examine how language works in life, and where words reach their boundary.',
    science: {
      title: 'History lens',
      text: 'Ludwig Wittgenstein (1889–1951 CE) published the Tractatus Logico-Philosophicus (1921/1922) and left behind Philosophical Investigations (published posthumously in 1953) along with extensive notebooks. Historians of philosophy trace his shift from logical atomism/picture theory to "language-games" and "meaning as use" in ordinary life.',
      evidence: [
        'Tractatus Logico-Philosophicus (1921/1922) and Philosophical Investigations (1953)',
        'Cambridge teaching records and extensive Nachlass manuscripts',
        'Major influence on analytic philosophy and philosophy of language'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In the Tractatus, Wittgenstein distinguishes what can be stated clearly in propositions from what "shows itself" or lies beyond factual speech—ethics, aesthetics and mystical wonder—resonating with quiet restraint before the unsayable.',
      source: 'Wittgenstein, Tractatus Logico-Philosophicus (propositions 6.4–7)'
    },
    timeTaken: { label: 'From early logical treatise to later language-games', text: 'Critiqued his own early picture of language in later work, treating philosophical puzzles as entangled uses of words.' },
    thoughtShift: { from: 'Seeking a single hidden logical essence behind all language', to: 'Observing "language-games," "family resemblances" and meaning as use in context' },
    visual: { scene: 'A spare wooden desk in a quiet room with a notebook, fountain pen and overcast light', palette: ['#5a6e8a', '#8a5a3a', '#eef3f0'], caption: 'Language, Use and Boundaries' },
    teachings: [
      'Meaning as use within "language-games" and shared forms of life (later work)',
      'Critique of private-language assumptions and conceptual confusion',
      'Distinction between clear factual statement and ethical/mystical silence (early work)'
    ],
    works: [
      'Tractatus Logico-Philosophicus (1921/1922) and Philosophical Investigations (1953)'
    ],
    connections: ['CARD-62', 'CARD-108', 'CARD-123']
  },
  {
    id: 'CARD-120', ring: 6, key: 'ambedkar', status: 'full',
    name: 'Ambedkar', subtitle: 'Social justice, equality, constitutionalism and Navayana',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1891 to 1956 CE', ya: 102, fromYa: 135, toYa: 70 },
    character: {
      heading: 'The philosopher', name: 'Bhimrao Ramji Ambedkar (Babasaheb)', role: 'Jurist, scholar, social reformer and chief architect of India\'s Constitution',
      bio: 'Overcame severe caste discrimination in childhood, earned doctorates in economics and law at Columbia and London, led anti-caste movements, chaired the Constitution Drafting Committee, and embraced Buddhism in 1956.'
    },
    tagline: 'Liberty, equality and fraternity for every human being without caste hierarchy.',
    science: {
      title: 'History lens',
      text: 'B. R. Ambedkar (1891–1956 CE) wrote foundational critiques of caste and social order—including Annihilation of Caste (1936) and The Buddha and His Dhamma (published posthumously in 1957)—and played a central role in drafting the Constitution of independent India (adopted 1950). Historians study his legal, economic, political and religious thought in depth.',
      evidence: [
        'Annihilation of Caste (1936), The Buddha and His Dhamma (1957) and scholarly economic/legal works',
        'Constituent Assembly debates and drafting of India\'s Constitution',
        '1956 conversion in Nagpur initiating the Navayana Buddhist movement'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Ambedkar\'s Navayana reading of Buddhism, Dhamma centers on ethical compassion (karuna), rational inquiry, human dignity and social equality rather than birth hierarchy or superstition.',
      source: 'B. R. Ambedkar, The Buddha and His Dhamma'
    },
    timeTaken: { label: 'From anti-caste struggle and law to Navayana Buddhism', text: 'Shaped modern Indian constitutionalism, civil rights thought and Dalit/Navayana emancipation.' },
    thoughtShift: { from: 'Accepting hereditary caste hierarchy as natural or sacred', to: 'Insisting on constitutional equality, human dignity, rational inquiry and ethical Dhamma' },
    visual: { scene: 'An open law book and a quiet bodhi leaf resting on a desk in morning light', palette: ['#4a7a82', '#c8962e', '#eef3f0'], caption: 'Equality, Constitution and Dhamma' },
    teachings: [
      'Annihilation of caste and equal rights, dignity and opportunity for all',
      'Constitutional democracy and social/economic equality alongside political rights',
      'Ethical Dhamma emphasizing prajna (wisdom), karuna (compassion) and samata (equality)'
    ],
    works: [
      'Annihilation of Caste (1936), The Problem of the Rupee, Castes in India and The Buddha and His Dhamma (1957)'
    ],
    connections: ['CARD-48', 'CARD-97', 'CARD-116']
  },
  {
    id: 'CARD-121', ring: 6, key: 'radhakrishnan', status: 'full',
    name: 'Radhakrishnan', subtitle: 'Comparative philosophy and modern Indian interpretation',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1888 to 1975 CE', ya: 95, fromYa: 138, toYa: 51 },
    character: {
      heading: 'The philosopher', name: 'Sarvepalli Radhakrishnan', role: 'Philosopher, scholar of comparative religion and statesman',
      bio: 'Taught philosophy across Indian and British universities (including Oxford), wrote widely on Indian philosophy, the Upanishads and the Bhagavad Gita, and served as India\'s first Vice President and second President.'
    },
    tagline: 'Bridge classical Indian thought and global philosophy through dialogue.',
    science: {
      title: 'History lens',
      text: 'S. Radhakrishnan (1888–1975 CE) authored Indian Philosophy (two volumes, 1923/1927), An Idealist View of Life and translations/commentaries on the principal Upanishads and Bhagavad Gita. Historians note his role in presenting Indian philosophical systems to international audiences, while also examining debates over how non-dualist synthesis was framed.',
      evidence: [
        'Indian Philosophy (Vols. 1–2, 1923–1927), An Idealist View of Life (1932) and Bhagavad Gita commentary',
        'Academic chairs in India and at Oxford, and public service in independent India',
        '20th-century philosophical and historical scholarship'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Radhakrishnan emphasized intuitive spiritual experience (anubhava) and an inclusive reading of Vedanta that seeks unity across diverse philosophical and religious traditions.',
      source: 'Radhakrishnan, An Idealist View of Life and Indian Philosophy'
    },
    timeTaken: { label: 'From comparative essays to global academic bridge', text: 'Helped introduce major Indian darshanas into modern university philosophy curricula worldwide.' },
    thoughtShift: { from: 'Treating Indian philosophy as purely ancient or exotic', to: 'Presenting Indian darshanas in systematic comparative dialogue with global thought' },
    visual: { scene: 'A university study room with shelves of philosophy volumes and calm daylight', palette: ['#5a6e8a', '#c8962e', '#f2e3b9'], caption: 'Comparative Philosophy and Dialogue' },
    teachings: [
      'Systematic comparative study of Indian darshanas and Western philosophy',
      'Role of spiritual experience (anubhava) alongside rational inquiry',
      'Cultural dialogue and mutual understanding across traditions'
    ],
    works: [
      'Indian Philosophy (1923, 1927), An Idealist View of Life (1932) and The Principal Upanishads (1953)'
    ],
    connections: ['CARD-56', 'CARD-66', 'CARD-115', 'CARD-117']
  },
  {
    id: 'CARD-122', ring: 6, key: 'krishnamurti', status: 'full',
    name: 'Krishnamurti', subtitle: 'Choiceless awareness and freedom from conditioned thought',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1895 to 1986 CE', ya: 81, fromYa: 131, toYa: 40 },
    character: {
      heading: 'The philosopher', name: 'Jiddu Krishnamurti', role: '20th-century speaker and writer on awareness, conditioning and education',
      bio: 'Born in Madanapalle, associated early with the Theosophical movement before dissolving its formal order around him in 1929, and spent decades speaking worldwide without founding a guru lineage or dogma.'
    },
    tagline: 'Truth is a pathless land; observe conditioning directly without fear.',
    science: {
      title: 'History lens',
      text: 'Jiddu Krishnamurti (1895–1986 CE) delivered thousands of public talks and dialogues across continents—published in books such as Freedom from the Known and The First and Last Freedom—and helped establish schools in India, the UK and the US. Historians note his 1929 dissolution of the Order of the Star as a distinct break from organized religious authority.',
      evidence: [
        '1929 "Truth is a Pathless Land" dissolution statement and decades of recorded talks/dialogues',
        'Freedom from the Known (1969), The First and Last Freedom and Krishnamurti Foundation archives',
        'Founding and inspiration of schools (such as Rishi Valley and Brockwood Park)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Krishnamurti pointed to "choiceless awareness"—watching thought, fear, desire and conditioning as they arise without judgment, authority or borrowed methods.',
      source: 'J. Krishnamurti, Freedom from the Known and Commentaries on Living'
    },
    timeTaken: { label: 'From organized movement to "pathless" inquiry', text: 'Rejected fixed systems, gurus and ideologies, inviting direct observation of the mind in everyday life.' },
    thoughtShift: { from: 'Following an authority, method or belief system toward freedom', to: 'Direct, non-judgmental observation of mental conditioning ("truth is a pathless land")' },
    visual: { scene: 'Open valley grass and distant trees at evening with quiet stillness', palette: ['#6b8f4e', '#4a7a82', '#eef3f0'], caption: 'Choiceless Awareness and Freedom' },
    teachings: [
      'Observation of how thought, memory, fear and conditioning shape perception',
      'Freedom from authority, dogma and inherited psychological patterns',
      'Mindful attention and holistic education free from mere mechanical ambition'
    ],
    works: [
      'Freedom from the Known (1969), The First and Last Freedom (1954) and Commentaries on Living'
    ],
    connections: ['CARD-48', 'CARD-118', 'CARD-119']
  },
  {
    id: 'CARD-123', ring: 6, key: 'popper', status: 'full',
    name: 'Popper', subtitle: 'Falsifiability, critical rationalism and open society',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1902 to 1994 CE', ya: 78, fromYa: 124, toYa: 32 },
    character: {
      heading: 'The philosopher', name: 'Karl Popper', role: 'Austrian-British philosopher of science and political philosophy',
      bio: 'Born in Vienna, taught at Canterbury (New Zealand) and the London School of Economics, and argued that scientific theories advance through bold conjecture and rigorous attempts to test and falsify them rather than final verification.'
    },
    tagline: 'Science grows by bold hypotheses and honest testing against falsification.',
    science: {
      title: 'History lens',
      text: 'Karl Popper (1902–1994 CE) published The Logic of Scientific Discovery (1934, English translation 1959) and The Open Society and Its Enemies (1945). Historians and philosophers of science widely debate falsifiability and demarcation alongside Kuhn and Lakatos, while recognizing Popper\'s major impact on scientific method and democratic critique of dogmatism.',
      evidence: [
        'Logik der Forschung / The Logic of Scientific Discovery (1934 / 1959) and Conjectures and Refutations (1963)',
        'The Open Society and Its Enemies (1945)',
        '20th-century philosophy of science debates and LSE academic records'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Critical rationalism carries an ethical humility: recognizing that human knowledge is fallible invites openness to criticism, peaceful debate and correction rather than claiming absolute certainty.',
      source: 'Karl Popper, Conjectures and Refutations and The Open Society and Its Enemies'
    },
    timeTaken: { label: 'From Vienna debates to critical rationalism', text: 'Proposed falsifiability as a criterion of demarcation for empirical science and defended open institutions against closed dogmas.' },
    thoughtShift: { from: 'Assuming science proves theories true by accumulating confirming instances', to: 'Treating theories as provisional conjectures tested by potential falsification and open criticism' },
    visual: { scene: 'A chalkboard or notebook with a diagram of a hypothesis test on a plain desk in daylight', palette: ['#5a6e8a', '#4a7a82', '#eef3f0'], caption: 'Falsifiability and Critical Inquiry' },
    teachings: [
      'Falsifiability as a demarcation criterion for empirical scientific hypotheses',
      'Fallibilism: human knowledge is provisional and improves through error-elimination',
      'Open society: protecting critical inquiry, peaceful reform and accountability'
    ],
    works: [
      'The Logic of Scientific Discovery (1934/1959), The Open Society and Its Enemies (1945) and Conjectures and Refutations (1963)'
    ],
    connections: ['CARD-105', 'CARD-108', 'CARD-119']
  },
  {
    id: 'CARD-124', ring: 6, key: 'osho', status: 'full',
    name: 'Osho', subtitle: 'Dynamic Meditation, Zorba the Buddha and critique of organized religion',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: '1931 to 1990 CE (dates solid; assessment debated)', ya: 66, fromYa: 95, toYa: 36 },
    character: {
      heading: 'The philosopher', name: 'Osho (Chandra Mohan Jain; earlier Acharya Rajneesh and Bhagwan Shree Rajneesh)', role: '20th-century Indian speaker, meditation teacher and critic of organized orthodoxy',
      bio: 'Born in Kuchwada (Madhya Pradesh), taught philosophy at Jabalpur University before traveling across India speaking on meditation and consciousness, later establishing communes in Pune (India) and Oregon (USA) before passing away in Pune in 1990.'
    },
    tagline: 'Awareness, meditation and celebrating life without rigid dogma.',
    science: {
      title: 'History lens',
      text: 'Chandra Mohan Jain (1931–1990 CE) taught philosophy at Jabalpur University in the 1960s and drew large audiences in India and internationally through recorded discourses transcribed into hundreds of books. Historical records also document the 1981–1985 Rajneeshpuram commune in Oregon, USA: in 1984, senior commune members carried out a bioterrorism salmonella poisoning attack in The Dalles, Oregon, resulting in criminal convictions, and in 1985 Osho pleaded guilty to immigration-related charges under an Alford plea and was deported from the United States before returning to Pune.',
      evidence: [
        'Academic tenure in Jabalpur (1960s), Pune ashram archives and recorded talks (1931–1990)',
        'US federal and Oregon court records regarding the 1984 salmonella incident and 1985 deportation',
        'Published transcriptions covering Gita, Upanishads, Daoism, Zen, Sufism and meditation'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'Osho did not belong to any traditional monastic lineage (parampara) and explicitly rejected organized religion and inherited orthodoxy. Accordingly, this lens reflects his own published discourses and the perspective of his sannyasin followers—centered on active meditation (such as Dynamic Meditation) and "Zorba the Buddha," uniting worldly celebration with meditative witness-consciousness—rather than the voice of a classical tradition.',
      source: 'Osho\'s published discourses (such as From Sex to Superconsciousness and The Book of Secrets); sannyasin movement perspective (non-traditional)'
    },
    timeTaken: { label: 'From university lectures to global meditation communes', text: 'Spoke on ancient Eastern and Western traditions in modern psychological language while sparking lasting controversy over commune governance and anti-institutional stance.' },
    thoughtShift: { from: 'Ascetic world-denial and obedience to organized religious authority', to: 'Meditation as direct witnessing ("Zorba the Buddha") alongside sharp critique of institutional religion' },
    visual: { scene: 'A quiet bamboo grove in Pune at dawn with an empty chair and morning light', palette: ['#b8602a', '#6b8f4e', '#f3e2b5'], caption: 'Meditation and Critique of Orthodoxy' },
    teachings: [
      'Active meditation methods (including Dynamic Meditation) to release tension before stillness',
      '"Zorba the Buddha": integrating enjoyment of life with meditative awareness',
      'Critique of organized religion, priesthood and borrowed belief systems'
    ],
    works: [
      'Transcribed discourse series on the Upanishads, Bhagavad Gita, Dao, Zen and Sufism (including The Book of Secrets)'
    ],
    connections: ['CARD-48', 'CARD-82', 'CARD-122']
  },
  {
    id: 'CARD-125', ring: 4, key: 'abhinavagupta', status: 'full',
    name: 'Abhinavagupta', subtitle: 'Kashmir Shaivism (Trika), Pratabhijna and rasa aesthetics',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 950 to 1020 CE (dates estimated)', ya: 1041, fromYa: 1076, toYa: 1006 },
    character: {
      heading: 'The philosopher', name: 'Abhinavagupta', role: 'Kashmiri philosopher, mystic and aesthetic theorist',
      bio: 'Lived in the Kashmir Valley around the late 10th and early 11th centuries, synthesizing non-dual Shaiva traditions (Trika, Krama, Kaula, Pratyabhijna) while writing landmark commentaries on Indian poetics and dramaturgy.'
    },
    tagline: 'The world is not an illusion to flee, but the vibrant play of pure consciousness.',
    science: {
      title: 'History lens',
      text: 'Historians place Abhinavagupta around c. 950–1020 CE in Kashmir, drawing on internal dates in his writings (such as the completion of Tantraloka and Ishvarapratyabhijnavivritivimarshini). Scholars highlight his dual mastery of non-dual Shaiva metaphysics and Sanskrit literary aesthetics (rasa-dhvani theory).',
      evidence: [
        'Tantraloka, Tantrasara and Ishvarapratyabhijnavimarshini',
        'Abhinavabharati (commentary on Bharata\'s Natyashastra) and Dhvanyalokalocana',
        'Internal colophon dates in early 11th-century Kashmir'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Kashmir Shaiva (Trika/Pratyabhijna) tradition, ultimate reality is dynamic Shiva-Shakti consciousness (Prakasha-Vimarsha), and liberation is self-recognition (pratyabhijna) of one\'s own nature as universal awareness, tasted even through aesthetic wonder (chamatkara).',
      source: 'Abhinavagupta, Tantrasara and Ishvarapratyabhijnavimarshini'
    },
    timeTaken: { label: 'From varied Kashmiri Shaiva streams to a grand synthesis', text: 'United Tantric ritual/meditation, Pratyabhijna philosophy and aesthetic theory into one of India\'s richest non-dual systems.' },
    thoughtShift: { from: 'Viewing the sensory world and art as obstacles to liberation', to: 'Recognizing dynamic consciousness (Shiva-Shakti) within both cosmic manifestation and aesthetic rasa' },
    visual: { scene: 'Snow-rimmed Himalayan peaks reflected in a calm Kashmiri lake at dawn with manuscripts beside a lamp', palette: ['#7a6ab8', '#c8962e', '#f3e2b5'], caption: 'Kashmir Shaivism and Rasa Aesthetics' },
    teachings: [
      'Pratyabhijna: direct recognition of the self as dynamic non-dual consciousness',
      'Unity of illumination (Prakasha) and reflective awareness (Vimarsha)',
      'Aesthetic experience (rasa and shanta-rasa) as a doorway to wonder and stillness'
    ],
    works: [
      'Tantraloka, Tantrasara and Paramarthasara',
      'Ishvarapratyabhijnavimarshini, Abhinavabharati and Dhvanyalokalocana'
    ],
    connections: ['CARD-62', 'CARD-66', 'CARD-95']
  },
  {
    id: 'CARD-126', ring: 5, key: 'jnaneshwar', status: 'full',
    name: 'Jnaneshwar', subtitle: 'Jnaneshwari, Chidvilasa and the Varkari tradition',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 1275 to 1296 CE (dates estimated)', ya: 740, fromYa: 751, toYa: 730 },
    character: {
      heading: 'The philosopher', name: 'Sant Jnaneshwar (Dnyaneshwar)', role: '13th-century Marathi saint-poet and philosopher',
      bio: 'Born near Alandi/Apegaon in Maharashtra, he composed the Jnaneshwari (Bhavartha Dipika)—a poetic Marathi commentary on the Bhagavad Gita—and the philosophical treatise Amrutanubhava in his short life.'
    },
    tagline: 'The whole universe is the joyful radiance of pure consciousness (Chidvilasa).',
    science: {
      title: 'History lens',
      text: 'Historians generally date Jnaneshwar to c. 1275–1296 CE, noting that the Jnaneshwari was completed around 1290 CE in Nevasa during the Yadava period. His use of Marathi ovi verse made complex Vedantic and Yogic ideas accessible outside Sanskrit scholarship and anchored the Varkari movement.',
      evidence: [
        'Jnaneshwari (Bhavartha Dipika, c. 1290 CE) and Amrutanubhava',
        'Abhanga devotional poems and Haripath in Marathi',
        'Historical and literary records of 13th-century Maharashtra and Alandi'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Varkari and Nath-influenced Marathi tradition, Jnaneshwar teaches Chidvilasa—that creation is not a mere mistake or illusion, but the luminous sport of non-dual awareness—uniting Advaita insight with loving devotion to Vitthala.',
      source: 'Sant Jnaneshwar, Jnaneshwari and Amrutanubhava'
    },
    timeTaken: { label: 'From Sanskrit Gita commentary to Marathi Varkari heritage', text: 'Laid the literary and philosophical foundation of Marathi sant poetry and the Pandharpur Varkari pilgrimage tradition.' },
    thoughtShift: { from: 'Restricting Gita philosophy to Sanskrit scholars', to: 'Expressing non-dual wisdom and bhakti in luminous Marathi poetry for all people' },
    visual: { scene: 'A quiet riverbank at Alandi at sunrise with palm-leaf verses and a pair of wooden cymbals', palette: ['#d9a441', '#5a7a3a', '#f6e6c0'], caption: 'Jnaneshwari and Chidvilasa' },
    teachings: [
      'Chidvilasa: the world as the joyful manifestation of non-dual consciousness',
      'Harmony of jnana (non-dual wisdom), yoga and bhakti (devotion)',
      'Universal spiritual dignity expressed in everyday Marathi verse'
    ],
    works: [
      'Jnaneshwari (Bhavartha Dipika, c. 1290 CE), Amrutanubhava, Changdev Pasashti and Haripath'
    ],
    connections: ['CARD-66', 'CARD-100', 'CARD-127']
  },
  {
    id: 'CARD-127', ring: 5, key: 'tukaram', status: 'full',
    name: 'Tukaram', subtitle: 'Varkari Abhangas, moral candor and devotion to Vitthala',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 1608 to 1650 CE (dates estimated)', ya: 397, fromYa: 418, toYa: 376 },
    character: {
      heading: 'The philosopher', name: 'Sant Tukaram', role: '17th-century Marathi Varkari saint-poet',
      bio: 'Born in Dehu near Pune into a grocer/farmer family, he faced famine and personal loss before composing thousands of direct, deeply human Marathi Abhangas centered on Vitthala of Pandharpur.'
    },
    tagline: 'Speak truth without hypocrisy and see the Divine in compassion for all.',
    science: {
      title: 'History lens',
      text: 'Historians place Sant Tukaram around c. 1608–1649/1650 CE in Dehu, Maharashtra. Over four thousand Abhangas attributed to him survive in the Tukaram Gatha, celebrated for colloquial vigor, ethical sharpness against hypocrisy and social exclusion, and enduring oral performance in the Varkari wari pilgrimage.',
      evidence: [
        'Tukaram Gatha (corpus of Marathi Abhangas)',
        '17th-century Dehu and Pandharpur Varkari historical records',
        'Living oral and musical preservation across Maharashtra'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Varkari bhakti tradition, Tukaram teaches that true holiness lies not in outward ascetic show or caste pride, but in compassionate care for the oppressed ("he who calls the afflicted his own, know him to be a true sant") and humble devotion to Vitthala.',
      source: 'Tukaram Gatha (Marathi Abhangas)'
    },
    timeTaken: { label: 'From Dehu hillside meditations to living Varkari song', text: 'Became one of Maharashtra\'s most beloved spiritual voices, sung daily by millions of Varkari pilgrims.' },
    thoughtShift: { from: 'Equating piety with external ritual or high birth', to: 'Radical honesty, compassion for the marginalized and direct devotion in everyday speech' },
    visual: { scene: 'A solitary rocky hill near Dehu at dusk with a tambura and palm-leaf notebook', palette: ['#b8602a', '#c8962e', '#f2e3b9'], caption: 'Varkari Abhangas and Compassion' },
    teachings: [
      'Compassion and solidarity with the vulnerable as the hallmark of genuine spirituality',
      'Critique of religious hypocrisy, caste arrogance and empty ritual',
      'Direct, intimate dialogue with Vitthala through Marathi Abhangas'
    ],
    works: [
      'Tukaram Gatha (collected Marathi Abhangas)'
    ],
    connections: ['CARD-97', 'CARD-101', 'CARD-126']
  },
  {
    id: 'CARD-128', ring: 5, key: 'tulsidas', status: 'full',
    name: 'Tulsidas', subtitle: 'Ramcharitmanas and devotional synthesis in Awadhi',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 1511 to 1623 CE (dates debated)', ya: 459, fromYa: 515, toYa: 403 },
    character: {
      heading: 'The philosopher', name: 'Goswami Tulsidas', role: '16th–17th-century poet-saint and Ram-bhakti philosopher',
      bio: 'Lived mainly in Varanasi and Ayodhya, composing the Ramcharitmanas in Awadhi alongside Vinaya Patrika and Hanuman Chalisa, shaping North Indian devotional and ethical culture.'
    },
    tagline: 'Devotion, moral duty and grace told in the people\'s own language.',
    science: {
      title: 'History lens',
      text: 'Scholars note that while traditional dates for Tulsidas span 1511–1623 CE (and some historians favor a slightly later birth around 1532 or 1543 CE), the composition of the Ramcharitmanas is firmly anchored to 1574–1576 CE (Vikram Samvat 1631) in Ayodhya and Varanasi. By writing in vernacular Awadhi rather than Sanskrit, he created one of South Asia\'s most widely recited literary works.',
      evidence: [
        'Ramcharitmanas (begun 1574 CE, Samvat 1631), Vinaya Patrika, Kavitavali and Gitavali',
        '16th–17th-century Varanasi (Assi Ghat) historical and literary records',
        'Debate over exact birth year versus firm composition date of Ramcharitmanas'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In Ram-bhakti tradition, Tulsidas harmonizes saguna (with form) and nirguna (formless) devotion, Shaiva and Vaishnava reverence, and dharma with humble surrender to the Divine Name.',
      source: 'Tulsidas, Ramcharitmanas (Balkand) and Vinaya Patrika'
    },
    timeTaken: { label: 'From Awadhi verse to a cultural cornerstone', text: 'Made the Ramayana narrative and ethical ideals accessible across towns and villages through public recitation and Ramlila.' },
    thoughtShift: { from: 'Keeping sacred epic philosophy confined to Sanskrit scholars', to: 'Uniting saguna and nirguna devotion and ethical dharma in living Awadhi verse' },
    visual: { scene: 'Stone steps along the Ganga in Varanasi at dawn with an earthen lamp and Awadhi manuscript', palette: ['#d9a441', '#b8602a', '#f6e6c0'], caption: 'Ramcharitmanas and Bhakti Synthesis' },
    teachings: [
      'Harmony of saguna (personal form) and nirguna (formless) aspects of the Divine',
      'Power of the Divine Name (Ram-naam), humility and ethical conduct',
      'Reconciliation of Shaiva and Vaishnava devotion'
    ],
    works: [
      'Ramcharitmanas (1574–1576 CE), Vinaya Patrika, Kavitavali, Gitavali and Dohavali'
    ],
    connections: ['CARD-93', 'CARD-100', 'CARD-101', 'CARD-129']
  },
  {
    id: 'CARD-129', ring: 5, key: 'mirabai', status: 'full',
    name: 'Mirabai', subtitle: 'Bhakti poetry, fearless devotion and personal freedom',
    kind: 'Philosopher', tag: 'both', confidence: 'debated',
    when: { label: 'c. 1498 to 1546 CE (dates estimated)', ya: 504, fromYa: 528, toYa: 480 },
    character: {
      heading: 'The philosopher', name: 'Mirabai (Meera)', role: '16th-century Rajput princess and Krishna-bhakti poet-saint',
      bio: 'Born into a royal family in Merta (Rajasthan), she chose wholehearted devotion to Krishna (Giridhar Gopal) over courtly expectations, traveling to Vrindavan and Dwarka and leaving behind enduring bhakti padas.'
    },
    tagline: 'Unconditional love and inner freedom beyond social convention.',
    science: {
      title: 'History lens',
      text: 'Historians place Mirabai roughly around c. 1498–1546 CE in Mewar/Marwar (Rajasthan), Vrindavan and Dwarka. Because her songs (padas) were transmitted orally across Rajasthani, Braj and Gujarati traditions before written anthologies, scholars examine manuscript history alongside her historical significance as a woman voice challenging patriarchal and caste boundaries.',
      evidence: [
        'Oral and manuscript collections of Mirabai\'s padas across Rajasthan, Gujarat and Braj',
        'Early hagiographical mentions such as Nabhadas\'s Bhaktamal (c. 1600 CE)',
        '16th-century Mewar historical context'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In bhakti tradition, Mirabai embodies fearless, single-pointed loving devotion (prema-bhakti) that dissolves worldly status, fear and separation in union with the Beloved.',
      source: 'Mirabai\'s padas; Nabhadas, Bhaktamal'
    },
    timeTaken: { label: 'From oral songs to a pan-Indian voice of devotion', text: 'Her lyrical padas entered classical and folk music across India as symbols of spiritual courage and love.' },
    thoughtShift: { from: 'Conforming to rigid courtly and patriarchal expectations', to: 'Fearless personal devotion, emotional authenticity and spiritual equality' },
    visual: { scene: 'A quiet sandstone courtyard at twilight with an ektara resting beside jasmine flowers', palette: ['#7a6ab8', '#d9a441', '#f6e6c0'], caption: 'Fearless Bhakti and Song' },
    teachings: [
      'Unconditional devotion (prema-bhakti) transcending status, wealth and social fear',
      'Spiritual equality and fellowship among seekers regardless of birth',
      'Music and poetic longing as direct paths of inner surrender'
    ],
    works: [
      'Collected bhakti padas (songs) in Rajasthani, Braj and Gujarati traditions'
    ],
    connections: ['CARD-95', 'CARD-101', 'CARD-103', 'CARD-128']
  },
  {
    id: 'CARD-130', ring: 6, key: 'paramahansa-yogananda', status: 'full',
    name: 'Paramahansa Yogananda', subtitle: 'Kriya Yoga and bringing Indian meditation to the West',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: '1893 to 1952 CE', ya: 103, fromYa: 133, toYa: 74 },
    character: {
      heading: 'The philosopher', name: 'Paramahansa Yogananda (Mukunda Lal Ghosh)', role: 'Yogi, author and founder of Yogoda Satsanga / Self-Realization Fellowship',
      bio: 'Born in Gorakhpur, trained in Kriya Yoga under Swami Sri Yukteswar Giri, founded Yogoda Satsanga Society of India (1917) and traveled to the United States in 1920, authoring Autobiography of a Yogi (1946).'
    },
    tagline: 'Unite scientific meditation (Kriya Yoga) with universal spiritual harmony.',
    science: {
      title: 'History lens',
      text: 'Paramahansa Yogananda (1893–1952 CE) arrived in Boston in 1920 for an international religious congress and spent over three decades lecturing and establishing meditation centers across North America and India. Historians recognize Autobiography of a Yogi (1946) as one of the most widely read 20th-century introductions to Indian yoga and meditation in the West.',
      evidence: [
        'Autobiography of a Yogi (1946) and commentaries on the Bhagavad Gita and Gospels',
        'Founding of Yogoda Satsanga Society of India (1917) and Self-Realization Fellowship (1920)',
        '20th-century archival records in India and California (1893–1952)'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In the Kriya Yoga lineage of Mahavatar Babaji, Lahiri Mahasaya and Sri Yukteswar, Yogananda taught inner breath-and-energy meditation as a direct, experiential path harmonious with original Indian yoga and Christian mysticism.',
      source: 'Paramahansa Yogananda, Autobiography of a Yogi'
    },
    timeTaken: { label: 'From Ranchi school to global Kriya Yoga centers', text: 'Helped introduce daily meditation and Kriya Yoga techniques to millions of readers worldwide.' },
    thoughtShift: { from: 'Viewing yoga abroad mainly as physical posture or exotic lore', to: 'Practicing systematic inner Kriya meditation and dialogue between East and West' },
    visual: { scene: 'A peaceful hilltop garden overlooking the Pacific ocean at sunrise with a lotus pond', palette: ['#d9a441', '#4a7a82', '#f6e6c0'], caption: 'Kriya Yoga and East-West Dialogue' },
    teachings: [
      'Kriya Yoga meditation techniques for calming breath, mind and life-force',
      'Underlying spiritual harmony between Indian Vedanta/Yoga and Christian teachings',
      'Balanced living uniting inner stillness with constructive daily duty'
    ],
    works: [
      'Autobiography of a Yogi (1946), God Talks with Arjuna (Bhagavad Gita commentary) and The Second Coming of Christ'
    ],
    connections: ['CARD-55', 'CARD-114', 'CARD-117', 'CARD-131']
  },
  {
    id: 'CARD-131', ring: 6, key: 'neem-karoli-baba', status: 'full',
    name: 'Neem Karoli Baba', subtitle: 'Kainchi Dham, Hanuman devotion and "Love everyone, serve everyone"',
    kind: 'Philosopher', tag: 'both', confidence: 'estimated',
    when: { label: 'c. 1900 to 1973 CE (birth year estimated)', ya: 89, fromYa: 126, toYa: 53 },
    character: {
      heading: 'The philosopher', name: 'Neem Karoli Baba (Maharaj-ji; born Lakshman Narayan Sharma)', role: '20th-century Indian saint and bhakti teacher',
      bio: 'Born in Akbarpur (Uttar Pradesh), associated with Kainchi Dham in Uttarakhand and Vrindavan, known for simple, non-institutional bhakti centered on Hanuman, selfless service and unconditional love.'
    },
    tagline: 'Love everyone, serve everyone, remember God and tell the truth.',
    science: {
      title: 'History lens',
      text: 'Neem Karoli Baba (born around c. 1900; died September 11, 1973 in Vrindavan) left no books of his own; his life and teachings are documented through accounts by Indian devotees and Western seekers who visited Kainchi Dham in the 1960s and 1970s (including Ram Dass\'s Be Here Now and Miracle of Love). Historians note his quiet, indirect influence on 20th-century counterculture and global interest in bhakti.',
      evidence: [
        'Kainchi Dham (established 1964 in Uttarakhand) and Vrindavan ashram records',
        'Recorded memoirs such as Miracle of Love and Be Here Now (1971)',
        'Historical records of his passing in Vrindavan in September 1973'
      ]
    },
    spiritual: {
      title: 'Tradition lens',
      text: 'In North Indian bhakti tradition, Maharaj-ji embodied radical simplicity—wearing a simple blanket, avoiding formal lectures or complex metaphysics, and pointing directly to feeding people, serving others and remembering the Divine.',
      source: 'Kainchi Dham oral tradition; Ram Dass, Miracle of Love'
    },
    timeTaken: { label: 'From Kumaon hills to worldwide bhakti resonance', text: 'Without writing treatises or building a rigid organization, his simple maxims of love and service touched seekers across India and abroad.' },
    thoughtShift: { from: 'Complicating spirituality with ego or sectarian pride', to: 'Simple, lived bhakti: loving all, feeding and serving people, and remembering truth' },
    visual: { scene: 'A quiet mountain stream beside Kainchi Dham nestled in green Kumaon hills at morning', palette: ['#6b8f4e', '#d9a441', '#f3e2b5'], caption: 'Love Everyone, Serve Everyone' },
    teachings: [
      'Unconditional love and service ("Sub ek"—all is one; love everyone, serve everyone)',
      'Simplicity, humility and remembrance of God (Ram / Hanuman) over outward display',
      'Practical compassion expressed through feeding and caring for people'
    ],
    works: [
      'Wrote no books himself',
      'Teachings preserved in Kainchi Dham accounts and Miracle of Love'
    ],
    connections: ['CARD-112', 'CARD-128', 'CARD-130']
  }
];
