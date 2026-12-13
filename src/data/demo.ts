// Données de DÉMONSTRATION pour visualiser les composants.
// Remplacées à l'étape 3 par le contenu de src/content/ (modifiable via Pages CMS).
import type { Lang } from '../i18n/ui';
import type { Stage } from '../components/CarteStage.astro';
import type { Tarif } from '../components/CarteTarif.astro';
import type { Creneau } from '../components/GrillePlanning.astro';

export const demo: Record<Lang, { stages: Stage[]; tarifs: Tarif[]; creneaux: Creneau[] }> = {
  fr: {
    stages: [
      { kind: 'retreat', title: 'Retraite de printemps', start: '2027-05-01', end: '2027-05-08', location: 'Provence', href: '#' },
      { kind: 'workshop', title: 'Atelier Prāṇāyāma', start: '2027-01-24', location: 'Au studio', href: '#' },
      { kind: 'retreat', title: 'Immersion de fin d’année', start: '2026-12-30', end: '2027-01-03', location: 'Au studio', href: '#' },
    ],
    tarifs: [
      { title: 'Cours à l’unité', price: 18, reduced: 15 },
      { title: 'Carte 10 cours', price: 155, reduced: 140, note: 'Valable 10 semaines', highlight: true },
      { title: 'Illimité 1 mois', price: 140, reduced: 120 },
    ],
    creneaux: [
      { day: 1, start: '19:00', end: '20:15', title: 'Hatha yoga', detail: 'Tous niveaux' },
      { day: 2, start: '08:30', end: '10:00', title: 'Vinyasa' },
      { day: 3, start: '19:00', end: '20:15', title: 'Hatha & Prāṇāyāma' },
      { day: 4, start: '08:30', end: '10:00', title: 'Vinyasa' },
      { day: 5, start: '11:15', end: '12:30', title: 'Yoga restoratif' },
      { day: 6, start: '09:30', end: '11:00', title: 'Yoga doux', detail: 'Débutants' },
    ],
  },
  en: {
    stages: [
      { kind: 'retreat', title: 'Spring retreat', start: '2027-05-01', end: '2027-05-08', location: 'Provence', href: '#' },
      { kind: 'workshop', title: 'Prāṇāyāma workshop', start: '2027-01-24', location: 'At the studio', href: '#' },
      { kind: 'retreat', title: 'Year-end immersion', start: '2026-12-30', end: '2027-01-03', location: 'At the studio', href: '#' },
    ],
    tarifs: [
      { title: 'Single class', price: 18, reduced: 15 },
      { title: '10-class pass', price: 155, reduced: 140, note: 'Valid for 10 weeks', highlight: true },
      { title: 'Unlimited, 1 month', price: 140, reduced: 120 },
    ],
    creneaux: [
      { day: 1, start: '19:00', end: '20:15', title: 'Hatha yoga', detail: 'All levels' },
      { day: 2, start: '08:30', end: '10:00', title: 'Vinyasa' },
      { day: 3, start: '19:00', end: '20:15', title: 'Hatha & Prāṇāyāma' },
      { day: 4, start: '08:30', end: '10:00', title: 'Vinyasa' },
      { day: 5, start: '11:15', end: '12:30', title: 'Restorative yoga' },
      { day: 6, start: '09:30', end: '11:00', title: 'Gentle yoga', detail: 'Beginners' },
    ],
  },
};

export const homeText: Record<Lang, Record<string, string>> = {
  fr: {
    heroEyebrow: 'Yoga · Paris',
    heroTitle: 'Respirer. Bouger. Se recentrer.',
    heroText: 'Des cours de yoga en petit groupe, pour tous les niveaux, dans une ambiance bienveillante.',
    heroSecondary: 'Voir le planning',
    planningEyebrow: 'Cette semaine',
    planningTitle: 'Planning des cours',
    stagesEyebrow: 'À venir',
    stagesTitle: 'Stages & retraites',
    tarifsEyebrow: 'Tarifs',
    tarifsTitle: 'Simple et transparent',
    contactTitle: 'Envie d’essayer un cours ?',
    contactText: 'Écrivez-moi ou appelez-moi : je vous réponds avec plaisir.',
  },
  en: {
    heroEyebrow: 'Yoga · Paris',
    heroTitle: 'Breathe. Move. Come back to yourself.',
    heroText: 'Small-group yoga classes for all levels, in a warm and caring atmosphere.',
    heroSecondary: 'See the schedule',
    planningEyebrow: 'This week',
    planningTitle: 'Class schedule',
    stagesEyebrow: 'Coming up',
    stagesTitle: 'Workshops & retreats',
    tarifsEyebrow: 'Prices',
    tarifsTitle: 'Simple and transparent',
    contactTitle: 'Want to try a class?',
    contactText: 'Email or call me: I will be happy to answer.',
  },
};
