// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Peti kristal',
    inside:
      'Kamu bisa melihat {item} di dalamnya, tetapi untuk membuka peti ini kamu perlu kunci emas.',
    unknown: 'Kamu tidak tahu ada apa di sana.',
    nothing: 'Tidak ada apa-apa di sini.',
    sale: 'DIJUAL: {item} - {price}g',
    chest: 'Peti',
    lockedChest: 'Peti terkunci',
    tomb: 'Kuburan',
    skeleton: 'Kerangka mayat',
    wontKnow: 'Kamu tidak akan tahu isinya sampai membukanya!',
    owner:
      'Makam kuno ini mungkin berisi sesuatu yang berguna, tetapi pemiliknya pasti akan keberatan jika diperiksa.',
    remains:
      'Semua itu adalah peninggalan dari salah satu pendahulumu. Tidak ada salahnya mengecek mungkin ada sesuatu yang berguna.',
    needKey:
      'Kamu tidak akan tahu isinya sampai membukanya! Tetapi untuk membukanya kamu perlu kunci emas.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: 'Level {level} {className}',
  },
} satisfies Translation<typeof en, 'id'>;
