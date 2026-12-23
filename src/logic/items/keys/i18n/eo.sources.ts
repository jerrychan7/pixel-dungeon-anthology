// 每条Esperanto出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': { own: '自译，未经母语者审校' },
  'IronKey.fromDepth': { own: '自译，未经母语者审校' },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': ['shattered', 'items.keys.ironkey.desc'],
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
