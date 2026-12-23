// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify:
      'sekarang kamu sudah mengenal {item} milikmu dengan cukup baik untuk mengenalinya. Ini adalah {result}.',
    unequipTitle: 'Lepas satu cincin',
    unequipMessage:
      'Kamu hanya bisa memakai dua cincin sekaligus. Lepaskan salah satu cincin yang kamu pakai.',
    known: 'Ini adalah {item}',
    tightens: '{item} milikmu mengetat di jarimu dengan menyakitkan',
    broken: '{item} rusak',
    unknownName: 'cincin {gem}',
    unknownInfo:
      'Cincin logam ini berhiaskan permata {gem} besar yang berkilauan dalam gelap. Siapa tahu apa efeknya jika dipakai?',
    onFinger: '{desc}\n\n{name} terpasang di jarimu.',
    onFingerCursed:
      '{desc}\n\n{name} terpasang di jarimu, dan karena terkutuk, kamu tidak berdaya melepaskannya.',
    lurking: '{desc}\n\nKamu bisa merasakan sihir jahat bersembunyi di dalam {name}.',
    gems: {
      diamond: 'berlian',
      opal: 'opal',
      garnet: 'garnet',
      ruby: 'rubi',
      amethyst: 'kecubung',
      topaz: 'topaz',
      onyx: 'oniks',
      tourmaline: 'turmalin',
      emerald: 'zamrud',
      sapphire: 'safir',
      quartz: 'kuarsa',
      agate: 'batu akik',
    },
  },
  RingOfAccuracy: {
    name: 'Cincin Akurasi',
    info: 'Cincin ini meningkatkan peluangmu untuk mengenai musuh.',
  },
  RingOfDetection: {
    name: 'Cincin Deteksi',
    info: 'Dengan memakai cincin ini, pemakainya bisa menyadari rahasia tersembunyi - jebakan dan pintu rahasia - tanpa perlu meluangkan waktu mencari. Cincin deteksi yang mutunya menurun akan menumpulkan indramu, sehingga rahasia makin sulit ditemukan bahkan saat kamu sengaja mencarinya.',
  },
  RingOfElements: {
    name: 'Cincin Elemen',
    info: 'Cincin ini memberi ketahanan terhadap berbagai elemen, seperti api, listrik, gas, dan lain-lain. Cincin ini juga memperpendek durasi efek negatif.',
  },
  RingOfEvasion: {
    name: 'Cincin Penghindaran',
    info: 'Cincin ini meningkatkan peluangmu untuk menghindari serangan musuh.',
  },
  RingOfHaggler: {
    name: 'Cincin Tawar-Menawar',
    info: 'Sebenarnya cincin ini tidak punya efek sihir apa pun, tetapi ia menunjukkan kepada penjaga toko dan pedagang bahwa pemiliknya adalah anggota Serikat Pencuri. Biasanya mereka dengan senang hati memberi potongan harga sebagai ganti jaminan keamanan sementara. Meningkatkan cincin ini tidak memberi bonus tambahan.',
  },
  RingOfHaste: {
    name: 'Cincin Kecepatan',
    info: 'Cincin ini mempercepat aliran waktu pemakainya, sehingga semua tindakan bisa dilakukan sedikit lebih cepat.',
  },
  RingOfHerbalism: {
    name: 'Cincin Herbal',
    info: 'Cincin ini meningkatkan peluangmu mendapatkan embun dan benih dari rumput yang diinjak.',
  },
  RingOfMending: {
    name: 'Cincin Pemulihan',
    info: 'Cincin ini meningkatkan daya regenerasi tubuh, sehingga HP yang hilang pulih lebih cepat. Cincin yang mutunya menurun akan mengurangi atau bahkan menghentikan regenerasi alami.',
  },
  RingOfPower: {
    name: 'Cincin Daya',
    info: 'Tongkatmu akan menjadi lebih ampuh dalam medan energi yang terpancar dari cincin ini. Cincin daya yang mutunya menurun justru akan melemahkan tongkatmu.',
  },
  RingOfSatiety: {
    name: 'Cincin Rasa Kenyang',
    info: 'Dengan memakai cincin ini kamu bisa bertahan lebih lama tanpa makan. Cincin rasa kenyang yang mutunya menurun berefek sebaliknya.',
  },
  RingOfShadows: {
    name: 'Cincin Bayangan',
    info: 'Musuh lebih sulit menyadarimu jika kamu memakai cincin ini. Cincin bayangan yang mutunya menurun akan membangunkan kewaspadaan musuh yang sebenarnya tidak akan menyadari kehadiranmu.',
  },
  RingOfThorns: {
    name: 'Cincin Duri',
    info: 'Walaupun cincin ini tidak menumbuhkan duri sungguhan, musuh yang menyerangmu akan ikut terluka sebesar sebagian dari kerusakan yang ditimbulkannya. Meningkatkan cincin ini tidak memberi bonus tambahan.',
  },
} satisfies Translation<typeof en, 'id'>;
