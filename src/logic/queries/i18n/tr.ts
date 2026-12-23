// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Kristal sandık',
    inside: 'İçinde {item} görünüyor, ama sandığı açmak için altın anahtar gerek.',
    unknown: 'Orada ne olduğunu bilmiyorsun.',
    nothing: 'Burada bir şey yok.',
    sale: 'SATILIK: {item} - {price} altın',
    chest: 'Sandık',
    lockedChest: 'Kilitli sandık',
    tomb: 'Mezar',
    skeleton: 'İskelet kalıntıları',
    wontKnow: 'Açana kadar içinde ne olduğunu bilemezsin!',
    owner:
      'Bu eski mezarda işe yarar bir şey olabilir, ama sahibi bakılmasına kesinlikle karşı çıkacaktır.',
    remains:
      'Seleflerinden birinden geriye bu kalmış. Değerli bir şey var mı diye bakmaya değer olabilir.',
    needKey: 'Açana kadar içinde ne olduğunu bilemezsin! Açmak için de altın anahtar gerek.',
    mobStatus: '{status}.',
  },
  heroSheet: { title: '{level}. seviye {className}' },
} satisfies Translation<typeof en, 'tr'>;
