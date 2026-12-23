// 每条Nederlands出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': ['remixed', 'GoldenKey_Info'],
  'IronKey.fromDepth': { own: '原译文不能直接用；自译，未经母语者审校' },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': { own: '原译文不能直接用；自译，未经母语者审校' },
  'SkeletonKey.name': { own: '原译文不能直接用；自译，未经母语者审校' },
  'SkeletonKey.info': ['remixed', 'SkeletonKey_Info'],
} satisfies TranslationSources<typeof en>;
