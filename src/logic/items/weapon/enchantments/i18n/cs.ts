// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} Smrti',
  },
  Fire: {
    name: '{item} Zapálení',
  },
  Horror: {
    name: '{item} Zastrašení',
  },
  Instability: {
    name: '{item} Nestálosti',
  },
  Leech: {
    name: '{item} Vysátí',
  },
  Luck: {
    name: '{item} Štěstí',
  },
  Paralysis: {
    name: '{item} Omráčení',
  },
  Poison: {
    name: '{item} Otrávení',
  },
  Shock: {
    name: '{item} Probíjení',
  },
  Slow: {
    name: '{item} Ochlazení',
  },
  Tempering: {
    name: 'kalený předmět: {item}',
  },
} satisfies Translation<typeof en, 'cs'>;
