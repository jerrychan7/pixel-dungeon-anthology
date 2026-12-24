// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '死神{item}',
  },
  Fire: {
    name: '烈焰{item}',
  },
  Horror: {
    name: '恐懼{item}',
  },
  Instability: {
    name: '紊亂{item}',
  },
  Leech: {
    name: '吸血{item}',
  },
  Luck: {
    name: '幸運{item}',
  },
  Paralysis: {
    name: '重擊{item}',
  },
  Poison: {
    name: '淬毒{item}',
  },
  Shock: {
    name: '電擊{item}',
  },
  Slowness: {
    name: '寒霜{item}',
  },
  Tempering: {
    name: '回火{item}',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
