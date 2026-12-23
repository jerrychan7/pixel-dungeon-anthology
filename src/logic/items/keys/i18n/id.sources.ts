// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': {
    from: ['remixed', 'GoldenKey_Info'],
    edits: [
      [
        'Takik pada kunci emas ini kecil dan rumit. Mungkin itu bisa membuka peti yang di kunci?',
        'Gerigi pada kunci emas ini kecil dan rumit. Mungkin bisa membuka gembok suatu peti?',
      ],
    ],
    reason: '钥匙描述直译不通',
  },
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['Kunci besi dari kedalaman %d', 'kunci besi dari lantai {depth}']],
    reason: '钥匙描述直译不通',
  },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': {
    from: ['remixed', 'IronKey_Info'],
    edits: [
      [
        'Takik pada kunci besi kuno ini sudah usang; tali kulitnya rusak dimakan usia. Pintu apa yang mungkin terbuka?',
        'Gerigi kunci besi kuno ini sudah sangat aus; tali kulitnya lapuk dimakan usia. Pintu apa yang bisa dibukanya?',
      ],
    ],
    reason: '钥匙描述直译不通',
  },
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': {
    from: ['remixed', 'SkeletonKey_Info'],
    edits: [
      [
        'terlihat serius: kepalanya berbentuk seperti tengkorak. Mungkin itu bisa membuka pintu yang serius.',
        'kelihatan serius: kepalanya berbentuk tengkorak. Mungkin bisa membuka pintu yang serius juga.',
      ],
    ],
    reason: '钥匙描述直译不通',
  },
} satisfies TranslationSources<typeof en>;
