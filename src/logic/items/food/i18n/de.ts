// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'Gebratenes Fleisch',
    info: 'Es sieht aus wie ein gutes Steak.',
  },
  Food: {
    eaten: 'Das hat echt lecker geschmeckt!',
    name: 'Essensration',
    info: 'Nichts besonderes drin: getrocknetes Fleisch, einige Kekse - sowas halt.',
  },
  FrozenCarpaccio: {
    name: 'Gefrorenes Carpaccio',
    invisible: 'Du siehst, wie deine Hände unsichtbar werden!',
    refresh: 'Erfrischend!',
    better: 'Dir geht es besser!',
  },
  MysteryMeat: {
    name: 'Mysteriöses Fleisch',
    eaten: 'Irgendwie hat das Essen ... merkwürdig geschmeckt.',
    hot: 'Oh! Heiß, heiß, heiß!',
    legs: 'Du spürst deine Beine nicht mehr!',
    notWell: 'Du fühlst dich nicht wirklich wohl.',
    stuffed: 'Du bist satt.',
    info: 'Verzehr auf eigene Gefahr!',
  },
  OverpricedRation: {
    name: 'Überteuerte Essensration',
    info: 'Es sieht genauso aus wie eine normale Essensration, nur kleiner.',
  },
  Pasty: {
    name: 'Pastete',
  },
} satisfies Translation<typeof en, 'de'>;
