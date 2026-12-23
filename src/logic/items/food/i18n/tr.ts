// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: { name: 'közlenmiş et', info: 'Fena bir biftek gibi görünmüyor.' },
  Food: {
    eaten: 'Bu yemek lezzetliydi!',
    name: 'yiyecek tayını',
    info: 'Özel bir şey yok: kurutulmuş et, birkaç bisküvi, bu tür şeyler.',
  },
  FrozenCarpaccio: {
    name: 'donmuş carpaccio',
    invisible: 'Ellerinin görünmez olduğunu görüyorsun!',
    harden: 'Derinin sertleştiğini hissediyorsun!',
    refresh: 'Ferahlatıcı!',
    better: 'Daha iyi hissediyorsun!',
    info: 'Bir parça donmuş çiğ et. Yemenin tek yolu ince dilimler kesmek. Böyle yenince şaşırtıcı derecede lezzetli.',
  },
  MysteryMeat: {
    name: 'gizemli et',
    eaten: 'Bu yemeğin tadı... garipti.',
    hot: 'Oh, bu sıcak!',
    legs: 'Bacaklarını hissedemiyorsun!',
    notWell: 'İyi hissetmiyorsun.',
    stuffed: 'Tıka basa doydun.',
    info: 'Yersen sorumluluk senin!',
  },
  OverpricedRation: {
    name: 'fahiş fiyatlı yiyecek tayını',
    eaten: 'Bu yemeğin tadı fena değildi.',
    info: 'Tıpkı sıradan bir yiyecek tayını gibi görünüyor, ama daha küçük.',
  },
  Pasty: {
    name: 'etli börek',
    info: 'Geleneksel dana eti ve patates dolgulu, gerçek bir Cornwall böreği.',
  },
} satisfies Translation<typeof en, 'tr'>;
