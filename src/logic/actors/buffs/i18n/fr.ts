// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'folie furieuse',
  },
  Barkskin: {
    name: "peau d'écorce",
  },
  Bleeding: {
    name: 'saignement',
    death: 'Vous avez saigné à mort...',
  },
  Blindness: {
    name: 'aveuglé',
  },
  Burning: {
    burnsUp: '{item} brûle !',
    death: 'Vous êtes mort brûlé vif...',
    name: 'en feu',
  },
  Charm: {
    name: 'sous le charme',
  },
  Combo: {
    hit: 'Combo de {count} coups !',
    name: 'combo',
  },
  Cripple: {
    name: 'estropié',
  },
  Frost: {
    name: 'gelé',
  },
  Fury: {
    name: 'Furieux',
  },
  GasesImmunity: {
    name: 'immunisé aux gaz',
  },
  Hunger: {
    hungry: 'Vous avez faim.',
    starving: 'Vous êtes affamé !',
    death: 'Vous êtes mort de faim...',
    hungryName: 'faim',
    starvingName: 'affamé',
  },
  Invisibility: {
    name: 'invisible',
  },
  Levitation: {
    name: 'en lévitation',
  },
  Light: {
    name: 'illuminé',
  },
  MindVision: {
    name: 'vision spirituelle',
  },
  Ooze: {
    killed: '{name} vous a tué...',
    name: 'vase caustique',
  },
  Paralysis: {
    name: 'paralysé',
  },
  Poison: {
    name: 'empoisonné',
    death: "Vous êtes mort d'empoisonnement...",
  },
  Rage: {
    name: 'aveuglé par la rage',
  },
  Roots: {
    name: 'enraciné',
  },
  Shadows: {
    name: 'camouflé dans l’ombre',
  },
  Slow: {
    name: 'ralenti',
  },
  SnipersMark: {
    name: 'ciblé',
  },
  Terror: {
    name: 'terreur',
  },
  Vertigo: {
    name: 'vertige',
  },
  Weakness: {
    name: 'affaibli',
  },
} satisfies Translation<typeof en, 'fr'>;
