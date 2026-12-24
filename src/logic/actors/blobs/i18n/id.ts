// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Awan gas pembingung berputar-putar di sini.',
  },
  Fire: {
    tileDesc: 'Api berkobar di sini.',
  },
  Foliage: {
    tileDesc: 'Berkas-berkas cahaya menembus keremangan taman bawah tanah.',
  },
  ParalyticGas: {
    tileDesc: 'Awan gas pelumpuh berputar-putar di sini.',
  },
  SacrificialFire: {
    worthy: '"Persembahanmu layak..." ',
    unworthy: '"Persembahanmu tidak layak..." ',
    reward: '"Persembahanmu layak, begitu pula dirimu!" ',
    tileDesc:
      'Api persembahan menyala di sini. Setiap makhluk yang tersentuh api ini ditandai sebagai persembahan bagi roh-roh dungeon.',
  },
  Marked: {
    name: 'Ditandai untuk dipersembahkan',
  },
  ToxicGas: {
    tileDesc: 'Awan gas beracun kehijauan berputar-putar di sini.',
    died: 'Kamu mati karena gas beracun..',
  },
  WaterOfAwareness: {
    procced:
      'Saat menyesapnya, kamu merasakan pengetahuan mengalir ke dalam pikiranmu. Kini kamu tahu segalanya tentang barang yang kamu pakai. Kamu juga merasakan semua barang di lantai ini dan mengetahui semua rahasianya.',
    tileDesc:
      'Kekuatan pengetahuan terpancar dari air sumur ini. Sesaplah airnya untuk mengungkap semua rahasia barang yang kamu pakai.',
  },
  WaterOfHealth: {
    procced: 'Saat menyesapnya, kamu merasa lukamu sembuh total.',
    tileDesc:
      'Kekuatan penyembuhan terpancar dari air sumur ini. Sesaplah airnya untuk menyembuhkan lukamu dan menghilangkan rasa lapar.',
  },
  WaterOfTransmutation: {
    procced: 'Saat menyesapnya, kamu merasa ada sesuatu yang berubah dalam dirimu.',
    tileDesc:
      'Kekuatan perubahan terpancar dari air sumur ini. Lemparkan sebuah barang ke dalam sumur untuk mengubahnya menjadi barang lain.',
  },
  Web: {
    tileDesc: 'Semuanya di sini tertutup sarang laba-laba tebal.',
  },
} satisfies Translation<typeof en, 'id'>;
