// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': ['espd', 'items.keys.goldenkey.desc'],
  'IronKey.fromDepth': ['espd', 'items.keys.ironkey.depth'],
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': {
    from: ['shattered', 'items.keys.ironkey.desc'],
    edits: [['?', '？']],
    reason: '改用全角问号',
  },
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': ['espd', 'items.keys.skeletonkey.desc'],
} satisfies TranslationSources<typeof en>;
