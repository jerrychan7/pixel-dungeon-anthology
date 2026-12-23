// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'daging dibakar dengan arang',
    info: 'Kelihatan seperti stik biasa.',
  },
  Food: {
    eaten: 'Makanan itu sedap sekali!',
    name: 'catuan makanan',
    info: 'Tiada apa yang menarik di sini: daging kering, beberapa keping biskut - begitulah.',
  },
  FrozenCarpaccio: {
    name: 'carpaccio beku',
    invisible: 'Anda dapati tangan anda menjadi halimunan!',
    harden: 'Anda rasa kulit anda mengeras!',
    refresh: 'Menyegarkan!',
    better: 'Anda rasa lebih segar!',
    info: 'Sekeping daging mentah beku. Satu-satunya cara memakannya ialah menghiris nipis. Dan dengan cara itu rupanya sedap juga.',
  },
  MysteryMeat: {
    name: 'daging misteri',
    eaten: 'Makanan ini berasa... pelik.',
    hot: 'Alamak panasnya!',
    legs: 'Anda tidak dapat merasakan kaki anda!',
    notWell: 'Anda rasa tidak sedap badan.',
    stuffed: 'Anda sudah kekenyangan.',
    info: 'Makanlah tetapi tanggung risiko sendiri!',
  },
  OverpricedRation: {
    name: 'catuan makanan terlalu mahal',
    eaten: 'Makanan itu rasanya boleh tahan.',
    info: 'Rupanya sama seperti catuan makanan biasa tetapi lebih kecil.',
  },
  Pasty: {
    name: 'pastri',
    info: 'Ini pastri Cornish asli dengan inti tradisional daging lembu dan ubi kentang.',
  },
} satisfies Translation<typeof en, 'ms'>;
