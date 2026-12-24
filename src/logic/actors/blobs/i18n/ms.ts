// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Awan gas kekeliruan berpusar di sini.',
  },
  Fire: {
    tileDesc: 'Api sedang marak di sini.',
  },
  Foliage: {
    tileDesc: 'Sinaran cahaya menembusi kemuraman taman bawah tanah ini.',
  },
  ParalyticGas: {
    tileDesc: 'Awan gas kelumpuhan berpusar di sini.',
  },
  SacrificialFire: {
    worthy: '"Korban kamu layak diterima..." ',
    unworthy: '"Korban kamu tidak layak..." ',
    reward: '"Korban kamu layak, begitu juga diri kamu!" ',
    tileDesc:
      'Api korban menyala di sini. Setiap makhluk yang disentuh api ini ditandai sebagai persembahan kepada roh-roh kurungan bawah tanah.',
  },
  Marked: {
    name: 'Ditanda untuk dikorbankan',
  },
  ToxicGas: {
    tileDesc: 'Awan hijau gas toksik berpusar di sini.',
    died: 'Anda mati akibat gas toksik..',
  },
  WaterOfAwareness: {
    procced:
      'Sebaik anda menghirupnya, anda dapat rasakan pengetahuan mengalir ke dalam fikiran anda. Kini anda tahu segala-galanya tentang item yang anda pakai. Anda juga dapat mengesan semua item di aras ini dan mengetahui semua rahsianya.',
    tileDesc:
      'Kuasa pengetahuan memancar dari air perigi ini. Hirup airnya untuk mendedahkan semua rahsia item yang anda pakai.',
  },
  WaterOfHealth: {
    procced: 'Sebaik anda menghirupnya, anda rasa luka anda sembuh sepenuhnya.',
    tileDesc:
      'Kuasa kesihatan memancar dari air perigi ini. Hirup airnya untuk menyembuhkan luka anda dan menghilangkan rasa lapar.',
  },
  WaterOfTransmutation: {
    procced: 'Sebaik anda menghirupnya, anda rasa ada sesuatu yang berubah dalam diri anda.',
    tileDesc:
      'Kuasa perubahan memancar dari air perigi ini. Lempar satu item ke dalam perigi untuk menjelmakannya menjadi benda lain.',
  },
  Web: {
    tileDesc: 'Segalanya di sini diliputi dengan sawang yang tebal.',
  },
} satisfies Translation<typeof en, 'ms'>;
