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
    death: 'Kamu berdarah sampai mati...',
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
    hit: '{count} kali kombo!',
    name: 'Kombo',
  },
  Cripple: {
    name: 'Pincang',
  },
  Disguise: {
    warrior: 'Menyamar sebagai pejuang',
    mage: 'Menyamar sebagai penyihir',
    rogue: 'Menyamar sebagai pengembara',
    huntress: 'Menyamar sebagai pemburu',
  },
  Frost: {
    name: 'Membeku',
  },
  Fury: {
    name: 'Kemarahan',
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
    name: 'Diterangi Cahaya',
  },
  MindVision: {
    name: 'Penglihatan pikiran',
  },
  Ooze: {
    killed: '{name} membunuhmu...',
    name: 'Cairan kaustik',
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
    name: 'Berakar',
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
