import { defaultLang, languages, ui, type Lang, type UiKey } from './ui';

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

/** Renvoie une fonction de traduction pour la langue donnée. */
export function useTranslations(lang: Lang) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

/** Chemins d'URL des pages, par langue (les slugs peuvent différer). */
export const routes = {
  home: { fr: '', en: '' },
  about: { fr: 'a-propos', en: 'about' },
  planning: { fr: 'planning', en: 'schedule' },
  stages: { fr: 'stages', en: 'workshops' },
  practices: { fr: 'pratiques', en: 'practices' },
  contact: { fr: 'contact', en: 'contact' },
} as const satisfies Record<string, Record<Lang, string>>;

export type RouteKey = keyof typeof routes;

export function pathFor(route: RouteKey, lang: Lang): string {
  const slug = routes[route][lang];
  return slug ? `/${lang}/${slug}/` : `/${lang}/`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'fr' ? 'en' : 'fr';
}
