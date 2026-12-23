// fr 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  BadgesList: {
    title: 'Badges',
  },
  WndBag: {
    backpack: 'sac à dos',
  },
  WndBlacksmith: {
    name: 'forgeron troll',
    prompt:
      "Ok, un marché est un marché, voilà c'que je peux faire : je peux te reforger 2 objets et t'en faire un de meilleure qualité.",
    select: 'Choisissez un objet à reforger',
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
    settings: 'Réglages',
    challenges: 'Défis',
    start: 'Commencer une Partie',
    rankings: 'Classement',
    mainMenu: 'Menu Principal',
    return: 'Reprendre la partie',
  },
  WndHero: {
    stats: 'État',
    buffs: 'Améliorations',
    strength: 'Force',
    health: 'Santé',
    experience: 'Expérience',
    goldCollected: 'Or Collecté',
    maximumDepth: 'Profondeur Max',
  },
  WndRanking: {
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
    goldCollected: 'Or Collecté',
    foodEaten: 'Aliments Consommés',
    potionsCooked: 'Potions fabriquées',
    ankhsUsed: 'Ankhs utilisés',
    error: 'Impossible de charger des informations supplémentaires.',
  },
  WndSettings: {
    label: 'Réglages',
    defaultZoom: 'Zoom par défaut',
    scaleUp: "Intensifier l'UI",
    immersive: 'Mode immersif',
    brightness: 'Luminosité',
    quickslot: 'Deuxième raccourci',
    music: 'Musique',
    sound: 'Effets sonores',
  },
} satisfies Translation<typeof en, 'fr'>;
