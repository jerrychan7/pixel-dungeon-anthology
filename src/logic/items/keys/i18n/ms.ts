// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'kunci emas',
    info: 'Gigi pada kunci emas ini kecil dan rumit. Mungkin ia boleh membuka mangga sebuah peti?',
  },
  IronKey: {
    fromDepth: 'kunci besi dari aras {depth}',
    name: 'kunci besi',
    info: 'Gigi kunci besi purba ini sudah haus; tali kulitnya lusuh dimamah usia. Pintu manakah yang mungkin dibukanya?',
  },
  SkeletonKey: {
    name: 'kunci rangka',
    info: 'Kunci ini nampak serius: kepalanya berbentuk tengkorak. Mungkin ia boleh membuka pintu yang serius juga.',
  },
} satisfies Translation<typeof en, 'ms'>;
