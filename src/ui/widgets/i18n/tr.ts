// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: 'boş',
    depth: '{depth}. kat',
    strength: 'güç {strength}',
    strengthTypical: 'güç {strength} (tipik)',
    tooHeavy: 'çok ağır',
    level: 'seviye {level}',
    equipped: 'kuşanılmış',
    cursed: 'lanetli',
    unidentified: 'tanımlanmamış',
    durability: 'dayanıklılık {green}/{total}',
    broken: 'kırık',
    separator: ', ',
  },
} satisfies Translation<typeof en, 'tr'>;
