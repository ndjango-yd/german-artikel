// Complete 100-Word Duden-Verified Vocabulary Dataset for Aria & Léon German Words & Articles

export const CATEGORIES = [
  'Alle',
  'Klassenzimmer',
  'Büro',
  'Früchte',
  'Tiere',
  'Essen & Trinken',
  'Technik & Schule',
  'Haushalt & Küche',
  'Kleidung & Sport',
  'Fahrzeuge'
];

export const ARTICLES_CONFIG = {
  der: {
    color: '#2563EB', // Sapphire Blue
    dotClass: 'bg-blue-500',
    softBg: 'bg-blue-50 dark:bg-blue-500/15',
    textClass: 'text-blue-600 dark:text-blue-400',
    borderClass: 'border-blue-500/40 dark:border-blue-400/40',
    bgColor: '#dbeafe',
    borderColor: '#93c5fd',
    badge: 'bg-blue-600',
    border: '#2563EB',
    gender: 'Maskulin',
    symbol: 'der'
  },
  die: {
    color: '#E11D48', // Rose Crimson
    dotClass: 'bg-rose-500',
    softBg: 'bg-rose-50 dark:bg-rose-500/15',
    textClass: 'text-rose-600 dark:text-rose-400',
    borderClass: 'border-rose-500/40 dark:border-rose-400/40',
    bgColor: '#ffe4e6',
    borderColor: '#fda4af',
    badge: 'bg-rose-600',
    border: '#E11D48',
    gender: 'Feminin',
    symbol: 'die'
  },
  das: {
    color: '#059669', // Emerald Green
    dotClass: 'bg-emerald-500',
    softBg: 'bg-emerald-50 dark:bg-emerald-500/15',
    textClass: 'text-emerald-600 dark:text-emerald-400',
    borderClass: 'border-emerald-500/40 dark:border-emerald-400/40',
    bgColor: '#d1fae5',
    borderColor: '#6ee7b7',
    badge: 'bg-emerald-600',
    border: '#059669',
    gender: 'Neutral',
    symbol: 'das'
  }
};

const RAW_ITEMS_DATA = [
  // --- KLASSENZIMMER (15) ---
  {
    id: 'buch',
    article: 'das',
    word: 'Buch',
    english: 'Book',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Hier stehen Geschichten und Wissen drin.',
    svgType: 'buch'
  },
  {
    id: 'bleistift',
    article: 'der',
    word: 'Bleistift',
    english: 'Pencil',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Damit schreibst und zeichnest du im Unterricht.',
    svgType: 'bleistift'
  },
  {
    id: 'schere',
    article: 'die',
    word: 'Schere',
    english: 'Scissors',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Damit schneidest du Papier und Karton.',
    svgType: 'schere'
  },
  {
    id: 'lineal',
    article: 'das',
    word: 'Lineal',
    english: 'Ruler',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Damit ziehst du gerade Linien.',
    svgType: 'lineal'
  },
  {
    id: 'radiergummi',
    article: 'der',
    word: 'Radiergummi',
    english: 'Eraser',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Damit radierst du Fehler wieder weg.',
    svgType: 'radiergummi'
  },
  {
    id: 'rucksack',
    article: 'der',
    word: 'Rucksack',
    english: 'Backpack',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Darin trägst du alle Schulsachen auf dem Rücken.',
    svgType: 'rucksack'
  },
  {
    id: 'spitzer',
    article: 'der',
    word: 'Spitzer',
    english: 'Pencil Sharpener',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Macht stumpfe Buntstifte wieder spitz.',
    svgType: 'spitzer'
  },
  {
    id: 'klebestift',
    article: 'der',
    word: 'Klebestift',
    english: 'Glue Stick',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Damit klebst du Bilder ins Heft.',
    svgType: 'klebestift'
  },
  {
    id: 'heft',
    article: 'das',
    word: 'Heft',
    english: 'Exercise Book',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Darin schreibst du deine Hausaufgaben.',
    svgType: 'heft'
  },
  {
    id: 'maeppchen',
    article: 'das',
    word: 'Mäppchen',
    english: 'Pencil Case',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Darin bewahrst du Stifte und Schere auf.',
    svgType: 'maeppchen'
  },
  {
    id: 'tafel',
    article: 'die',
    word: 'Tafel',
    english: 'Blackboard',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Hier schreibt die Lehrerin mit Kreide.',
    svgType: 'tafel'
  },
  {
    id: 'kreide',
    article: 'die',
    word: 'Kreide',
    english: 'Chalk',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Damit schreibt man an die Schultafel.',
    svgType: 'kreide'
  },
  {
    id: 'schwamm',
    article: 'der',
    word: 'Schwamm',
    english: 'Sponge',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Damit wischt man die Tafel wieder sauber.',
    svgType: 'schwamm'
  },
  {
    id: 'pinsel',
    article: 'der',
    word: 'Pinsel',
    english: 'Paintbrush',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Damit malst du im Kunstunterricht mit Wasserfarben.',
    svgType: 'pinsel'
  },
  {
    id: 'farbkasten',
    article: 'der',
    word: 'Farbkasten',
    english: 'Paint Box',
    category: 'Klassenzimmer',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Enthält viele bunte Wasserfarben.',
    svgType: 'farbkasten'
  },

  // --- BÜRO (10) ---
  {
    id: 'bueroklammer',
    article: 'die',
    word: 'Büroklammer',
    english: 'Paperclip',
    category: 'Büro',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Hält lose Papierblätter zusammen.',
    svgType: 'bueroklammer'
  },
  {
    id: 'ordner',
    article: 'der',
    word: 'Ordner',
    english: 'Binder / Folder',
    category: 'Büro',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Darin heftet man wichtige Dokumente ab.',
    svgType: 'ordner'
  },
  {
    id: 'stempel',
    article: 'der',
    word: 'Stempel',
    english: 'Rubber Stamp',
    category: 'Büro',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Druckt mit Tinte ein Zeichen auf das Papier.',
    svgType: 'stempel'
  },
  {
    id: 'locher',
    article: 'der',
    word: 'Locher',
    english: 'Hole Punch',
    category: 'Büro',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Macht zwei Löcher ins Papier zum Abheften.',
    svgType: 'locher'
  },
  {
    id: 'drucker',
    article: 'der',
    word: 'Drucker',
    english: 'Printer',
    category: 'Büro',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Druckt Dokumente vom Computer aus.',
    svgType: 'drucker'
  },
  {
    id: 'papier',
    article: 'das',
    word: 'Papier',
    english: 'Paper',
    category: 'Büro',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Bogen zum Schreiben oder Drucken.',
    svgType: 'papier'
  },
  {
    id: 'schreibtisch',
    article: 'der',
    word: 'Schreibtisch',
    english: 'Desk',
    category: 'Büro',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'An diesem Tisch arbeitet man im Büro.',
    svgType: 'schreibtisch'
  },
  {
    id: 'kalender',
    article: 'der',
    word: 'Kalender',
    english: 'Calendar',
    category: 'Büro',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Zeigt alle Tage, Wochen und Monate an.',
    svgType: 'kalender'
  },
  {
    id: 'notizblock',
    article: 'der',
    word: 'Notizblock',
    english: 'Notepad',
    category: 'Büro',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Für schnelle Notizen und Ideen.',
    svgType: 'notizblock'
  },
  {
    id: 'kugelschreiber',
    article: 'der',
    word: 'Kugelschreiber',
    english: 'Ballpoint Pen',
    category: 'Büro',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Stift mit Tinte und Druckknopf zum Schreiben.',
    svgType: 'kugelschreiber'
  },

  // --- FRÜCHTE (11) ---
  {
    id: 'apfel',
    article: 'der',
    word: 'Apfel',
    english: 'Apple',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Knackige rote oder grüne Frucht.',
    svgType: 'apfel'
  },
  {
    id: 'banane',
    article: 'die',
    word: 'Banane',
    english: 'Banana',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Gelbe krumme Frucht, sehr süß.',
    svgType: 'banane'
  },
  {
    id: 'zitrone',
    article: 'die',
    word: 'Zitrone',
    english: 'Lemon',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Gelbe, sehr saure Zitrusfrucht.',
    svgType: 'zitrone'
  },
  {
    id: 'erdbeere',
    article: 'die',
    word: 'Erdbeere',
    english: 'Strawberry',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Rote süße Sommerbeere.',
    svgType: 'erdbeere'
  },
  {
    id: 'birne',
    article: 'die',
    word: 'Birne',
    english: 'Pear',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Saftige grüne oder gelbe Frucht.',
    svgType: 'birne'
  },
  {
    id: 'kirsche',
    article: 'die',
    word: 'Kirsche',
    english: 'Cherry',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Kleine rote, süße Frucht am Stiel.',
    svgType: 'kirsche'
  },
  {
    id: 'orange',
    article: 'die',
    word: 'Orange',
    english: 'Orange',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Runde orange Zitrusfrucht.',
    svgType: 'orange'
  },
  {
    id: 'wassermelone',
    article: 'die',
    word: 'Wassermelone',
    english: 'Watermelon',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Große grüne Frucht mit rotem Fruchtfleisch.',
    svgType: 'wassermelone'
  },
  {
    id: 'traube',
    article: 'die',
    word: 'Traube',
    english: 'Grape',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Süße grüne oder lila Früchte an einem Stiel.',
    svgType: 'traube'
  },
  {
    id: 'ananas',
    article: 'die',
    word: 'Ananas',
    english: 'Pineapple',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Tropische Frucht mit grüner Blätterkrone.',
    svgType: 'ananas'
  },
  {
    id: 'pfirsich',
    article: 'der',
    word: 'Pfirsich',
    english: 'Peach',
    category: 'Früchte',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Weiche, samtige Sommerfrucht mit Kern.',
    svgType: 'pfirsich'
  },

  // --- TIERE (11) ---
  {
    id: 'hund',
    article: 'der',
    word: 'Hund',
    english: 'Dog',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Bellt und ist der beste Freund des Menschen.',
    svgType: 'hund'
  },
  {
    id: 'katze',
    article: 'die',
    word: 'Katze',
    english: 'Cat',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Schnurrt und mag Mäuse fangen.',
    svgType: 'katze'
  },
  {
    id: 'pferd',
    article: 'das',
    word: 'Pferd',
    english: 'Horse',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Großes Tier zum Reiten.',
    svgType: 'pferd'
  },
  {
    id: 'vogel',
    article: 'der',
    word: 'Vogel',
    english: 'Bird',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Kann fliegen und zwitschert schöne Lieder.',
    svgType: 'vogel'
  },
  {
    id: 'elefant',
    article: 'der',
    word: 'Elefant',
    english: 'Elephant',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Riesiges graues Tier mit großem Rüssel.',
    svgType: 'elefant'
  },
  {
    id: 'baer',
    article: 'der',
    word: 'Bär',
    english: 'Bear',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Großes Tier mit braunem Fell, mag Honig.',
    svgType: 'baer'
  },
  {
    id: 'maus',
    article: 'die',
    word: 'Maus',
    english: 'Mouse',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Kleines Tier mit langem Schwanz, mag Käse.',
    svgType: 'maus'
  },
  {
    id: 'fisch',
    article: 'der',
    word: 'Fisch',
    english: 'Fish',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Schwimmt im Wasser und hat Schuppen.',
    svgType: 'fisch'
  },
  {
    id: 'loewe',
    article: 'der',
    word: 'Löwe',
    english: 'Lion',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Große Raubkatze mit prächtiger Mähne.',
    svgType: 'loewe'
  },
  {
    id: 'hase',
    article: 'der',
    word: 'Hase',
    english: 'Rabbit / Hare',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Hüpft über die Wiese und hat lange Ohren.',
    svgType: 'hase'
  },
  {
    id: 'pinguin',
    article: 'der',
    word: 'Pinguin',
    english: 'Penguin',
    category: 'Tiere',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Schwarz-weißer Vogel, der im kalten Wasser schwimmt.',
    svgType: 'pinguin'
  },

  // --- ESSEN & TRINKEN (11) ---
  {
    id: 'brot',
    article: 'das',
    word: 'Brot',
    english: 'Bread',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Wichtiges Grundnahrungsmittel beim Frühstück.',
    svgType: 'brot'
  },
  {
    id: 'kaese',
    article: 'der',
    word: 'Käse',
    english: 'Cheese',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Gelb und lecker auf dem Brot.',
    svgType: 'kaese'
  },
  {
    id: 'milch',
    article: 'die',
    word: 'Milch',
    english: 'Milk',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Weißes Getränk von der Kuh.',
    svgType: 'milch'
  },
  {
    id: 'saft',
    article: 'der',
    word: 'Saft',
    english: 'Juice',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Fruchtiges Getränk z.B. aus Orangen oder Äpfeln.',
    svgType: 'saft'
  },
  {
    id: 'kuchen',
    article: 'der',
    word: 'Kuchen',
    english: 'Cake',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Süße Speise zum Geburtstag.',
    svgType: 'kuchen'
  },
  {
    id: 'pizza',
    article: 'die',
    word: 'Pizza',
    english: 'Pizza',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Beliebtes italienisches Gericht mit Käse.',
    svgType: 'pizza'
  },
  {
    id: 'ei',
    article: 'das',
    word: 'Ei',
    english: 'Egg',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Wird von Hühnern gelegt und oft zum Frühstück gegessen.',
    svgType: 'ei'
  },
  {
    id: 'suppe',
    article: 'die',
    word: 'Suppe',
    english: 'Soup',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Warmes Gericht, das man mit dem Löffel isst.',
    svgType: 'suppe'
  },
  {
    id: 'schokolade',
    article: 'die',
    word: 'Schokolade',
    english: 'Chocolate',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Süße braune Nascherei aus Kakao.',
    svgType: 'schokolade'
  },
  {
    id: 'wasser',
    article: 'das',
    word: 'Wasser',
    english: 'Water',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Klares, erfrischendes Getränk gegen den Durst.',
    svgType: 'wasser'
  },
  {
    id: 'karotte',
    article: 'die',
    word: 'Karotte',
    english: 'Carrot',
    category: 'Essen & Trinken',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Knackiges oranges Gemüse, das Hasen lieben.',
    svgType: 'karotte'
  },

  // --- TECHNIK & SCHULE (10) ---
  {
    id: 'computer',
    article: 'der',
    word: 'Computer',
    english: 'Computer',
    category: 'Technik & Schule',
    targetProfiles: ['aria', 'yves', 'adele'],
    hint: 'Gerät zum Arbeiten, Lernen und Spielen.',
    svgType: 'computer'
  },
  {
    id: 'tastatur',
    article: 'die',
    word: 'Tastatur',
    english: 'Keyboard',
    category: 'Technik & Schule',
    targetProfiles: ['aria', 'yves', 'adele'],
    hint: 'Damit tippst du Buchstaben in den Computer.',
    svgType: 'tastatur'
  },
  {
    id: 'computer-maus',
    article: 'die',
    word: 'Computermaus',
    english: 'Computer Mouse',
    category: 'Technik & Schule',
    targetProfiles: ['aria', 'yves', 'adele'],
    hint: 'Damit bewegst du den Zeiger auf dem Bildschirm.',
    svgType: 'computer-maus'
  },
  {
    id: 'bildschirm',
    article: 'der',
    word: 'Bildschirm',
    english: 'Monitor / Screen',
    category: 'Technik & Schule',
    targetProfiles: ['aria', 'yves', 'adele'],
    hint: 'Hier siehst du die Bilder auf dem Computer.',
    svgType: 'bildschirm'
  },
  {
    id: 'tablet',
    article: 'das',
    word: 'Tablet',
    english: 'Tablet',
    category: 'Technik & Schule',
    targetProfiles: ['aria', 'yves', 'adele'],
    hint: 'Flacher Computer mit Touchscreen.',
    svgType: 'tablet'
  },
  {
    id: 'taschenrechner',
    article: 'der',
    word: 'Taschenrechner',
    english: 'Calculator',
    category: 'Technik & Schule',
    targetProfiles: ['aria', 'yves', 'adele'],
    hint: 'Hilft beim schnellen Rechnen in Mathe.',
    svgType: 'taschenrechner'
  },
  {
    id: 'globus',
    article: 'der',
    word: 'Globus',
    english: 'Globe',
    category: 'Technik & Schule',
    targetProfiles: ['aria', 'yves', 'adele'],
    hint: 'Kugelmodell unserer Erde.',
    svgType: 'globus'
  },
  {
    id: 'mikroskop',
    article: 'das',
    word: 'Mikroskop',
    english: 'Microscope',
    category: 'Technik & Schule',
    targetProfiles: ['aria', 'yves', 'adele'],
    hint: 'Vergrößert winzig kleine Dinge.',
    svgType: 'mikroskop'
  },
  {
    id: 'kopfhoerer',
    article: 'der',
    word: 'Kopfhörer',
    english: 'Headphones',
    category: 'Technik & Schule',
    targetProfiles: ['aria', 'yves', 'adele'],
    hint: 'Damit hörst du Musik oder Hörbücher ganz allein.',
    svgType: 'kopfhoerer'
  },
  {
    id: 'kamera',
    article: 'die',
    word: 'Kamera',
    english: 'Camera',
    category: 'Technik & Schule',
    targetProfiles: ['aria', 'yves', 'adele'],
    hint: 'Damit machst du tolle Fotos.',
    svgType: 'kamera'
  },

  // --- HAUSHALT & KÜCHE (11) ---
  {
    id: 'kuehlschrank',
    article: 'der',
    word: 'Kühlschrank',
    english: 'Refrigerator',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria'],
    hint: 'Hält Essen und Getränke frisch und kalt.',
    svgType: 'kuehlschrank'
  },
  {
    id: 'herd',
    article: 'der',
    word: 'Herd',
    english: 'Stove / Oven',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria'],
    hint: 'Darauf kocht und backt man warmes Essen.',
    svgType: 'herd'
  },
  {
    id: 'staubsauger',
    article: 'der',
    word: 'Staubsauger',
    english: 'Vacuum Cleaner',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria'],
    hint: 'Saugt Staub vom Boden auf.',
    svgType: 'staubsauger'
  },
  {
    id: 'schluessel',
    article: 'der',
    word: 'Schlüssel',
    english: 'Key',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria', 'leon'],
    hint: 'Schließt Türen auf und zu.',
    svgType: 'schluessel'
  },
  {
    id: 'uhr',
    article: 'die',
    word: 'Uhr',
    english: 'Clock',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria', 'leon'],
    hint: 'Zeigt die Uhrzeit an.',
    svgType: 'uhr'
  },
  {
    id: 'lampe',
    article: 'die',
    word: 'Lampe',
    english: 'Lamp',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria', 'leon'],
    hint: 'Spendet Licht im Zimmer.',
    svgType: 'lampe'
  },
  {
    id: 'stuhl',
    article: 'der',
    word: 'Stuhl',
    english: 'Chair',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria', 'leon'],
    hint: 'Darauf sitzt du am Tisch.',
    svgType: 'stuhl'
  },
  {
    id: 'tasse',
    article: 'die',
    word: 'Tasse',
    english: 'Cup / Mug',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria', 'leon'],
    hint: 'Daraus trinkt man Tee, Kakao oder Kaffee.',
    svgType: 'tasse'
  },
  {
    id: 'teller',
    article: 'der',
    word: 'Teller',
    english: 'Plate',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria', 'leon'],
    hint: 'Darauf wird das Essen serviert.',
    svgType: 'teller'
  },
  {
    id: 'loeffel',
    article: 'der',
    word: 'Löffel',
    english: 'Spoon',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria', 'leon'],
    hint: 'Besteck für Suppe, Müsli und Joghurt.',
    svgType: 'loeffel'
  },
  {
    id: 'gabel',
    article: 'die',
    word: 'Gabel',
    english: 'Fork',
    category: 'Haushalt & Küche',
    targetProfiles: ['yves', 'adele', 'aria', 'leon'],
    hint: 'Besteck mit Zinken zum Aufspießen von Essen.',
    svgType: 'gabel'
  },

  // --- KLEIDUNG & SPORT (11) ---
  {
    id: 'jacke',
    article: 'die',
    word: 'Jacke',
    english: 'Jacket',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Hält dich draußen warm.',
    svgType: 'jacke'
  },
  {
    id: 'pullover',
    article: 'der',
    word: 'Pullover',
    english: 'Sweater',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Warmer Pullover für den Winter.',
    svgType: 'pullover'
  },
  {
    id: 'hose',
    article: 'die',
    word: 'Hose',
    english: 'Pants / Trousers',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Kleidungsstück für die Beine.',
    svgType: 'hose'
  },
  {
    id: 'schuh',
    article: 'der',
    word: 'Schuh',
    english: 'Shoe',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Trägst du an den Füßen beim Laufen.',
    svgType: 'schuh'
  },
  {
    id: 'fahrrad',
    article: 'das',
    word: 'Fahrrad',
    english: 'Bicycle',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Fahrzeug mit zwei Rädern und Pedalen.',
    svgType: 'fahrrad'
  },
  {
    id: 'helm',
    article: 'der',
    word: 'Helm',
    english: 'Bicycle Helmet',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Schützt deinen Kopf beim Fahrradfahren.',
    svgType: 'helm'
  },
  {
    id: 'ball',
    article: 'der',
    word: 'Ball',
    english: 'Ball',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Runder Gegenstand zum Spielen und Kicken.',
    svgType: 'ball'
  },
  {
    id: 'muetze',
    article: 'die',
    word: 'Mütze',
    english: 'Beanie / Hat',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Hält Kopf und Ohren im Winter schön warm.',
    svgType: 'muetze'
  },
  {
    id: 't-shirt',
    article: 'das',
    word: 'T-Shirt',
    english: 'T-Shirt',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Leichtes Oberteil mit kurzen Ärmeln.',
    svgType: 't-shirt'
  },
  {
    id: 'schal',
    article: 'der',
    word: 'Schal',
    english: 'Scarf',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Wird bei Kälte warm um den Hals gewickelt.',
    svgType: 'schal'
  },
  {
    id: 'brille',
    article: 'die',
    word: 'Brille',
    english: 'Glasses',
    category: 'Kleidung & Sport',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Hilft den Augen, alles scharf zu sehen.',
    svgType: 'brille'
  },

  // --- FAHRZEUGE (10) ---
  {
    id: 'auto',
    article: 'das',
    word: 'Auto',
    english: 'Car',
    category: 'Fahrzeuge',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Fahrzeug mit vier Rädern für die Straße.',
    svgType: 'auto'
  },
  {
    id: 'bus',
    article: 'der',
    word: 'Bus',
    english: 'Bus',
    category: 'Fahrzeuge',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Großes Fahrzeug für viele Fahrgäste.',
    svgType: 'bus'
  },
  {
    id: 'zug',
    article: 'der',
    word: 'Zug',
    english: 'Train',
    category: 'Fahrzeuge',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Fährt auf Schienen von Stadt zu Stadt.',
    svgType: 'zug'
  },
  {
    id: 'flugzeug',
    article: 'das',
    word: 'Flugzeug',
    english: 'Airplane',
    category: 'Fahrzeuge',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Fliegt hoch oben am Himmel.',
    svgType: 'flugzeug'
  },
  {
    id: 'schiff',
    article: 'das',
    word: 'Schiff',
    english: 'Ship',
    category: 'Fahrzeuge',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Großes Fahrzeug auf dem Meer.',
    svgType: 'schiff'
  },
  {
    id: 'motorrad',
    article: 'das',
    word: 'Motorrad',
    english: 'Motorcycle',
    category: 'Fahrzeuge',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Schnelles Fahrzeug mit zwei Rädern und Motor.',
    svgType: 'motorrad'
  },
  {
    id: 'hubschrauber',
    article: 'der',
    word: 'Hubschrauber',
    english: 'Helicopter',
    category: 'Fahrzeuge',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Fliegt mit großen Rotorblättern auf dem Dach.',
    svgType: 'hubschrauber'
  },
  {
    id: 'boot',
    article: 'das',
    word: 'Boot',
    english: 'Boat / Rowboat',
    category: 'Fahrzeuge',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Kleines Wasserfahrzeug mit Rudern für den See.',
    svgType: 'boot'
  },
  {
    id: 'traktor',
    article: 'der',
    word: 'Traktor',
    english: 'Tractor',
    category: 'Fahrzeuge',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Starkes Fahrzeug auf dem Bauernhof mit riesigen Reifen.',
    svgType: 'traktor'
  },
  {
    id: 'lastwagen',
    article: 'der',
    word: 'Lastwagen',
    english: 'Truck',
    category: 'Fahrzeuge',
    targetProfiles: ['leon', 'aria', 'yves', 'adele'],
    hint: 'Großes Fahrzeug, das schwere Waren transportiert.',
    svgType: 'lastwagen'
  }
];

export const ITEMS_DATA = RAW_ITEMS_DATA.map(item => ({
  ...item,
  imagePath: `/images/${item.id}.jpg`
}));
