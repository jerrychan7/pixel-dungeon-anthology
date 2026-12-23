// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'gantungan kunci',
    info: 'Ini gantungan kunci tembaga, untuk menyimpan semua kuncimu terpisah dari barang-barang lain.',
  },
  ScrollHolder: {
    name: 'tabung gulungan',
    info: 'Kamu bisa memasukkan gulungan sebanyak apa pun ke wadah tabung ini. Wadah ini menghemat ruang tas punggung dan melindungi gulungan dari api.',
  },
  SeedPouch: {
    name: 'kantong benih',
    info: 'Kantong beludru kecil ini bisa menyimpan benih sebanyak apa pun. Sangat praktis.',
  },
  WandHolster: {
    name: 'sarung tongkat',
    info: 'Sarung ramping ini terbuat dari kulit hewan eksotis. Bisa membawa hingga {size} tongkat dengan ringkas.',
  },
} satisfies Translation<typeof en, 'id'>;
