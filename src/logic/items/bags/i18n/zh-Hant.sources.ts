// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Keyring.name': ['remixed', 'Keyring_Name'],
  'Keyring.info': {
    from: ['remixed', 'Keyring_Info'],
    edits: [['鑰匙圈', '鑰匙環']],
    reason: '按术语表统一称呼和写法',
  },
  'ScrollHolder.name': ['shattered', 'items.bags.scrollholder.name'],
  'ScrollHolder.info': {
    from: ['remixed', 'ScrollHolder_Info'],
    edits: [
      [
        '你可以把很多卷軸放在裏面，既節省了空間，又保證了它們不會被火所燒毀。',
        '你可以把任意數量的卷軸放進這個筒狀容器。它能節省背包空間，還能保護卷軸不被燒毀。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': {
    from: ['remixed', 'SeedPouch_Info'],
    edits: [['在裏', '在裡']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'WandHolster.name': ['remixed', 'WandHolster_Name'],
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [
      [
        '這個法杖套是由一些有異國情調的動物皮革製成的，它可以裝入%d 枝法杖。',
        '這個纖細的法杖套以某種奇特動物的皮革製成，能緊湊地收納最多{size}根法杖。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
} satisfies TranslationSources<typeof en>;
