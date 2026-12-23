// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify: '你对{item}已经足够熟悉并且可以因此将其完全鉴定。它是{result}。',
    incompatible: '不同属性的魔法相冲突，消除了武器上的附魔！',
    broken: '损坏的{item} :{str}',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
