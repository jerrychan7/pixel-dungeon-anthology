// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'altın anahtar',
    info: 'Bu altın anahtarın dişleri minik ve karmaşık. Belki bir sandık kilidini açar?',
  },
  IronKey: {
    fromDepth: '{depth}. katın demir anahtarı',
    name: 'demir anahtar',
    info: 'Bu eski demir anahtarın dişleri epey aşınmış; deri kayışı yıllar içinde yıpranmış. Acaba hangi kapıyı açar?',
  },
  SkeletonKey: {
    name: 'iskelet anahtar',
    info: 'Bu anahtar ciddi görünüyor: başı kafatası biçiminde. Muhtemelen ciddi bir kapıyı açıyor.',
  },
} satisfies Translation<typeof en, 'tr'>;
