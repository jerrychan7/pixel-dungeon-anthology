// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'frenesia',
  },
  Barkskin: {
    name: 'pelle coriacea',
  },
  Bleeding: {
    name: 'sanguinante',
    death: 'Il dissanguamento ti ha ucciso...',
  },
  Blindness: {
    name: 'accecato',
  },
  Burning: {
    burnsUp: '{item}: tutto bruciato!',
    death: 'Il fuoco ti ha ucciso...',
    name: 'in fiamme',
  },
  Charm: {
    name: 'ammaliato',
  },
  Combo: {
    hit: 'Combo da {count} colpi!',
    name: 'combo',
  },
  Cripple: {
    name: 'azzoppato',
  },
  Disguise: {
    warrior: 'travestimento da guerriero',
    mage: 'travestimento da mago',
    rogue: 'travestimento da ladro',
    huntress: 'travestimento da cacciatrice',
  },
  Frost: {
    name: 'congelato',
  },
  Fury: {
    name: 'furia',
  },
  GasesImmunity: {
    name: 'immune ai gas',
  },
  Hunger: {
    hungry: 'Hai fame...',
    starving: 'Stai morendo di fame!',
    death: 'La fame ti ha ucciso...',
    hungryName: 'affamato',
    starvingName: 'morendo di fame',
  },
  Invisibility: {
    name: 'invisibile',
  },
  Levitation: {
    name: 'in levitazione',
  },
  Light: {
    name: 'illuminato',
  },
  MindVision: {
    name: 'visione mentale',
  },
  Ooze: {
    killed: '{name} ti ha ucciso...',
    name: 'melma caustica',
  },
  Paralysis: {
    name: 'paralizzato',
  },
  Poison: {
    name: 'avvelenato',
    death: 'Il veleno ti ha ucciso...',
  },
  Rage: {
    name: "accecato dall'ira",
  },
  Roots: {
    name: 'radicato',
  },
  Shadows: {
    name: 'fuso con le ombre',
  },
  Slow: {
    name: 'rallentato',
  },
  SnipersMark: {
    name: 'nel mirino',
  },
  Terror: {
    name: 'terrore',
  },
  Vertigo: {
    name: 'vertigini',
  },
  Weakness: {
    name: 'indebolito',
  },
} satisfies Translation<typeof en, 'it'>;
