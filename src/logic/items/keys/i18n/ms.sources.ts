// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'GoldenKey.name': ['remixed', 'GoldenKey_Name'],
  'GoldenKey.info': {
    from: ['remixed', 'GoldenKey_Info'],
    edits: [
      [
        'kunci tampak kecil dan rumit. Mungkin ia boleh membuka peti berkunci?',
        'pada kunci emas ini kecil dan rumit. Mungkin ia boleh membuka mangga sebuah peti?',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['kedalaman %d', 'aras {depth}']],
    reason: '对照英文订正并统一术语',
  },
  'IronKey.name': ['remixed', 'IronKey_Name'],
  'IronKey.info': {
    from: ['remixed', 'IronKey_Info'],
    edits: [
      [
        'gigi kunci purba ini kelihatan sudah lusuh digunakan; tali kulit kunci ini tampak lusuh dimamah usia. Hmm pintu manakah yang boleh dibuka dengan kunci ini?',
        'Gigi kunci besi purba ini sudah haus; tali kulitnya lusuh dimamah usia. Pintu manakah yang mungkin dibukanya?',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'SkeletonKey.name': ['remixed', 'SkeletonKey_Name'],
  'SkeletonKey.info': {
    from: ['remixed', 'SkeletonKey_Info'],
    edits: [
      [
        'rupanya unik: kepala kunci macam tengkorak. Ia mungkin dapat membuka pintu penting.',
        'nampak serius: kepalanya berbentuk tengkorak. Mungkin ia boleh membuka pintu yang serius juga.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
