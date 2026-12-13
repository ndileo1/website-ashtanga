# Plan : site web de la prof de yoga

## Contexte
Il faut créer le site d'une prof de yoga, inspiré de silviadirienzoyoga.com, qu'elle apprécie (WordPress + Elementor, réservations via Momoyoga).
Contraintes :
- **elle modifie elle-même** le contenu (planning, tarifs, stages, textes) ;
- les réservations se font **par email ou téléphone** (pas d'outil de réservation) ;
- **pas de coût supplémentaire** : hébergement gratuit sur **GitHub Pages**, nom de domaine chez **Infomaniak**. L'offre gratuite Infomaniak n'a pas d'accès SSH. L'offre gratuite Vercel est exclue : elle interdit l'usage commercial et ferait courir un risque au compte qui héberge déjà 3 sites en production ;
- **mise à jour automatique** : un push sur GitHub déclenche une GitHub Action qui publie le site sur GitHub Pages ;
- site **FR + EN** ;
- **pas de newsletter** pour l'instant (ajout possible plus tard).

Le dépôt contient aujourd'hui une base HTML/CSS statique (commit `e5be280`). Elle sera remplacée par le projet décrit ici.

## Ce qu'on garde du site de référence
- Une arborescence courte : Accueil · À propos · Cours & Planning · Stages & Retraites · Pratiques · Contact.
- Une page **« Planning & Infos »** qui regroupe planning, tarifs, conditions, accès et contact.
- Les **cartes** des retraites et ateliers (image carrée, titre, dates, lieu, bouton), avec une page de détail pour chacun (programme, prix, logistique, galerie).
- Une page Pratiques avec ancres par style, une biographie à la première personne et une page « Recommandations » (règles du studio).
- Un ton chaleureux et une identité visuelle forte : un motif illustré récurrent servant de séparateur. Le site de référence utilise un serpent et des lunes ; ici il faudra **un motif propre à la prof**.

## Ce qu'on améliore
- Une page d'accueil avec un vrai bandeau d'ouverture et un bouton **« Réserver / Me contacter »** visible en permanence.
- Des **boutons de contact clairs** (email, téléphone) au lieu de liens perdus dans le texte. Le lien email ouvre un message avec l'objet déjà rempli selon le cours ou le stage (ex. « Inscription – Retraite de printemps »). Pas de formulaire de contact.
- Un planning présenté en **tableau hebdomadaire** et des tarifs en **cartes**.
- Un appel à l'action court en fin de section.
- Des images optimisées automatiquement, et un site bilingue cohérent.

## Choix technique : Astro + Pages CMS, publié sur GitHub Pages par GitHub Actions

| Option | Verdict |
|---|---|
| Site écrit à la main (HTML/CSS) | ❌ La prof ne peut rien modifier sans toi. |
| WordPress | ❌ Mises à jour, extensions et sécurité à surveiller. |
| Wix / Squarespace | ❌ Abonnement d'environ 15 à 25 €/mois. |
| **Astro + Pages CMS + GitHub Actions → GitHub Pages** | ✅ Aucun coût en plus, site rapide, interface d'administration simple pour la prof. |

- **Astro** (sortie 100 % statique) génère le site : du HTML/CSS pur, proche d'un site écrit à la main, mais avec des composants réutilisables. Il gère nativement le bilingue (`/fr/`, `/en/`) et optimise les images au moment de la construction.
- **Pages CMS** (gratuit, pagescms.org) sert d'interface d'administration. La prof se connecte et modifie des formulaires (planning, tarifs, stages, textes, photos). Chaque enregistrement crée un commit sur GitHub, ce qui déclenche la publication. Prérequis : elle crée une fois un compte GitHub gratuit, ajouté au dépôt.
- **Publication** (`.github/workflows/deploy.yml`) à chaque push sur `main` : l'action officielle Astro (`withastro/action`) construit le site, puis `actions/deploy-pages` le publie sur **GitHub Pages**. Aucun secret ni mot de passe à gérer. Dans les réglages du dépôt : Pages → Source « GitHub Actions ».
- **Nom de domaine** : fichier `public/CNAME` contenant le domaine. Chez Infomaniak (zone DNS) : enregistrements A du domaine racine vers les 4 adresses IP de GitHub Pages, et `www` en CNAME vers `<compte>.github.io`. HTTPS gratuit activé dans les réglages Pages (« Enforce HTTPS »).
- **Dépôt public** : GitHub Pages gratuit exige un dépôt public (un dépôt privé demande GitHub Pro). Sans gravité ici : le dépôt ne contient que le contenu du site, déjà public, et aucun secret.
- **Conditions GitHub Pages** : un site vitrine sans paiement en ligne est accepté. Si un jour la prof veut vendre en ligne (paiement), il faudra passer par un outil externe (Momoyoga…) ou changer d'hébergement.
- **Racine du site** : `/` redirige vers `/fr/` (langue par défaut), avec un lien vers `/en/`.
- **Contact sans formulaire** : liens email (avec objet pré-rempli) et téléphone, gérés dans le contenu modifiable par la prof. Le site reste donc 100 % statique, sans PHP ni serveur d'envoi.
- **Plus tard, si besoin** : formulaire de contact, newsletter, outil de réservation et de paiement (Momoyoga, Calendly…), sans refaire le site.

## Structure du projet
```
src/
  content/              ← tout ce que la prof modifie (un fichier Markdown ou JSON par élément, une version FR et une version EN)
    pages/              accueil, à propos, recommandations
    pratiques/          un fichier par style de yoga
    stages/             un fichier par retraite ou atelier (dates, lieu, prix, image, programme)
    planning.json       créneaux hebdomadaires, périodes d'ouverture
    tarifs.json
  components/           En-tête (avec bascule FR/EN), PiedDePage, CarteStage, GrillePlanning, CarteTarif, BoutonsContact, Séparateur (motif)
  layouts/Base.astro
  pages/[lang]/         index, a-propos, planning, stages/[slug], pratiques, contact
  i18n/                 libellés de l'interface FR/EN
public/
  images/
  CNAME                 nom de domaine pour GitHub Pages
.github/workflows/deploy.yml
.pages.yml              configuration de l'interface d'administration (champs modifiables par la prof)
```

## Étapes
0. ✅ Plan enregistré dans `doc/plan.md`.
1. Installer le projet Astro (Node 20+), remplacer la base actuelle, configurer le bilingue FR/EN.
2. Mettre en place la mise en forme de base (couleurs, polices, motif) puis les composants.
3. Créer les pages et les types de contenu (avec validation des champs), avec du contenu provisoire, en FR et en EN.
4. Configurer Pages CMS (`.pages.yml`) pour que planning, tarifs, stages, textes et coordonnées de contact soient modifiables.
5. Publier le dépôt (public) sur GitHub, écrire la GitHub Action de déploiement, activer GitHub Pages (source « GitHub Actions »), ajouter `public/CNAME`, configurer la zone DNS chez Infomaniak, activer HTTPS.
6. Rédiger une courte notice pour la prof (« comment modifier le planning / ajouter un stage »).

## À obtenir de la prof
- Ses textes (biographie, styles enseignés), son planning et ses tarifs, des photos, un logo ou motif et ses couleurs préférées, l'adresse du lieu, ses coordonnées (email, téléphone) et ses réseaux sociaux.
- Le nom de domaine (chez Infomaniak) et l'accès à sa zone DNS.

## Vérification
- `npm run dev`, puis parcourir toutes les pages en FR et en EN, sur ordinateur et sur mobile.
- `npm run build` doit réussir sans erreur.
- Lighthouse (outil d'audit intégré à Chrome) : viser au moins 90 en performance et en accessibilité.
- Push sur `main` : la GitHub Action passe au vert et le site en ligne est mis à jour.
- Le domaine s'ouvre en HTTPS (avec et sans `www`), `/` redirige vers `/fr/`.
- Modifier un créneau via Pages CMS, puis vérifier que l'Action se lance et que le site en ligne change.
- Cliquer sur les liens email et téléphone (ordinateur + mobile) : la messagerie s'ouvre avec le bon destinataire et l'objet pré-rempli, dans la bonne langue.
