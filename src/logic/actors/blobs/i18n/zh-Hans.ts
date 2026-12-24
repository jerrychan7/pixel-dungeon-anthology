// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: '这里盘绕着一片致眩气体。',
  },
  Fire: {
    tileDesc: '一团火焰正在这里肆虐。',
  },
  Foliage: {
    tileDesc: '光柱刺破了地下花园中的黑暗。',
  },
  ParalyticGas: {
    tileDesc: '这里盘绕着一片麻痹气体。',
  },
  SacrificialFire: {
    worthy: '“你的祭品值得肯定……”',
    unworthy: '“你的祭品不配……”',
    reward: '“你的祭品值得肯定，你也一样！”',
    tileDesc: '祭火在此燃烧。任何碰到这团火焰的生物都会被标记为献给地牢之灵的祭品。',
  },
  Marked: {
    name: '献祭标记',
  },
  ToxicGas: {
    tileDesc: '这里盘绕着一片发绿的毒气。',
    died: '你被毒气毒死了……',
  },
  WaterOfAwareness: {
    procced:
      '在你小酌一口时，你感觉到知识涌入了你的头脑。现在你对已装备的物品了如指掌。同时，你察觉到了这一层所有的道具，并且掌握了它们的秘密。',
    tileDesc: '智慧的力量正从这口井的水里涌出。喝下井水能揭示所有已装备物品的秘密。',
  },
  WaterOfHealth: {
    procced: '你小酌一口后，立刻感到所有伤口都痊愈了。',
    tileDesc: '生命的力量从井里涌出。喝下井水能在治愈伤口的同时填饱肚子。',
  },
  WaterOfTransmutation: {
    procced: '你小酌一口后，感觉自己身上起了某种变化。',
    tileDesc: '变化的力量从这口井的水中散发出来。把一件东西扔进井里，它就能变成别的东西。',
  },
  Web: {
    tileDesc: '这里所有东西都被厚厚的蜘蛛网覆盖着。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
