// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'daging panggang',
    info: 'Kelihatannya seperti steik yang lumayan.',
  },
  Food: {
    eaten: 'Makanan itu sangat enak!',
    name: 'jatah makanan',
    info: 'Tidak ada yang istimewa: daging kering, beberapa biskuit - semacam itulah.',
  },
  FrozenCarpaccio: {
    name: 'carpaccio beku',
    invisible: 'Kamu melihat tanganmu menjadi tak terlihat!',
    harden: 'Kamu merasa kulitmu mengeras!',
    refresh: 'Menyegarkan!',
    better: 'Kamu merasa lebih baik!',
    info: 'Sepotong daging mentah beku. Satu-satunya cara memakannya adalah dengan mengirisnya tipis-tipis. Dan dengan cara ini rasanya ternyata enak.',
  },
  MysteryMeat: {
    name: 'daging misterius',
    eaten: 'Makanan itu rasanya... aneh.',
    hot: 'Aduh, panas!',
    legs: 'Kamu tidak dapat merasakan kakimu!',
    notWell: 'Kamu merasa tidak enak badan.',
    stuffed: 'Kamu kenyang.',
    info: 'Makan dengan risikomu sendiri!',
  },
  OverpricedRation: {
    name: 'jatah makanan kemahalan',
    eaten: 'Rasa makanan itu lumayan.',
    info: 'Persis seperti jatah makanan biasa, hanya lebih kecil.',
  },
  Pasty: {
    name: 'pastel',
    info: 'Ini pastel Cornish asli dengan isian tradisional daging sapi dan kentang.',
  },
} satisfies Translation<typeof en, 'id'>;
