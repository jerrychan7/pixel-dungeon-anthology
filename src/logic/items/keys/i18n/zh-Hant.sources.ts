// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': ['remixed', 'GoldenKey_Info'],
  'IronKey.fromDepth': ['remixed', 'IronKey_FromDepth'],
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': {
    from: ['shattered', 'items.keys.ironkey.desc'],
    edits: [
      ['損;', '損；'],
      ['呢?', '呢？'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': {
    from: ['remixed', 'SkeletonKey_Info'],
    edits: [
      [
        '此鑰匙看上來一本正經，它的頭型呈骷髏頭狀。可能能用它打開某些一本正經的門。',
        '這把鑰匙看起來非同小可：鑰匙頭做成骷髏的形狀。它大概能打開某扇重要的門。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
} satisfies TranslationSources<typeof en>;
