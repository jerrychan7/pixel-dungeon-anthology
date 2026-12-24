// 越南语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7），为 GPLv3。
// 每一条取自哪里见同目录的 vi.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} tử thần',
  },
  Fire: {
    name: '{item} rực cháy',
  },
  Horror: {
    name: '{item} kỳ dị',
  },
  Instability: {
    name: '{item} bất ổn',
  },
  Leech: {
    name: '{item} hút máu',
  },
  Luck: {
    name: '{item} may mắn',
  },
  Paralysis: {
    name: '{item} gây choáng',
  },
  Poison: {
    name: '{item} độc',
  },
  Shock: {
    name: '{item} gây sốc',
  },
  Slowness: {
    name: '{item} buốt giá',
  },
  Tempering: {
    name: '{item} tôi luyện',
  },
} satisfies Translation<typeof en, 'vi'>;
