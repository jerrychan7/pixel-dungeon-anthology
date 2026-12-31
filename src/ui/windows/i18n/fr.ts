// fr 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Language: {
    label: 'Langue',
    saveFailed: "La sauvegarde a échoué, la langue n'a donc pas été changée.",
    unreviewed: 'Traduction en partie non relue par un natif',
    cancel: 'Annuler',
    keep: 'Ne pas changer de langue',
    reload: 'Actualiser la page',
  },
  WndItem: {
    durability: 'Durabilité',
  },
  WndHero: {
    catalogus: 'Catalogue',
    hero: 'Héros',
    stats: 'État',
    buffs: 'Améliorations',
    journal: 'Journal',
    strength: 'Force',
    health: 'Santé',
    experience: 'Expérience',
    goldCollected: 'Or collecté',
    maximumDepth: 'Profondeur Max',
  },
  WndCatalogus: {
    title: 'Catalogue',
    potions: 'Potions',
    scrolls: 'Parchemins',
  },
  BadgesList: {
    title: 'Badges',
  },
  WndBag: {
    bags: 'Sacs',
    backpack: 'sac à dos',
    noWeapon: "pas d'arme",
    noArmor: "pas d'armure",
    noRing: "pas d'anneau",
  },
  WndBlacksmith: {
    name: 'forgeron troll',
    prompt:
      "Ok, un marché est un marché, voilà c'que je peux faire : je peux reforger 2 objets et vous en faire un de meilleure qualité.",
    select: 'Choisissez un objet à reforger',
    firstItem: '1er objet',
    secondItem: '2e objet',
    reforge: 'Reforger',
  },
  WndChallenges: {
    title: 'Défis',
  },
  WndClass: {
    mastery: 'Maîtrise',
  },
  WndError: {
    title: 'ERREUR',
  },
  WndGame: {
    menuLabel: 'Menu',
    settings: 'Réglages',
    challenges: 'Défis',
    start: 'Nouvelle partie',
    rankings: 'Classement',
    mainMenu: 'Menu Principal',
    return: 'Reprendre la partie',
  },
  WndJournal: {
    title: 'Journal',
  },
  WndStory: {
    label: 'Histoire',
  },
  WndRanking: {
    label: 'Classement',
    stats: 'État',
    items: 'Objets',
    badges: 'Badges',
    levelTitle: 'Niveau {level} {className}',
    challenges: 'Défis',
    strength: 'Force',
    health: 'Santé',
    gameDuration: 'Durée de la Partie',
    maximumDepth: 'Profondeur Max',
    mobsKilled: 'Ennemis Tués',
    goldCollected: 'Or collecté',
    foodEaten: 'Aliments Consommés',
    potionsCooked: 'Potions fabriquées',
    ankhsUsed: 'Ankhs utilisés',
    error: 'Impossible de charger des informations supplémentaires.',
  },
  WndSettings: {
    label: 'Réglages',
    zoomOut: 'Dézoomer',
    defaultZoom: 'Zoom par défaut',
    zoomIn: 'Zoomer',
    scaleUp: "Intensifier l'UI",
    immersive: 'Mode immersif',
    brightness: 'Luminosité',
    quickslot: 'Deuxième raccourci',
    music: 'Musique',
    sound: 'Effets sonores',
    agent: 'Laisser l’IA du navigateur voir et jouer',
  },
  WndLicenses: {
    originalGame: 'Jeu original',
    translations: 'Traductions',
    languageIcon: 'Icône du bouton de langue',
    fonts: 'Polices',
    libraries: 'Bibliothèques',
    fullRecord: 'Registre complet des licences',
    loading: 'Chargement…',
    loadFailed: 'Impossible de charger le texte de la licence.',
    openFile: 'Ouvrir le fichier',
  },
} satisfies Translation<typeof en, 'fr'>;
