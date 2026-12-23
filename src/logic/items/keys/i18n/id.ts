// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'kunci emas',
    info: 'Gerigi pada kunci emas ini kecil dan rumit. Mungkin bisa membuka gembok suatu peti?',
  },
  IronKey: {
    fromDepth: 'kunci besi dari lantai {depth}',
    name: 'kunci besi',
    info: 'Gerigi kunci besi kuno ini sudah sangat aus; tali kulitnya lapuk dimakan usia. Pintu apa yang bisa dibukanya?',
  },
  SkeletonKey: {
    name: 'kunci tengkorak',
    info: 'Kunci ini kelihatan serius: kepalanya berbentuk tengkorak. Mungkin bisa membuka pintu yang serius juga.',
  },
} satisfies Translation<typeof en, 'id'>;
