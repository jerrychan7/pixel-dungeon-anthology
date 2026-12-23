// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'GoldenKey.name': {
    from: ['shattered', 'items.keys.goldenkey.name'],
    edits: [['chìa khoá vàng', 'chìa khóa vàng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'GoldenKey.info': ['remixed', 'GoldenKey_Info'],
  'IronKey.fromDepth': {
    from: ['remixed', 'IronKey_FromDepth'],
    edits: [['chìa khóa sắt từ độ sâu %d', 'chìa khóa sắt ở tầng {depth}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'IronKey.name': {
    from: ['shattered', 'items.keys.ironkey.name'],
    edits: [['chìa khoá sắt', 'chìa khóa sắt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'IronKey.info': ['shattered', 'items.keys.ironkey.desc'],
  'SkeletonKey.name': {
    from: ['shattered', 'items.artifacts.skeletonkey.name'],
    edits: [['chìa khoá xương', 'chìa khóa xương']],
    reason: '对照英文改正，未经母语者审校',
  },
  'SkeletonKey.info': {
    from: ['remixed', 'SkeletonKey_Info'],
    edits: [
      [
        'Cái chìa khóa này trông rất nghiêm trọng: đầu nó được đúc hình cái sọ. Có lẽ nó có thể mở được cánh cửa quan trọng nào đó.',
        'Cái chìa khóa này trông rất quan trọng: đầu nó được đúc hình cái sọ. Có lẽ nó có thể mở được cánh cửa quan trọng nào đó.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
