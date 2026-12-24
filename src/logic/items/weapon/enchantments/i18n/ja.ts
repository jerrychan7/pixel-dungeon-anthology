// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '致死の{item}',
  },
  Fire: {
    name: '猛炎の{item}',
  },
  Horror: {
    name: '怪異の{item}',
  },
  Instability: {
    name: '不定の{item}',
  },
  Leech: {
    name: '吸血の{item}',
  },
  Luck: {
    name: '強運の{item}',
  },
  Paralysis: {
    name: '衝撃の{item}',
  },
  Poison: {
    name: '毒液の{item}',
  },
  Shock: {
    name: '電撃の{item}',
  },
  Slowness: {
    name: '冷却の{item}',
  },
  Tempering: {
    name: '焼き戻しの{item}',
  },
} satisfies Translation<typeof en, 'ja'>;
