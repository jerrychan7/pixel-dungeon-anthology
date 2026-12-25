// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: 'فارغ',
    depth: 'الطابق {depth}',
    strength: 'القوة {strength}',
    strengthTypical: 'القوة {strength} (المعتادة)',
    tooHeavy: 'ثقيل جدًا',
    level: 'المستوى {level}',
    equipped: 'مجهّز',
    cursed: 'ملعون',
    unidentified: 'غير معروف',
    durability: 'المتانة {green} من {total}',
    broken: 'تالف',
    separator: '، ',
  },
} satisfies Translation<typeof en, 'ar'>;
