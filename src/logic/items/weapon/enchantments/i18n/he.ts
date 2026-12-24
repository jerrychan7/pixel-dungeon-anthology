// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} של מוות',
  },
  Fire: {
    name: '{item} של להבות',
  },
  Horror: {
    name: '{item} של בעתה',
  },
  Instability: {
    name: '{item} של אי־יציבות',
  },
  Leech: {
    name: '{item} של ערפד',
  },
  Luck: {
    name: '{item} של מזל',
  },
  Paralysis: {
    name: '{item} של הלם',
  },
  Poison: {
    name: '{item} של ארס',
  },
  Shock: {
    name: '{item} של חשמל',
  },
  Slowness: {
    name: '{item} של צינה',
  },
  Tempering: {
    name: '{item} של חיסום',
  },
} satisfies Translation<typeof en, 'he'>;
