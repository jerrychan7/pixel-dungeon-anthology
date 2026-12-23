// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} של מוות',
  },
  Fire: {
    name: '{item} לוהט',
  },
  Horror: {
    name: '{item} מעולם אחר',
  },
  Instability: {
    name: '{item} לא יציב',
  },
  Leech: {
    name: '{item} ערפדי',
  },
  Luck: {
    name: '{item} בר מזל',
  },
  Paralysis: {
    name: '{item} מהמם',
  },
  Poison: {
    name: '{item} ארסי',
  },
  Shock: {
    name: '{item} מחשמל',
  },
  Slow: {
    name: '{item} מצנן',
  },
  Tempering: {
    name: '{item} מחוסם',
  },
} satisfies Translation<typeof en, 'he'>;
