// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: 'Tongkat {wood} yang tipis ini terasa hangat saat disentuh. Siapa tahu apa jadinya jika dipakai?',
    damage:
      'Saat tongkat ini dipakai sebagai senjata jarak dekat, kerusakan rata-ratanya {damage} poin per pukulan.',
    weapon: 'Kamu bisa memakai tongkat ini sebagai senjata jarak dekat.',
    fizzles: 'tongkatmu hanya berdesis; sepertinya muatannya habis',
    selfTarget: 'Kamu tidak bisa membidik dirimu sendiri',
    identify: 'Kamu kini cukup mengenal {item} milikmu.',
    merged: 'kamu menggabungkan dua tongkatmu menjadi satu: {item}',
    selectToMerge: 'Pilih tongkat untuk digabungkan',
    prompt: 'Pilih arah tembakan',
    broken: '{item} rusak',
    unknownName: 'tongkat {wood}',
    woods: {
      holly: 'holly',
      yew: 'yew',
      ebony: 'kayu hitam',
      cherry: 'ceri',
      teak: 'jati',
      rowan: 'rowan',
      willow: 'dedalu',
      mahogany: 'mahoni',
      bamboo: 'bambu',
      purpleheart: 'purpleheart',
      oak: 'ek',
      birch: 'birch',
    },
  },
  WandOfAmok: {
    name: 'Tongkat Amuk',
    nothing: 'tidak terjadi apa-apa',
    info: 'Cahaya ungu dari tongkat ini membuat sasarannya mengamuk dan menyerang makhluk acak di sekitarnya.',
  },
  WandOfAvalanche: {
    name: 'Tongkat Longsor',
    killed: 'Kamu membunuh dirimu sendiri dengan Tongkat Longsor milikmu...',
    info: 'Saat lecutan tongkat ini mengenai dinding (atau rintangan padat lain), terjadi longsoran batu yang melukai dan melumpuhkan sesaat semua makhluk di area yang terkena.',
  },
  WandOfBlink: {
    name: 'Tongkat Kedip',
    info: 'Tongkat ini memungkinkanmu berteleportasi ke arah yang dipilih. Makhluk dan penghalang berupa benda mati akan menahan teleportasi itu.',
  },
  WandOfDisintegration: {
    name: 'Tongkat Penghancur',
    info: 'Tongkat ini memancarkan sinar energi penghancur yang menembus semua makhluk di jalurnya. Makin banyak sasaran yang kena, makin besar kerusakan pada masing-masing.',
  },
  WandOfFirebolt: {
    name: 'Tongkat Api',
    killed: 'Kamu membunuh dirimu sendiri dengan Tongkat Api milikmu...',
    info: 'Tongkat ini melepaskan semburan api sihir. Ia menyulut medan yang mudah terbakar, serta melukai dan membakar makhluk yang terkena.',
  },
  WandOfFlock: {
    baa1: 'Mbeek!',
    baa2: 'Mbeek?',
    baa3: 'Mbeek.',
    baa4: 'Mbeek...',
    name: 'Tongkat Kawanan',
    info: 'Sekali kibasan tongkat ini memanggil sekawanan domba sihir, yang menjadi rintangan sementara yang tak bisa ditembus.',
    sheep: 'domba',
    sheepInfo:
      'Ini domba sihir. Apa ajaibnya? Kamu tidak bisa membunuhnya. Ia akan berdiri di sana sampai lenyap secara ajaib, sambil terus memamah biak dengan tatapan kosong.',
  },
  WandOfLightning: {
    name: 'Tongkat Petir',
    killed: 'Kamu membunuh dirimu sendiri dengan Tongkat Petir milikmu...',
    info: 'Tongkat ini memunculkan busur listrik mematikan yang melukai beberapa makhluk yang berdiri berdekatan.',
  },
  WandOfMagicMissile: {
    selectWand: 'Pilih tongkat untuk ditingkatkan',
    disenchanted:
      'kamu melucuti sihir Tongkat Misil Sihir dan memakai sarinya untuk meningkatkan {item} milikmu',
    name: 'Tongkat Misil Sihir',
    killed: 'Kamu membunuh dirimu sendiri dengan Tongkat Misil Sihir milikmu...',
    info: 'Tongkat ini meluncurkan misil energi sihir murni yang menimbulkan kerusakan sedang pada sasaran.',
  },
  WandOfPoison: {
    name: 'Tongkat Racun',
    nothing: 'tidak terjadi apa-apa',
    info: 'Semburan keji dari sepotong kayu bengkok ini melumuri sasarannya dengan bisa mematikan. Makhluk yang keracunan akan terluka secara berkala sampai efeknya berakhir. Lama efeknya bertambah sesuai level tongkat.',
  },
  WandOfReach: {
    transported: 'Secara ajaib kamu memindahkan {item} ke dalam tas punggungmu',
    name: 'Tongkat Jangkau',
    info: 'Tongkat serbaguna ini bisa dipakai untuk meraih benda dari jauh dan bertukar tempat dengan musuh. Gelombang daya sihirnya memengaruhi semua petak yang dilaluinya: memicu jebakan, menginjak rata tumbuhan tinggi, membuka pintu yang tertutup, dan menutup pintu yang terbuka.',
  },
  WandOfRegrowth: {
    name: 'Tongkat Pertumbuhan',
    nothing: 'tidak terjadi apa-apa',
    info: '"Saat kehidupan berakhir, kehidupan baru selalu mulai tumbuh... Siklus abadi itu selalu bertahan!"',
  },
  WandOfSlowness: {
    name: 'Tongkat Pelambat',
    nothing: 'tidak terjadi apa-apa',
    info: 'Tongkat ini membuat makhluk bergerak dan menyerang dengan kecepatan setengah dari biasanya sampai efeknya berakhir',
  },
  WandOfTeleportation: {
    name: 'Tongkat Teleportasi',
    teleported: '{name} memindahkan {target} ke suatu tempat',
    nothing: 'tidak terjadi apa-apa',
    info: 'Semburan tongkat ini memindahkan makhluk, di luar kemauannya, ke tempat acak di lantai ini.',
  },
} satisfies Translation<typeof en, 'id'>;
