# Plan : site web de la prof de yoga

## Contexte
Il faut créer le site d'une prof de yoga, inspiré de silviadirienzoyoga.com, qu'elle apprécie (WordPress + Elementor, réservations via Momoyoga).
Contraintes :
- **elle modifie elle-même** le contenu (planning, tarifs, stages, textes) ;
- les réservations se font **par email ou téléphone** (pas d'outil de réservation) ;
- **pas de coût supplémentaire** : on utilise l'hébergement web **Infomaniak** (domaine + hébergement), sans Vercel, Netlify ni Cloudflare ;
- **mise à jour automatique** : un push sur GitHub déclenche une GitHub Action qui publie le site sur Infomaniak ;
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
- Un **formulaire de contact / inscription** au lieu de simples liens email, pré-rempli selon le cours ou le stage.
- Un planning présenté en **tableau hebdomadaire** et des tarifs en **cartes**.
- Un appel à l'action court en fin de section.
- Des images optimisées automatiquement, et un site bilingue cohérent.

## Choix technique : Astro + Pages CMS, publié sur Infomaniak par GitHub Actions

| Option | Verdict |
|---|---|
| Site écrit à la main (HTML/CSS) | ❌ La prof ne peut rien modifier sans toi. |
| WordPress | ❌ Mises à jour, extensions et sécurité à surveiller. |
| Wix / Squarespace | ❌ Abonnement d'environ 15 à 25 €/mois. |
| **Astro + Pages CMS + GitHub Actions → Infomaniak** | ✅ Aucun coût en plus, site rapide, interface d'administration simple pour la prof. |

- **Astro** (sortie 100 % statique) génère le site : du HTML/CSS pur, proche d'un site écrit à la main, mais avec des composants réutilisables. Il gère nativement le bilingue (`/fr/`, `/en/`) et optimise les images au moment de la construction.
- **Pages CMS** (gratuit, pagescms.org) sert d'interface d'administration. La prof se connecte et modifie des formulaires (planning, tarifs, stages, textes, photos). Chaque enregistrement crée un commit sur GitHub, ce qui déclenche la publication. Prérequis : elle crée une fois un compte GitHub gratuit, ajouté au dépôt.
- **Publication** (`.github/workflows/deploy.yml`) à chaque push sur `main` : installation de Node, `npm ci`, `npm run build`, puis envoi du dossier `dist/` sur l'hébergement Infomaniak par **rsync via SSH** (seuls les fichiers modifiés sont envoyés, les fichiers supprimés sont retirés). Les accès sont dans les secrets GitHub du dépôt : `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY` (une clé dédiée au déploiement, ajoutée dans le Manager Infomaniak) et `SSH_PATH` (dossier du site).
- **Formulaire de contact en PHP** (`public/contact.php`), exécuté directement par l'hébergement Infomaniak (qui gère PHP) : il vérifie les champs, applique l'anti-spam (champ piège invisible + délai minimum de remplissage) et envoie l'email à la prof via le SMTP Infomaniak (PHPMailer). Les identifiants SMTP sont dans un fichier de configuration **hors du dossier public**, créé une fois sur le serveur et jamais versionné. Après l'envoi, le visiteur est redirigé vers une page « Merci » dans sa langue.
- **Plus tard, si besoin** : newsletter, outil de réservation et de paiement (Momoyoga, Calendly…), sans refaire le site.

## Structure du projet
```
src/
  content/              ← tout ce que la prof modifie (un fichier Markdown ou JSON par élément, une version FR et une version EN)
    pages/              accueil, à propos, recommandations
    pratiques/          un fichier par style de yoga
    stages/             un fichier par retraite ou atelier (dates, lieu, prix, image, programme)
    planning.json       créneaux hebdomadaires, périodes d'ouverture
    tarifs.json
  components/           En-tête (avec bascule FR/EN), PiedDePage, CarteStage, GrillePlanning, CarteTarif, FormulaireContact, Séparateur (motif)
  layouts/Base.astro
  pages/[lang]/         index, a-propos, planning, stages/[slug], pratiques, contact, merci
  i18n/                 libellés de l'interface FR/EN
public/
  images/
  contact.php           traitement du formulaire (copié tel quel dans dist/)
.github/workflows/deploy.yml
.pages.yml              configuration de l'interface d'administration (champs modifiables par la prof)
```

## Étapes
0. Créer le dossier `doc/` et y enregistrer ce plan sous `doc/plan.md` (premier fichier créé, commité dans le dépôt).
1. Installer le projet Astro (Node 20+), remplacer la base actuelle, configurer le bilingue.
2. Mettre en place la mise en forme de base (couleurs, polices, motif) puis les composants.
3. Créer les pages et les types de contenu (avec validation des champs), avec du contenu provisoire.
4. Formulaire de contact : `contact.php` + PHPMailer + SMTP Infomaniak, anti-spam, pages « Merci » FR/EN.
5. Configurer Pages CMS (`.pages.yml`) pour que planning, tarifs, stages et textes soient modifiables.
6. Publier le dépôt sur GitHub, écrire la GitHub Action de déploiement, créer la clé SSH et les secrets, faire pointer le domaine vers l'hébergement Infomaniak, activer HTTPS (certificat Let's Encrypt gratuit dans le Manager).
7. Rédiger une courte notice pour la prof (« comment modifier le planning / ajouter un stage »).

## À obtenir de la prof / à vérifier chez Infomaniak
- Ses textes (biographie, styles enseignés), son planning et ses tarifs, des photos, un logo ou motif et ses couleurs préférées, l'adresse du lieu et ses réseaux sociaux.
- Que l'offre Infomaniak est bien un **hébergement web** (PHP + accès SSH), et pas seulement un nom de domaine ; une adresse email Infomaniak pour l'envoi SMTP.

## Vérification
- `npm run dev`, puis parcourir toutes les pages en FR et en EN, sur ordinateur et sur mobile.
- `npm run build` doit réussir sans erreur.
- Lighthouse (outil d'audit intégré à Chrome) : viser au moins 90 en performance et en accessibilité.
- Push sur `main` : la GitHub Action passe au vert et le site en ligne est mis à jour.
- Modifier un créneau via Pages CMS, puis vérifier que l'Action se lance et que le site en ligne change.
- Envoyer un message test via le formulaire et vérifier sa réception par email ; vérifier qu'un envoi avec le champ piège rempli est rejeté.
