// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: { name: 'cinnet' },
  Barkskin: { name: 'kabuk derili' },
  Bleeding: { name: 'kanama', death: 'Kan kaybından öldün...' },
  Blindness: { name: 'kör' },
  Burning: { burnsUp: '{item} yanıp gitti!', death: 'Yanarak öldün...', name: 'yanıyor' },
  Charm: { name: 'büyülenmiş' },
  Combo: { hit: 'Art arda {count} isabet!', name: 'kombo' },
  Cripple: { name: 'sakatlanmış' },
  Frost: { name: 'donmuş' },
  Fury: { name: 'öfkeli' },
  GasesImmunity: { name: 'gazlara bağışık' },
  Hunger: {
    hungry: 'Acıktın.',
    starving: 'Çok acıktın!',
    death: 'Açlıktan öldün...',
    hungryName: 'aç',
    starvingName: 'çok aç',
  },
  Disguise: {
    warrior: 'savaşçı kılığında',
    mage: 'büyücü kılığında',
    rogue: 'haydut kılığında',
    huntress: 'avcı kılığında',
  },
  Invisibility: { name: 'görünmez' },
  Levitation: { name: 'havada' },
  Light: { name: 'aydınlanmış' },
  MindVision: { name: 'zihin görüşü' },
  Ooze: { killed: '{name} seni öldürdü...', name: 'aşındırıcı sıvı' },
  Paralysis: { name: 'felç olmuş' },
  Poison: { name: 'zehirlenmiş', death: 'Zehirden öldün...' },
  Rage: { name: 'öfkeden kör' },
  Roots: { name: 'köklenmiş' },
  Shadows: { name: 'gölgeye karışmış' },
  Slow: { name: 'yavaşlamış' },
  SnipersMark: { name: 'hedef alınmış' },
  Terror: { name: 'dehşet' },
  Vertigo: { name: 'baş dönmesi' },
  Weakness: { name: 'güçsüzleşmiş' },
} satisfies Translation<typeof en, 'tr'>;
