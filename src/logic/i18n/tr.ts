// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: 'Rozet onaylandı: {badge}',
    newSuper: 'Yeni süper rozet: {badge}',
    new: 'Yeni rozet: {badge}',
  },
  GameQueries: { itemGone: 'Eşya artık yok' },
  Journal: {
    wellOfHealth: 'Sağlık kuyusu',
    wellOfAwareness: 'Farkındalık kuyusu',
    wellOfTransmutation: 'Dönüşüm kuyusu',
    sacrificialFire: 'Kurban odası',
    alchemy: 'Simya kazanı',
    garden: 'Bahçe',
    statue: 'Canlandırılmış heykel',
    ghost: 'Üzgün hayalet',
    wandmaker: 'Yaşlı asa ustası',
    troll: 'Trol demirci',
    imp: 'Hırslı küçük şeytan',
  },
  LevelChange: {
    welcome: "Pixel Dungeon'un {depth}. katına hoş geldin!",
    welcomeBack: "Pixel Dungeon'un {depth}. katına yeniden hoş geldin!",
    nightMode: 'Dikkatli ol, zindan geceleri daha da tehlikelidir!',
    chasm: 'Adımların zindan boyunca yankılanıyor.',
    water: 'Etrafındaki su şarıltılarını duyuyorsun.',
    grass: 'Havada yoğun bir bitki kokusu var.',
    secrets: 'Havadan, bu katın pek çok sır sakladığı seziliyor.',
  },
} satisfies Translation<typeof en, 'tr'>;
