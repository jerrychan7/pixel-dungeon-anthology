// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Peti kristal',
    inside:
      'Anda boleh melihat {item} di dalamnya, tetapi untuk membuka peti ini anda perlukan kunci emas.',
    unknown: 'Anda tidak tahu apa yang ada di sana.',
    nothing: 'Tiada apa-apa di sini.',
    sale: 'UNTUK DIJUAL: {item} - {price}g',
    chest: 'Peti',
    lockedChest: 'Peti berkunci',
    tomb: 'Makam',
    skeleton: 'Tulang manusia',
    wontKnow: 'Anda tidak tahu apa-apa di dalamnya sehinggalah anda membukanya!',
    owner:
      'Makam purba ini mungkin mengandungi sesuatu yang berguna, tetapi pemiliknya pasti membantah jika diperiksa.',
    remains:
      'Inilah sahaja yang tinggal daripada salah seorang pendahulu anda. Mungkin berbaloi diperiksa kalau-kalau ada barang berharga.',
    needKey:
      'Anda tidak akan tahu isinya sehingga membukanya! Tetapi untuk membukanya anda perlukan kunci emas.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: 'Tahap {level} {className}',
  },
} satisfies Translation<typeof en, 'ms'>;
