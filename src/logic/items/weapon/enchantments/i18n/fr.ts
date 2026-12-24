// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} sinistre',
  },
  Fire: {
    name: '{item} de feu',
  },
  Horror: {
    name: '{item} de terreur',
  },
  Instability: {
    name: '{item} instable',
  },
  Leech: {
    name: '{item} vampirique',
  },
  Luck: {
    name: '{item} de chance',
  },
  Paralysis: {
    name: '{item} de paralysie',
  },
  Poison: {
    name: '{item} de venin',
  },
  Shock: {
    name: '{item} de foudre',
  },
  Slowness: {
    name: '{item} de givre',
  },
  Tempering: {
    name: '{item} inusable',
  },
} satisfies Translation<typeof en, 'fr'>;
