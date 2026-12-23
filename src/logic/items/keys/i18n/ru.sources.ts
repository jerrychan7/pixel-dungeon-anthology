// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': {
    from: ['remixed', 'GoldenKey_Info'],
    edits: [['Наверное', 'Наверное,']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'IronKey.fromDepth': ['remixed', 'IronKey_FromDepth'],
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': ['shattered', 'items.keys.ironkey.desc'],
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': {
    from: ['remixed', 'SkeletonKey_Info'],
    edits: [['Пожалуй', 'Пожалуй,']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
} satisfies TranslationSources<typeof en>;
