// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} Menggerunkan',
  },
  Fire: {
    name: '{item} Berapi',
  },
  Horror: {
    name: '{item} ghaib dahsyat',
  },
  Instability: {
    name: '{item} Tak Stabil',
  },
  Leech: {
    name: '{item} Menghisap',
  },
  Luck: {
    name: '{item} Tuah',
  },
  Paralysis: {
    name: '{item} Memegun',
  },
  Poison: {
    name: '{item} Berbisa',
  },
  Shock: {
    name: '{item} penyengat elektrik',
  },
  Slowness: {
    name: '{item} Sejuk',
  },
  Tempering: {
    name: '{item} disepuh',
  },
} satisfies Translation<typeof en, 'ms'>;
