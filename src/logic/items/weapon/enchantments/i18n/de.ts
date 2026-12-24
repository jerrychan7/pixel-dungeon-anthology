// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} des Grauens',
  },
  Fire: {
    name: 'Flammen-{item}',
  },
  Horror: {
    name: '{item} des Schreckens',
  },
  Instability: {
    name: '{item} des Chaos',
  },
  Leech: {
    name: '{item} des Vampirs',
  },
  Luck: {
    name: '{item} des Glücks',
  },
  Paralysis: {
    name: '{item} der Lähmung',
  },
  Poison: {
    name: '{item} des Giftes',
  },
  Shock: {
    name: 'Schock-{item}',
  },
  Slowness: {
    name: 'Frost-{item}',
  },
  Tempering: {
    name: '{item} der Härtung',
  },
} satisfies Translation<typeof en, 'de'>;
