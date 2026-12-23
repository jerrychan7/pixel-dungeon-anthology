// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Keyring.name': { own: '自译，未经母语者审校' },
  'Keyring.info': ['remixed', 'Keyring_Info'],
  'ScrollHolder.name': ['shattered', 'items.bags.scrollholder.name'],
  'ScrollHolder.info': ['remixed', 'ScrollHolder_Info'],
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': {
    from: ['remixed', 'SeedPouch_Info'],
    edits: [
      [
        'Túi velour nhỏ này cho phép bạn chứa bất kỳ số lượng hạt giống nào trong đó. Rất tiện lợi.',
        'Chiếc túi nhung nhỏ này đựng được bao nhiêu hạt giống cũng được. Rất tiện.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'WandHolster.name': { own: '自译，未经母语者审校' },
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [
      [
        'Bao đựng mảnh mai này làm từ da của một con vật kỳ lạ. Nó cho phép mang gọn gàng tối đa %d gậy.',
        'Chiếc bao thon gọn này làm bằng da một loài thú lạ. Nó cho phép mang gọn tối đa {size} đũa phép.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
