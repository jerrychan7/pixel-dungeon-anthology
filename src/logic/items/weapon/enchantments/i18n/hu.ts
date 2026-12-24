// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7），为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: 'könyörtelen {item}',
  },
  Fire: {
    name: 'lángoló {item}',
  },
  Horror: {
    name: 'vérfagyasztó {item}',
  },
  Instability: {
    name: 'kiszámíthatatlan {item}',
  },
  Leech: {
    name: 'vérszívó {item}',
  },
  Luck: {
    name: 'szerencsés {item}',
  },
  Paralysis: {
    name: 'bénító {item}',
  },
  Poison: {
    name: 'mérgező {item}',
  },
  Shock: {
    name: 'sokkoló {item}',
  },
  Slowness: {
    name: 'dermesztő {item}',
  },
  Tempering: {
    name: 'edzett {item}',
  },
} satisfies Translation<typeof en, 'hu'>;
