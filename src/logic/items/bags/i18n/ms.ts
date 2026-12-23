// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'gelang kunci',
    info: 'Ini gelang kunci tembaga, untuk menyimpan semua kunci anda secara berasingan daripada barang-barang lain.',
  },
  ScrollHolder: {
    name: 'pemegang skrol',
    info: 'Anda boleh memuatkan sebarang bilangan skrol ke dalam bekas tiub ini. Ia menjimatkan ruang beg galas anda dan melindungi skrol daripada api.',
  },
  SeedPouch: {
    name: 'kantung benih',
    info: 'Kantung baldu kecil ini membolehkan anda simpan sejumlah benih di dalamnya. Sangat menyenangkan.',
  },
  WandHolster: {
    name: 'sarung tongkat sakti',
    info: 'Sarung nipis ini diperbuat daripada kulit sejenis haiwan eksotik. Ia boleh membawa sehingga {size} tongkat sakti dengan padat.',
  },
} satisfies Translation<typeof en, 'ms'>;
