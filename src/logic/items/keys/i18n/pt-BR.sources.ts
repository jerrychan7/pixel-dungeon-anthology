// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': {
    from: ['remixed', 'GoldenKey_Info'],
    edits: [
      [
        'de ouro são minúsculos e intrincados. Talvez ele pode abrir alguns cofres fechados!?',
        'dourada são minúsculos e intrincados. Talvez ela possa abrir a fechadura de algum baú?',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['do nível %d', 'de ferro do nível {depth}']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': ['shattered', 'items.keys.ironkey.desc'],
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': ['remixed', 'SkeletonKey_Info'],
} satisfies TranslationSources<typeof en>;
