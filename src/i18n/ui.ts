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
    'nav.label': 'Menu principal',
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.planning': 'Cours & Planning',
    'nav.stages': 'Stages & Retraites',
    'nav.practices': 'Pratiques',
    'nav.contact': 'Contact',
    'menu.open': 'Ouvrir le menu',
    'menu.close': 'Fermer le menu',
    'cta.contact': 'Réserver / Me contacter',
    'contact.email': 'Écrire un email',
    'contact.phone': 'Appeler',
    'contact.subject': 'Demande d’information',
    'contact.subject.signup': 'Inscription',
    'lang.switch': 'English',
    'lang.switch.label': 'Voir cette page en anglais',
    'skip': 'Aller au contenu',
    'stage.more': 'En savoir plus',
    'stage.kind.retreat': 'Retraite',
    'stage.kind.workshop': 'Atelier',
    'schedule.closed': 'Pas de cours',
    'price.reduced': 'Tarif réduit',
    'footer.rights': 'Tous droits réservés.',
  },
  en: {
    'site.name': 'Studio Yoga',
    'site.description': 'Yoga classes for all levels.',
    'nav.label': 'Main menu',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.planning': 'Classes & Schedule',
    'nav.stages': 'Workshops & Retreats',
    'nav.practices': 'Practices',
    'nav.contact': 'Contact',
    'menu.open': 'Open menu',
    'menu.close': 'Close menu',
    'cta.contact': 'Book / Contact me',
    'contact.email': 'Send an email',
    'contact.phone': 'Call',
    'contact.subject': 'Information request',
    'contact.subject.signup': 'Registration',
    'lang.switch': 'Français',
    'lang.switch.label': 'View this page in French',
    'skip': 'Skip to content',
    'stage.more': 'Learn more',
    'stage.kind.retreat': 'Retreat',
    'stage.kind.workshop': 'Workshop',
    'schedule.closed': 'No classes',
    'price.reduced': 'Reduced rate',
    'footer.rights': 'All rights reserved.',
  },
} as const satisfies Record<Lang, Record<string, string>>;

export type UiKey = keyof (typeof ui)['fr'];
