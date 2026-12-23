// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'GoldenKey.name': ['remixed', 'GoldenKey_Name'],
  'GoldenKey.info': { own: '自译，未经母语者审校' },
  'IronKey.fromDepth': { own: '自译，未经母语者审校' },
  'IronKey.name': { own: '自译，未经母语者审校' },
  'IronKey.info': { own: '自译，未经母语者审校' },
  'SkeletonKey.name': { own: '自译，未经母语者审校' },
  'SkeletonKey.info': {
    from: ['remixed', 'SkeletonKey_Info'],
    edits: [
      [
        'המפתח הזה נראה רציני: ראשו בצורת גולגולת. כנראה שהוא יכול לפתוח דלת רצינית כלשהי.',
        'המפתח הזה נראה רציני: ראשו בצורת גולגולת. כנראה שהוא יכול לפתוח דלת רצינית.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
