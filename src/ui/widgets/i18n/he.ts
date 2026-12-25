// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: 'ריק',
    depth: 'קומה {depth}',
    strength: 'כוח {strength}',
    strengthTypical: 'כוח {strength} (טיפוסי)',
    tooHeavy: 'כבד מדי',
    level: 'רמה {level}',
    equipped: 'בשימוש',
    cursed: 'מקולל',
    unidentified: 'לא מזוהה',
    durability: 'עמידות {green} מתוך {total}',
    broken: 'במצב שבור',
    separator: ', ',
  },
} satisfies Translation<typeof en, 'he'>;
