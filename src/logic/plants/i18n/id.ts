// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Lemparkan benih ini ke tempat kamu ingin menumbuhkan {plant}.\n\n{desc}',
    seedOf: 'benih {plant}',
  },
  Dreamweed: {
    name: 'Rumput mimpi',
    desc: 'Saat tersentuh, rumput mimpi mengeluarkan awan gas pembingung yang berkilauan.',
  },
  Earthroot: {
    name: 'Akar tanah',
    desc: 'Saat sebuah makhluk menyentuh akar tanah, akarnya akan membentuk semacam zirah alami di sekitarnya.',
  },
  EarthrootArmor: {
    name: 'Zirah herbal',
  },
  Fadeleaf: {
    name: 'Daun hilang',
    desc: 'Menyentuh daun hilang akan memindahkan makhluk apa pun ke tempat acak di lantai ini.',
  },
  Firebloom: {
    name: 'Bunga api',
    desc: 'Saat sesuatu menyentuh bunga api, ia menyambar menjadi api.',
  },
  Icecap: {
    name: 'Tudung es',
    desc: 'Saat tersentuh, tudung es melepaskan serbuk sari yang membekukan segala sesuatu di sekitarnya.',
  },
  Rotberry: {
    name: 'Rotberry',
    desc: 'Buah beri semak ini rasanya seperti kematian yang manis, manis sekali.',
    roar: 'Benih itu mengeluarkan raungan yang bergema di seluruh dungeon!',
  },
  Sorrowmoss: {
    name: 'Lumut kesedihan',
    desc: 'Lumut kesedihan adalah bunga (bukan lumut) dengan kelopak setajam silet yang berlapis racun mematikan.',
  },
  Sungrass: {
    name: 'Rumput matahari',
    desc: 'Rumput matahari terkenal karena getahnya berkhasiat menyembuhkan.',
  },
  SungrassHealth: {
    name: 'Penyembuhan herbal',
  },
} satisfies Translation<typeof en, 'id'>;
