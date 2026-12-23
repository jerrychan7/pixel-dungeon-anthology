// 每条Беларуская出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'GoldenKey.name': ['shattered', 'items.keys.goldenkey.name'],
  'GoldenKey.info': { own: '自译，未经母语者审校' },
  'IronKey.fromDepth': { own: '自译，未经母语者审校' },
  'IronKey.name': ['shattered', 'items.keys.ironkey.name'],
  'IronKey.info': {
    from: ['shattered', 'items.keys.ironkey.desc'],
    edits: [['ы папружка вельмі стары', 'ая папружка вельмі старая']],
    reason: '对照英文复查后修改：род «скураны папружка стары»',
  },
  'SkeletonKey.name': ['shattered', 'items.artifacts.skeletonkey.name'],
  'SkeletonKey.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
