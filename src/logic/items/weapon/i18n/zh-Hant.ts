// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify: '你現在對於你的{item}足夠熟悉以鑑定它。它是{result}。',
    incompatible: '不同屬性的魔法相沖突，消除了武器上的附魔!',
    broken: '損壞的{item} :{str}',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
