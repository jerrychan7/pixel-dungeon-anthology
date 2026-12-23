// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'Lempar benih ini ke tempat anda mahu menanam {plant}.\n\n{desc}',
    seedOf: 'benih {plant}',
  },
  Dreamweed: {
    name: 'Rumpai Mimpi',
    desc: 'Sebaik disentuh, Rumpai Mimpi mengeluarkan awan gas mengelirukan yang bergemerlapan.',
  },
  Earthroot: {
    name: 'Akar Tanah',
    desc: 'Sebaik sahaja seseorang menyentuh Akar Tanah, akarnya akan membentuk sejenis zirah semula jadi di sekelilingnya.',
  },
  EarthrootArmor: {
    name: 'Zirah Herba',
  },
  Fadeleaf: {
    name: 'Daun Lenyap',
    desc: 'Menyentuh Daun Lenyap akan memindahkan sesiapa sahaja ke lokasi rawak dalam aras yang sama.',
  },
  Firebloom: {
    name: 'Bebunga Api',
    desc: 'Bila seseorang menyentuh Bebunga Api, ia akan meledak menjadi api.',
  },
  Icecap: {
    name: 'Tudung Ais',
    desc: 'Sebaik disentuh, Tudung Ais mengeluarkan debunga yang membekukan segala-galanya di sekitarnya.',
  },
  Rotberry: {
    name: 'Rotberi',
    desc: 'Buah beri pokok renik ini rasanya seperti maut yang manis, manis sekali.',
    roar: 'Benih ini mengeluarkan tempikan yang bergema di serata kurungan bawah tanah!',
  },
  Sorrowmoss: {
    name: 'Lumut Duka',
    desc: 'Lumut Duka ialah sejenis bunga (bukan lumut) dengan kelopak setajam pisau cukur, disaluti bisa yang membawa maut.',
  },
  Sungrass: {
    name: 'Rumput Suria',
    desc: 'Rumput Suria terkenal dengan khasiat penyembuhan getahnya.',
  },
  SungrassHealth: {
    name: 'Penyembuhan herba',
  },
} satisfies Translation<typeof en, 'ms'>;
