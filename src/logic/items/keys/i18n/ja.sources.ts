// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': ['remixed', 'GoldenKey_Info'],
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['%d 階層の鉄の鍵', '{depth}階の鉄の鍵']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': ['shattered', 'items.keys.ironkey.desc'],
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': ['remixed', 'SkeletonKey_Info'],
} satisfies TranslationSources<typeof en>;
