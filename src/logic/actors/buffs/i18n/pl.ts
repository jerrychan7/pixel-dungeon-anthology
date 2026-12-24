// pl 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 pl.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'szał',
  },
  Barkskin: {
    name: 'dębowa skóra',
  },
  Bleeding: {
    name: 'krwawienie',
    death: 'Wykrwawiasz się na śmierć...',
  },
  Blindness: {
    name: 'oślepienie',
  },
  Burning: {
    burnsUp: '{item}: płonie!',
    death: 'Giniesz w płomieniach...',
    name: 'podpalenie',
  },
  Charm: {
    name: 'zauroczenie',
  },
  Combo: {
    hit: 'Ciąg uderzeń: {count}!',
    name: 'seria',
  },
  Cripple: {
    name: 'okaleczenie',
  },
  Disguise: {
    warrior: 'przebranie wojownika',
    mage: 'przebranie maga',
    rogue: 'przebranie łotrzyka',
    huntress: 'przebranie łowczyni',
  },
  Frost: {
    name: 'zamrożenie',
  },
  Fury: {
    name: 'furia',
  },
  GasesImmunity: {
    name: 'odporność na gazy',
  },
  Hunger: {
    hungry: 'Czujesz głód.',
    starving: 'Głodujesz!',
    death: 'Umierasz z głodu...',
    hungryName: 'głód',
    starvingName: 'wygłodzenie',
  },
  Invisibility: {
    name: 'niewidzialność',
  },
  Levitation: {
    name: 'lewitacja',
  },
  Light: {
    name: 'rozświetlenie',
  },
  MindVision: {
    name: 'wizja umysłów',
  },
  Ooze: {
    killed: 'Zabija cię {name}...',
    name: 'żrący szlam',
  },
  Paralysis: {
    name: 'paraliż',
  },
  Poison: {
    name: 'zatrucie',
    death: 'Umierasz od trucizny...',
  },
  Rage: {
    name: 'ślepy szał',
  },
  Roots: {
    name: 'ukorzenienie',
  },
  Shadows: {
    name: 'zlanie z cieniem',
  },
  Slow: {
    name: 'spowolnienie',
  },
  SnipersMark: {
    name: 'na celowniku',
  },
  Terror: {
    name: 'przerażenie',
  },
  Vertigo: {
    name: 'zawroty głowy',
  },
  Weakness: {
    name: 'osłabienie',
  },
} satisfies Translation<typeof en, 'pl'>;
