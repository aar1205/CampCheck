export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  emoji: string;
}

export const categories: Category[] = [
  {
    slug: 'camping-grundlagen',
    name: 'Camping-Grundlagen',
    description: 'Die erste Zeltnacht planen, das Zelt aufbauen und die Packliste vorbereiten.',
    icon: 'Tent',
    emoji: '⛺'
  },
  {
    slug: 'geschenke-inspiration',
    name: 'Geschenke & Inspiration',
    description: 'Geschenkideen für Zeltcamper und Vanlife-Fans sowie Sprüche für persönliche Karten.',
    icon: 'Gift',
    emoji: '🎁'
  },
  {
    slug: 'vanlife-camper',
    name: 'Vanlife & Camper',
    description: 'Fahrzeug, Grundriss und Beladung für den eigenen Camper planen.',
    icon: 'Car',
    emoji: '🚐'
  },
  {
    slug: 'nachhaltigkeit',
    name: 'Nachhaltig Campen',
    description: 'Ausrüstung weiterverwenden, Abfälle vermeiden und den Platz sauber hinterlassen.',
    icon: 'Leaf',
    emoji: '🌿'
  },
  {
    slug: 'sicherheit-gesundheit',
    name: 'Sicherheit & Gesundheit',
    description: 'Amtliche Wetterwarnungen, Notruf und Sicherheit am Zeltplatz.',
    icon: 'Shield',
    emoji: '🛡️'
  },
  {
    slug: 'ausruestung-gear',
    name: 'Camping-Ausrüstung',
    description: 'Grundausstattung für Zelturlaub, Trekking und Touren im Camper.',
    icon: 'Backpack',
    emoji: '🎒'
  },
  {
    slug: 'zelte-schlafen',
    name: 'Zelte & Schlafen',
    description: 'Zeltformen, Schlafsäcke, Isomatten und Campingbetten vergleichen.',
    icon: 'Moon',
    emoji: '🌙'
  },
  {
    slug: 'camping-kueche',
    name: 'Camping-Küche',
    description: 'Kocher, Kochgeschirr und einfache Mahlzeiten für unterwegs.',
    icon: 'Flame',
    emoji: '🔥'
  },
  {
    slug: 'camping-familie',
    name: 'Camping mit Familie',
    description: 'Familienfreundliche Plätze finden, passend packen und Spiele für unterwegs auswählen.',
    icon: 'Users',
    emoji: '👨‍👩‍👧‍👦'
  },
  {
    slug: 'wildcamping',
    name: 'Wildcamping',
    description: 'Trekkingplätze finden und die Regeln für Übernachtungen in der Natur prüfen.',
    icon: 'TreePine',
    emoji: '🌲'
  },
  {
    slug: 'campingplaetze',
    name: 'Campingplätze',
    description: 'Stellplätze, Ausstattung und Buchung vergleichen. Dazu Reiseideen für Europa.',
    icon: 'MapPin',
    emoji: '📍'
  },
  {
    slug: 'sonstiges',
    name: 'Outdoor-Aktivitäten',
    description: 'Wandertouren, Ausflüge und Outdoor-Spiele für den Campingurlaub.',
    icon: 'Sparkles',
    emoji: '✨'
  }
];

/**
 * Get all available categories
 */
export function getAllCategories(): Category[] {
  return categories;
}

/**
 * Get a specific category by its slug
 * @param slug - The slug of the category to find
 * @returns The category if found, undefined otherwise
 */
export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find(category => category.slug === slug);
}
