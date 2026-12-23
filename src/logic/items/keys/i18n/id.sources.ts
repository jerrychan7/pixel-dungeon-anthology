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
    reason: '对照英文订正并统一术语',
  },
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['Kunci besi dari kedalaman %d', 'kunci besi dari lantai {depth}']],
    reason: '对照英文订正并统一术语',
  },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': {
    from: ['shattered', 'items.keys.ironkey.desc'],
    edits: [
      [
        'Ukiran di kunci besi kuno ini bagus; tali kulitnya sudah dimakan waktu. Pintu apa yang dapat dibuka dengan ini?',
        'Gerigi kunci besi kuno ini sudah sangat aus; tali kulitnya lapuk dimakan usia. Pintu apa yang bisa dibukanya?',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
