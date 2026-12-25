// ru 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: 'пусто',
    depth: 'этаж {depth}',
    strength: 'сила {strength}',
    strengthTypical: 'сила {strength} (обычно)',
    tooHeavy: 'слишком тяжело',
    level: 'уровень {level}',
    equipped: 'надето',
    cursed: 'проклято',
    unidentified: 'не распознано',
    durability: 'прочность {green} из {total}',
    broken: 'сломано',
    separator: ', ',
  },
} satisfies Translation<typeof en, 'ru'>;
