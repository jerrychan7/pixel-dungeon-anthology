// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'razend',
  },
  Barkskin: {
    name: 'schorshuid',
  },
  Bleeding: {
    name: 'bloedend',
    death: 'Je bent doodgebloed...',
  },
  Blindness: {
    name: 'verblind',
  },
  Burning: {
    burnsUp: '{item}: verbrand!',
    death: 'Je bent verbrand...',
    name: 'brandend',
  },
  Charm: {
    name: 'bekoord',
  },
  Combo: {
    hit: 'Combo van {count} treffers!',
    name: 'combo',
  },
  Cripple: {
    name: 'kreupel',
  },
  Disguise: {
    warrior: 'vermomd als krijger',
    mage: 'vermomd als magiër',
    rogue: 'vermomd als schurk',
    huntress: 'vermomd als jageres',
  },
  Frost: {
    name: 'bevroren',
  },
  Fury: {
    name: 'woede',
  },
  GasesImmunity: {
    name: 'immuun voor gas',
  },
  Hunger: {
    hungry: 'Je hebt honger.',
    starving: 'Je bent aan het verhongeren.',
    death: 'Je bent van de honger omgekomen...',
    hungryName: 'hongerig',
    starvingName: 'uitgehongerd',
  },
  Invisibility: {
    name: 'onzichtbaar',
  },
  Levitation: {
    name: 'zwevend',
  },
  Light: {
    name: 'verlicht',
  },
  MindVision: {
    name: 'geestzicht',
  },
  Ooze: {
    killed: '{name} heeft je gedood...',
    name: 'bijtend slijm',
  },
  Paralysis: {
    name: 'verlamd',
  },
  Poison: {
    name: 'vergiftigd',
    death: 'Je bent aan gif gestorven...',
  },
  Rage: {
    name: 'verblind van woede',
  },
  Roots: {
    name: 'geworteld',
  },
  Shadows: {
    name: 'versmolten met schaduw',
  },
  Slow: {
    name: 'vertraagd',
  },
  SnipersMark: {
    name: 'in het vizier',
  },
  Terror: {
    name: 'doodsangst',
  },
  Vertigo: {
    name: 'duizelig',
  },
  Weakness: {
    name: 'verzwakt',
  },
} satisfies Translation<typeof en, 'nl'>;
