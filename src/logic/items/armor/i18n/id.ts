// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '{item} milikmu mengencangkan dirinya di sekelilingmu dengan menyakitkan',
    identify:
      'sekarang kamu sudah mengenal {item} milikmu dengan cukup baik untuk mengenalinya. Ini adalah {result}.',
    broken: '{item} rusak :{str}',
    incompatible: 'Interaksi antara jenis sihir yang berbeda telah menghapus glyph pada zirah ini!',
    enchanted: 'Ini telah disihir.',
    absorb: '\n\n{name} ini menyerap kerusakan hingga {absorb} poin per serangan. ',
    encumberedWorn:
      '\n\nKarena Kekuatanmu kurang, kecepatan gerak dan kemampuan pertahananmu berkurang. ',
    encumberedUnworn:
      '\n\nKarena Kekuatanmu kurang, memakai zirah ini akan mengurangi kecepatan gerak dan kemampuan pertahananmu. ',
    typical:
      '\n\n{name} pada umumnya menyerap kerusakan hingga {absorb} poin per serangan  dan membutuhkan {str} poin Kekuatan. ',
    tooHeavy: 'Zirah ini mungkin terlalu berat untukmu. ',
    wearing: '\n\nKamu sedang memakai {name}.',
    wearingCursed:
      '\n\nKamu sedang memakai {name}, dan karena terkutuk, kamu tidak berdaya melepaskannya.',
    lurking: '\n\nKamu bisa merasakan sihir jahat bersembunyi di dalam {name}.',
  },
  ClassArmor: {
    lowHealth: 'HP-mu terlalu rendah!',
    notEquipped: 'Kamu harus memakai zirah ini untuk menggunakan kekuatan khususnya!',
    info: 'Benda ini kelihatan keren!',
  },
  ClothArmor: {
    name: 'zirah kain',
    info: 'Zirah ringan ini memberi perlindungan dasar.',
  },
  HuntressArmor: {
    noEnemies: 'Tidak ada musuh yang terlihat',
    notHuntress: 'Hanya pemburu yang bisa memakai zirah ini!',
    name: 'jubah pemburu',
    info: 'Pemburu dengan jubah seperti ini bisa menciptakan kipas bilah spektral. Setiap bilah mengincar satu musuh dalam bidang pandang pemburu, dengan kerusakan yang bergantung pada senjata jarak dekat yang sedang dipakainya.',
  },
  LeatherArmor: {
    name: 'zirah kulit',
    info: 'Zirah dari kulit monster yang disamak. Tidak seringan zirah kain, tetapi perlindungannya lebih baik.',
  },
  MageArmor: {
    notMage: 'Hanya penyihir yang bisa memakai zirah ini!',
    name: 'jubah penyihir',
    info: 'Dengan memakai jubah indah ini, penyihir bisa merapal mantra tanah leleh: semua musuh dalam bidang pandangnya akan terbakar sekaligus tidak bisa bergerak.',
  },
  MailArmor: {
    name: 'zirah rantai',
    info: 'Logam-logam saling terhubung menciptakan zirah yang cukup kuat dan fleksibel.',
  },
  PlateArmor: {
    name: 'lempeng zirah',
    info: 'Lempengan logam yang sangat besar disatukan menjadi zirah yang memberi perlindungan tak tertandingi bagi petualang yang cukup kuat menahan beratnya.',
  },
  RogueArmor: {
    fov: 'Kamu hanya bisa melompat ke tempat kosong dalam bidang pandangmu',
    notRogue: 'Hanya pengembara yang bisa memakai zirah ini!',
    name: 'busana pengembara',
    prompt: 'Pilih tempat tujuan lompatan',
    info: 'Dengan memakai busana gelap ini, pengembara bisa melakukan trik yang disebut "bom asap" (walaupun tanpa bahan peledak sungguhan): ia membutakan musuh yang bisa melihatnya lalu melompat menyingkir.',
  },
  ScaleArmor: {
    name: 'zirah sisik',
    info: 'Sisik logam yang dijahit pada rompi kulit menghasilkan zirah yang lentur tetapi melindungi.',
  },
  WarriorArmor: {
    notWarrior: 'Hanya pejuang yang bisa memakai zirah ini!',
    name: 'setelan zirah pejuang',
    prompt: 'Pilih arah lompatan',
    info: 'Walaupun tampak berat, zirah ini membuat pejuang bisa melakukan lompatan heroik ke tempat sasaran dan menghantam tanah sehingga semua musuh di sekitarnya lumpuh sesaat.',
  },
} satisfies Translation<typeof en, 'id'>;
