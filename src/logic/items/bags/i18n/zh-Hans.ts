// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: '钥匙环',
    info: '这是个铜钥匙环，可以让你把所有的钥匙和其他物品分开存放。',
  },
  ScrollHolder: {
    name: '卷轴筒',
    info: '你可以把很多卷轴放在里面，既节省了空间，又保证了它们不会被火烧毁。',
  },
  SeedPouch: {
    name: '种子包',
    info: '这个丝绒制作的小袋子能让你储存任意数量的种子。',
  },
  WandHolster: {
    name: '法杖套',
    info: '这个精致的法杖套是用一种珍稀动物的皮毛制成的。它最多可以放进 {size} 支法杖。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
