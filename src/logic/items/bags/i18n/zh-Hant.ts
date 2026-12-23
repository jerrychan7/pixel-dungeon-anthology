// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: '鑰匙環',
    info: '這是一個銅鑰匙環，它能讓你將你的鑰匙和其他物品分開存放。',
  },
  ScrollHolder: {
    name: '卷軸筒',
    info: '你可以把很多卷軸放在裏面，既節省了空間，又保證了它們不會被火所燒毀。',
  },
  SeedPouch: {
    name: '種子袋',
    info: '這個小天鵝絨袋允許你在裏面儲存任何數量的種子，非常的方便。',
  },
  WandHolster: {
    name: '法杖套',
    info: '這個法杖套是由一些有異國情調的動物皮革製成的，它可以裝入{size} 枝法杖。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
