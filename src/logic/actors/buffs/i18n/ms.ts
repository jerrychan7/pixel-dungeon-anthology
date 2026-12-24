// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: 'Mengamok',
  },
  Barkskin: {
    name: 'Kulit kayu',
  },
  Bleeding: {
    name: 'Berdarah',
    death: 'Anda mati kerana pendarahan...',
  },
  Blindness: {
    name: 'Menjadi Buta',
  },
  Burning: {
    burnsUp: '{item} terbakar!',
    death: 'Anda mati kerana terbakar...',
    name: 'Terbakar',
  },
  Charm: {
    name: 'Dipukau',
  },
  Combo: {
    hit: 'Kombo {count} pukulan!',
    name: 'Kombo',
  },
  Cripple: {
    name: 'Tempang',
  },
  Disguise: {
    warrior: 'Menyamar sebagai satria',
    mage: 'Menyamar sebagai ahli sihir',
    rogue: 'Menyamar sebagai pengembara',
    huntress: 'Menyamar sebagai pemburu',
  },
  Frost: {
    name: 'Membeku',
  },
  Fury: {
    name: 'Keberangan',
  },
  GasesImmunity: {
    name: 'Kebal gas',
  },
  Hunger: {
    hungry: 'Anda berasa lapar.',
    starving: 'Anda kebuluran!',
    death: 'Anda mati kerana kelaparan...',
    hungryName: 'Lapar',
    starvingName: 'Kebuluran',
  },
  Invisibility: {
    name: 'Halimunan',
  },
  Levitation: {
    name: 'Terapung',
  },
  Light: {
    name: 'Bercahaya',
  },
  MindVision: {
    name: 'Penglihatan batin',
  },
  Ooze: {
    killed: '{name} telah membunuh anda...',
    name: 'Lendir Kaustik',
  },
  Paralysis: {
    name: 'Lumpuh',
  },
  Poison: {
    name: 'Terkena Racun',
    death: 'Anda mati disebabkan keracunan...',
  },
  Rage: {
    name: 'Buta kerana berang',
  },
  Roots: {
    name: 'Diakarkan',
  },
  Shadows: {
    name: 'Menyatu dengan bayang',
  },
  Slow: {
    name: 'Menjadi Lembab',
  },
  SnipersMark: {
    name: 'Disasarkan',
  },
  Terror: {
    name: 'Ketakutan',
  },
  Vertigo: {
    name: 'Pening Gayat',
  },
  Weakness: {
    name: 'Lemah',
  },
} satisfies Translation<typeof en, 'ms'>;
