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
    info: '你可以把任意數量的卷軸放進這個筒狀容器。它能節省背包空間，還能保護卷軸不被燒毀。',
  },
  SeedPouch: {
    name: '種子袋',
    info: '這個小天鵝絨袋允許你在裡面儲存任何數量的種子，非常的方便。',
  },
  WandHolster: {
    name: '法杖套',
    info: '這個纖細的法杖套以某種奇特動物的皮革製成，能緊湊地收納最多{size}根法杖。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
