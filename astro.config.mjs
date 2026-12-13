// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // À remplacer par le nom de domaine définitif (utilisé pour les URL absolues et le SEO).
  site: 'https://example.com',
  i18n: {
    locales: ['fr', 'en'],
    defaultLocale: 'fr',
    routing: {
      // Toutes les pages ont un préfixe de langue : /fr/… et /en/…
      prefixDefaultLocale: true,
      // « / » redirige vers « /fr/ » via src/pages/index.astro.
      redirectToDefaultLocale: false,
    },
  },
});
