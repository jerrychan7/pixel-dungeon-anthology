// uk 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: 'порожньо',
    depth: 'поверх {depth}',
    strength: 'сила {strength}',
    strengthTypical: 'сила {strength} (типово)',
    tooHeavy: 'заважке',
    level: 'рівень {level}',
    equipped: 'надягнуто',
    cursed: 'прокляте',
    unidentified: 'не розпізнано',
    durability: 'міцність {green} з {total}',
    broken: 'зламано',
    separator: ', ',
  },
} satisfies Translation<typeof en, 'uk'>;
