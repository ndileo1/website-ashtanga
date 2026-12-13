export const languages = {
  fr: 'Français',
  en: 'English',
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'fr';

/** Libellés de l'interface (menus, boutons…). Le contenu des pages vivra dans src/content/. */
export const ui = {
  fr: {
    'site.name': 'Studio Yoga',
    'site.description': 'Cours de yoga pour tous les niveaux.',
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.planning': 'Cours & Planning',
    'nav.stages': 'Stages & Retraites',
    'nav.practices': 'Pratiques',
    'nav.contact': 'Contact',
    'cta.contact': 'Réserver / Me contacter',
    'lang.switch': 'English',
    'skip': 'Aller au contenu',
  },
  en: {
    'site.name': 'Studio Yoga',
    'site.description': 'Yoga classes for all levels.',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.planning': 'Classes & Schedule',
    'nav.stages': 'Workshops & Retreats',
    'nav.practices': 'Practices',
    'nav.contact': 'Contact',
    'cta.contact': 'Book / Contact me',
    'lang.switch': 'Français',
    'skip': 'Skip to content',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)['fr'];
