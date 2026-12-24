// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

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
    name: '异质{item}',
  },
  Instability: {
    name: '紊乱{item}',
  },
  Leech: {
    name: '血饮{item}',
  },
  Luck: {
    name: '幸运{item}',
  },
  Paralysis: {
    name: '重击之{item}',
  },
  Poison: {
    name: '猛毒{item}',
  },
  Shock: {
    name: '电击{item}',
  },
  Slowness: {
    name: '寒霜{item}',
  },
  Tempering: {
    name: '回火{item}',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
