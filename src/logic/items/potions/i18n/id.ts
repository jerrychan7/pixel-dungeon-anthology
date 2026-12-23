// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: 'Ramuan berbahaya!',
    beneficialTitle: 'Ramuan berguna',
    yes: 'Ya, aku tahu apa yang kulakukan',
    no: 'Tidak, aku berubah pikiran',
    sureDrink: 'Yakin mau meminumnya? Biasanya ramuan seperti ini sebaiknya dilemparkan ke musuh.',
    sureThrow: 'Yakin mau melemparnya? Biasanya lebih masuk akal jika diminum.',
    shatter: 'Labunya pecah dan cairan {color} terpercik tanpa membahayakan',
    unknownName: 'ramuan {color}',
    unknownInfo:
      'Labu ini berisi cairan {color} yang berpusar. Siapa tahu apa jadinya jika diminum atau dilempar?',
    colors: {
      turquoise: 'toska',
      crimson: 'merah tua',
      azure: 'biru langit',
      jade: 'giok',
      golden: 'emas',
      magenta: 'magenta',
      charcoal: 'arang',
      ivory: 'gading',
      amber: 'ambar',
      bistre: 'cokelat tua',
      indigo: 'nila',
      silver: 'perak',
    },
  },
  PotionOfExperience: {
    name: 'Ramuan Pengalaman',
    desc: 'Pengalaman dari begitu banyak pertempuran yang disarikan menjadi cairan; tegukan ini langsung menaikkan level pengalamanmu.',
  },
  PotionOfFrost: {
    name: 'Ramuan Pembekuan',
    desc: 'Begitu terkena udara terbuka, zat ini menguap menjadi awan beku yang membuat makhluk apa pun yang menyentuhnya membeku di tempat, tidak bisa bertindak maupun bergerak.',
  },
  PotionOfHealing: {
    name: 'Ramuan Penyembuhan',
    desc: 'Eliksir yang langsung memulihkan HP-mu sampai penuh dan menyembuhkan racun.',
    apply: 'Lukamu sembuh total.',
  },
  PotionOfInvisibility: {
    name: 'Ramuan Tak Terlihat',
    desc: 'Meminum ramuan ini membuatmu tak terlihat untuk sementara. Selama kamu tak terlihat, musuh tidak bisa melihatmu. Menyerang musuh, atau memakai tongkat maupun gulungan di depan mata musuh, akan menghilangkan efeknya.',
    apply: 'Kamu melihat tanganmu menjadi tak terlihat!',
  },
  PotionOfLevitation: {
    name: 'Ramuan Melayang',
    desc: 'Meminum cairan aneh ini membuatmu melayang di udara, sehingga bisa dengan mudah melintas di atas jebakan. Namun api dan gas memenuhi udara dan tidak bisa dihindari saat melayang.',
    apply: 'Kamu melayang ke udara!',
  },
  PotionOfLiquidFlame: {
    name: 'Ramuan Api Cair',
    desc: 'Labu ini berisi senyawa tidak stabil yang akan menyambar menjadi api begitu terkena udara terbuka.',
  },
  PotionOfMight: {
    name: 'Ramuan Kehebatan',
    apply: 'Kekuatan baru mengalir deras di tubuhmu.',
    desc: 'Ramuan kuat ini akan bergerak melalui ototmu, secara permanen meningkatkan kekuatanmu sebanyak satu poin dan HP sebanyak lima poin.',
    status: '+1 Kekuatan, +5 HP',
  },
  PotionOfMindVision: {
    name: 'Ramuan Penglihatan Pikiran',
    desc: 'Setelah meminumnya, pikiranmu selaras dengan jejak batin makhluk di kejauhan, sehingga kamu bisa merasakan kehadiran makhluk hidup di balik dinding. Ramuan ini juga membuatmu bisa melihat menembus dinding dan pintu di dekatmu.',
    others: 'Entah bagaimana kamu bisa merasakan kehadiran pikiran makhluk lain!',
    alone: 'Kamu dapat merasakan bahwa kamu sendirian di lantai ini sekarang.',
  },
  PotionOfParalyticGas: {
    name: 'Ramuan Gas Pelumpuh',
    desc: 'Begitu terkena udara terbuka, cairan di labu ini menguap menjadi kabut kuning yang membuat mati rasa. Siapa pun yang menghirupnya langsung lumpuh dan tetap tidak bisa bergerak beberapa saat setelah awannya hilang. Ramuan ini bisa dilempar ke musuh yang jauh agar mereka terkena gasnya.',
  },
  PotionOfPurity: {
    name: 'Ramuan Pemurnian',
    desc: 'Reagen ini dengan cepat menetralkan semua gas berbahaya di area efeknya. Meminumnya memberimu kekebalan sementara terhadap gas semacam itu.',
    freshness: 'Kamu merasakan kesegaran yang tidak biasa di udara.',
    noSmell: 'Kamu telah berhenti mencium bau apa pun!',
  },
  PotionOfStrength: {
    name: 'Ramuan Kekuatan',
    desc: 'Cairan dahsyat ini mengalir ke otot-ototmu, menambah Kekuatan satu poin secara permanen.',
    apply: 'Kekuatan baru mengalir deras di tubuhmu.',
    status: '+1 Kekuatan',
  },
  PotionOfToxicGas: {
    name: 'Ramuan Gas Beracun',
    desc: 'Membuka atau memecahkan kaca bertekanan ini akan membuat isinya meledak menjadi awan gas beracun hijau yang mematikan. Kamu mungkin lebih memilih melemparkannya ke musuh yang jauh daripada membukanya dengan tangan.',
  },
} satisfies Translation<typeof en, 'id'>;
