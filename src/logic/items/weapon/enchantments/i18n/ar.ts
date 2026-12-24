// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} بتعويذة الفتك',
  },
  Fire: {
    name: '{item} بتعويذة اللهب',
  },
  Horror: {
    name: '{item} بتعويذة الرعب',
  },
  Instability: {
    name: '{item} بتعويذة التقلب',
  },
  Leech: {
    name: '{item} بتعويذة مص الدماء',
  },
  Luck: {
    name: '{item} بتعويذة الحظ',
  },
  Paralysis: {
    name: '{item} بتعويذة الشلل',
  },
  Poison: {
    name: '{item} بتعويذة السم',
  },
  Shock: {
    name: '{item} بتعويذة الصعق',
  },
  Slowness: {
    name: '{item} بتعويذة التبريد',
  },
  Tempering: {
    name: '{item} بتعويذة التقسية',
  },
} satisfies Translation<typeof en, 'ar'>;
