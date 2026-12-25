// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: 'kosong',
    depth: 'lantai {depth}',
    strength: 'Kekuatan {strength}',
    strengthTypical: 'Kekuatan {strength} (umumnya)',
    tooHeavy: 'terlalu berat',
    level: 'level {level}',
    equipped: 'dipakai',
    cursed: 'terkutuk',
    unidentified: 'belum diidentifikasi',
    durability: 'daya tahan {green} dari {total}',
    broken: 'rusak',
    separator: ', ',
  },
} satisfies Translation<typeof en, 'id'>;
