// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '{item} anda mencengkam tubuh anda dengan menyakitkan',
    identify:
      'anda kini sudah cukup biasa dengan {item} anda untuk mengenal pastinya. Ternyata ia {result}.',
    broken: '{item} rosak :{str}',
    incompatible: 'Interaksi pelbagai jenis sihir telah memadam glif di atas zirah ini!',
    enchanted: 'Ia telah disihir.',
    absorb:
      '\n\nZirah ini, {name}, menyerap kecederaan sehingga {absorb} mata bagi setiap serangan. ',
    encumberedWorn:
      '\n\nOleh sebab Kekuatan anda tidak mencukupi, kelajuan pergerakan dan kemahiran pertahanan anda berkurangan. ',
    encumberedUnworn:
      '\n\nOleh sebab Kekuatan anda tidak mencukupi, memakai zirah ini akan mengurangkan kelajuan pergerakan dan kemahiran pertahanan anda. ',
    typical:
      '\n\nBiasanya {name} menyerap kecederaan sehingga {absorb} mata bagi setiap serangan  dan memerlukan {str} mata Kekuatan. ',
    tooHeavy: 'Zirah ini mungkin terlalu berat untuk anda. ',
    wearing: '\n\nAnda sedang memakai {name}.',
    wearingCursed:
      '\n\nAnda sedang memakai {name}, dan kerana ia disumpah, anda tidak berupaya menanggalkannya.',
    lurking: '\n\nAnda dapat rasakan sihir jahat bersembunyi di dalam {name}.',
  },
  ClassArmor: {
    lowHealth: 'Tenaga hayat anda terlalu rendah!',
    notEquipped: 'Anda perlu memakai zirah ini supaya dapat guna kuasa istimewanya!',
    info: 'Benda itu nampak hebat!',
  },
  ClothArmor: {
    name: 'zirah kain',
    info: 'Zirah ringan ini hanya menawarkan perlindungan asas.',
  },
  HuntressArmor: {
    noEnemies: 'Tiada pihak musuh dalam jangkauan pandangan',
    notHuntress: 'Hanya pemburu boleh guna zirah ini!',
    name: 'selubung pemburu',
    info: 'Pemburu yang memakai selubung ini boleh menghasilkan kipas bilah spektrum. Setiap bilah menyasarkan seorang musuh dalam medan pandangan pemburu, dengan kecederaan bergantung pada senjata jarak dekat yang sedang digunakannya.',
  },
  LeatherArmor: {
    name: 'zirah kulit',
    info: 'Zirah yang diperbuat daripada kulit raksasa yang disamak. Tidaklah seringan zirah kain, tetapi memberikan perlindungan yang lebih baik.',
  },
  MageArmor: {
    notMage: 'Hanya ahli sihir boleh guna zirah ini!',
    name: 'jubah ahli sihir',
    info: 'Dengan memakai jubah hebat ini, ahli sihir boleh membaca mantera tanah lebur: semua musuh dalam medan pandangannya akan terbakar dan tidak dapat bergerak pada masa yang sama.',
  },
  MailArmor: {
    name: 'zirah rantai',
    info: 'Gelung-gelung logam yang bersambungan menghasilkan sut zirah yang lasak tetapi lentur.',
  },
  PlateArmor: {
    name: 'zirah plat',
    info: 'Kepingan logam yang sangat besar dicantumkan menjadi sut yang memberikan perlindungan tiada tandingan kepada sesiapa sahaja yang cukup kuat menanggung beratnya.',
  },
  RogueArmor: {
    fov: 'Anda hanya boleh melompat ke lokasi kosong dalam medan pandangan anda',
    notRogue: 'Hanya pengembara boleh guna zirah ini!',
    name: 'pakaian pengembara',
    prompt: 'Pilih satu lokasi untuk melompat',
    info: 'Dengan memakai pakaian gelap ini, pengembara boleh melakukan helah yang dipanggil "bom asap" (walaupun tiada bahan letupan sebenar digunakan): dia membutakan musuh yang dapat melihatnya lalu melompat ke tepi.',
  },
  ScaleArmor: {
    name: 'zirah sisik',
    info: 'Sisik logam yang dijahit pada baju kulit menjadikan zirah yang lentur serta memberi perlindungan yang baik.',
  },
  WarriorArmor: {
    notWarrior: 'Hanya satria boleh guna zirah ini!',
    name: 'suit zirah satria',
    prompt: 'Pilih arah untuk melompat',
    info: 'Walaupun zirah ini kelihatan berat, ia membolehkan satria melakukan lompatan adiwira ke lokasi sasaran dan menghentam tanah untuk memegunkan semua musuh berhampiran.',
  },
} satisfies Translation<typeof en, 'ms'>;
