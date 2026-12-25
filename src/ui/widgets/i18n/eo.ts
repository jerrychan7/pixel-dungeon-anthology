// Esperanto。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）（均为 GPLv3）。
// 每一条取自哪里见同目录的 eo.sources.ts。2026-12-24 整理。
// 来源里没有的条目是自译，未经母语者审校；改过旧译文的地方见出处。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: 'malplena',
    depth: 'keletaĝo {depth}',
    strength: 'povo {strength}',
    strengthTypical: 'povo {strength} (tipa)',
    tooHeavy: 'tro peza',
    level: 'nivelo {level}',
    equipped: 'surmetita',
    cursed: 'malbenita',
    unidentified: 'neidentigita',
    durability: 'fortikeco {green} el {total}',
    broken: 'rompita',
    separator: ', ',
  },
} satisfies Translation<typeof en, 'eo'>;
