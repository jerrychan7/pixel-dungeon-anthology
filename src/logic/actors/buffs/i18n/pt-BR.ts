// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'cólera',
  },
  Barkskin: {
    name: 'pele arbórea',
  },
  Bleeding: {
    name: 'sangrando',
    death: 'Você sangrou até a morte...',
  },
  Blindness: {
    name: 'cego',
  },
  Burning: {
    burnsUp: '{item} queimou!',
    death: 'Você queimou até a morte...',
    name: 'queimando',
  },
  Charm: {
    name: 'encantado',
  },
  Combo: {
    hit: 'Combo de {count} golpes!',
    name: 'combo',
  },
  Cripple: {
    name: 'aleijado',
  },
  Disguise: {
    warrior: 'disfarce de guerreiro',
    mage: 'disfarce de mago',
    rogue: 'disfarce de ladino',
    huntress: 'disfarce de caçadora',
  },
  Frost: {
    name: 'congelado',
  },
  Fury: {
    name: 'Furioso',
  },
  GasesImmunity: {
    name: 'Imune a gases',
  },
  Hunger: {
    hungry: 'Você está com fome.',
    starving: 'Você está morrendo de fome!',
    death: 'Você morreu de fome...',
    hungryName: 'faminto',
    starvingName: 'morrendo de fome',
  },
  Invisibility: {
    name: 'invisível',
  },
  Levitation: {
    name: 'levitando',
  },
  Light: {
    name: 'iluminado',
  },
  MindVision: {
    name: 'visão mental',
  },
  Ooze: {
    killed: '{name} matou você...',
    name: 'muco cáustico',
  },
  Paralysis: {
    name: 'paralisado',
  },
  Poison: {
    name: 'envenenado',
    death: 'Você morreu por envenenamento...',
  },
  Rage: {
    name: 'Cego de raiva',
  },
  Roots: {
    name: 'enraizado',
  },
  Shadows: {
    name: 'fundido às sombras',
  },
  Slow: {
    name: 'lentidão',
  },
  SnipersMark: {
    name: 'Na mira',
  },
  Terror: {
    name: 'Terror',
  },
  Vertigo: {
    name: 'vertigem',
  },
  Weakness: {
    name: 'enfraquecido',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
