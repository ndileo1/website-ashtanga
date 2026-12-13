# Site Yoga

Site vitrine bilingue (FR/EN) pour une professeure de yoga, construit avec [Astro](https://astro.build) et publié sur GitHub Pages.
Le plan complet du projet est dans [doc/plan.md](doc/plan.md).

## Prérequis

Node.js 22 ou plus récent.

## Commandes

```bash
npm install       # installer les dépendances
npm run dev       # serveur local : http://localhost:4321
npm run build     # construire le site dans dist/
npm run preview   # prévisualiser le site construit
```

## Structure

```
src/
  i18n/ui.ts        # libellés de l'interface FR/EN
  i18n/utils.ts     # traduction, chemins des pages par langue
  layouts/Base.astro
  pages/index.astro # redirige « / » vers « /fr/ »
  pages/[lang]/     # pages, générées pour chaque langue
public/             # fichiers copiés tels quels (favicon, images…)
doc/plan.md         # plan du projet
```
