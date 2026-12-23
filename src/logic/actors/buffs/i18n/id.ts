// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'Amuk',
  },
  Barkskin: {
    name: 'Kulit kayu',
  },
  Bleeding: {
    name: 'Berdarah',
    death: 'Kamu mati kehabisan darah...',
  },
  Blindness: {
    name: 'Buta',
  },
  Burning: {
    burnsUp: '{item} terbakar!',
    death: 'Kamu mati terbakar...',
    name: 'Terbakar',
  },
  Charm: {
    name: 'Terpesona',
  },
  Combo: {
    hit: 'Kombo {count} pukulan!',
    name: 'Kombo',
  },
  Cripple: {
    name: 'Pincang',
  },
  Frost: {
    name: 'Membeku',
  },
  Fury: {
    name: 'Murka',
  },
  GasesImmunity: {
    name: 'Kebal gas',
  },
  Hunger: {
    hungry: 'Kamu lapar.',
    starving: 'Kamu kelaparan!',
    death: 'Kamu mati kelaparan...',
    hungryName: 'Lapar',
    starvingName: 'Kelaparan',
  },
  Invisibility: {
    name: 'Tak terlihat',
  },
  Levitation: {
    name: 'Melayang',
  },
  Light: {
    name: 'Bercahaya',
  },
  MindVision: {
    name: 'Penglihatan batin',
  },
  Ooze: {
    killed: '{name} membunuhmu...',
    name: 'Lendir korosif',
  },
  Paralysis: {
    name: 'Lumpuh',
  },
  Poison: {
    name: 'Keracunan',
    death: 'Kamu mati keracunan...',
  },
  Rage: {
    name: 'Buta karena amarah',
  },
  Roots: {
    name: 'Terjerat',
  },
  Shadows: {
    name: 'Menyatu dengan bayangan',
  },
  Slow: {
    name: 'Melambat',
  },
  SnipersMark: {
    name: 'Dibidik',
  },
  Terror: {
    name: 'Teror',
  },
  Vertigo: {
    name: 'Pusing',
  },
  Weakness: {
    name: 'Melemah',
  },
} satisfies Translation<typeof en, 'id'>;
