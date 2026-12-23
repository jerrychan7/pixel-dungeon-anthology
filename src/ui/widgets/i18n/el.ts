// Ελληνικά。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 el.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: 'κενό',
    depth: 'όροφος {depth}',
    strength: 'δύναμη {strength}',
    strengthTypical: 'δύναμη {strength} (τυπική)',
    tooHeavy: 'πολύ βαρύ',
    level: 'επίπεδο {level}',
    equipped: 'εξοπλισμένο',
    cursed: 'καταραμένο',
    unidentified: 'μη αναγνωρισμένο',
    durability: 'αντοχή {green} από {total}',
    separator: ', ',
  },
} satisfies Translation<typeof en, 'el'>;
