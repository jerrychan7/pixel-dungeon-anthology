// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify:
      'anda kini sudah cukup biasa dengan {item} anda untuk mengenal pastinya. Ternyata ia {result}.',
    unequipTitle: 'Tanggalkan satu cincin',
    unequipMessage:
      'Anda hanya boleh memakai dua cincin pada satu masa. Tanggalkan salah satu cincin yang dipakai.',
    known: 'Ini ialah {item}',
    tightens: '{item} anda mengetat pada jari anda dengan menyakitkan',
    broken: '{item} rosak',
    unknownName: 'cincin {gem}',
    unknownInfo:
      'Cincin logam ini dihiasi permata {gem} besar yang berkilauan dalam gelap. Siapa tahu apa kesannya apabila dipakai?',
    onFinger: '{desc}\n\n{name} tersarung di jari anda.',
    onFingerCursed:
      '{desc}\n\n{name} tersarung di jari anda, dan kerana ia disumpah, anda tidak berupaya menanggalkannya.',
    lurking:
      '{desc}\n\nAnda dapat rasai kuasa ajaib berunsur kejahatan berlingkar-lingkar di dalam {name}.',
    gems: {
      diamond: 'berlian',
      opal: 'baiduri',
      garnet: 'garnet',
      ruby: 'delima',
      amethyst: 'kecubung',
      topaz: 'topaz',
      onyx: 'oniks',
      tourmaline: 'turmalin',
      emerald: 'zamrud',
      sapphire: 'nilam',
      quartz: 'kuarza',
      agate: 'akik',
    },
  },
  RingOfAccuracy: {
    name: 'Cincin Ketepatan',
    info: 'Cincin ini dapat meningkatkan kebarangkalian pihak musuh terkena pukulan.',
  },
  RingOfDetection: {
    name: 'Cincin Pengesanan',
    info: 'Dengan memakai cincin ini, pemakainya dapat perasan rahsia yang tersembunyi - perangkap dan pintu rahsia - tanpa perlu meluangkan masa mencarinya. Cincin pengesanan yang merosot akan menumpulkan deria anda, menjadikan rahsia lebih sukar disedari walaupun dicari dengan sengaja.',
  },
  RingOfElements: {
    name: 'Cincin Unsur',
    info: 'Cincin ini memberikan ketahanan terhadap pelbagai unsur, seperti api, elektrik, gas dan lain-lain. Ia juga mengurangkan tempoh kesan negatif.',
  },
  RingOfEvasion: {
    name: 'Cincin Pengelakan',
    info: 'Cincin ini dapat meningkatkan peluang mengindari serangan pihak musuh.',
  },
  RingOfHaggler: {
    name: 'Cincin Tawar-Menawar',
    info: 'Sebenarnya cincin ini tidak memberikan sebarang kesan sihir, tetapi ia menunjukkan kepada pekedai dan penjaja bahawa pemiliknya ahli Persatuan Pencuri. Biasanya mereka dengan senang hati memberi diskaun sebagai balasan jaminan kekebalan sementara. Menaik taraf cincin ini tidak memberikan bonus tambahan.',
  },
  RingOfHaste: {
    name: 'Cincin Pantas',
    info: 'Cincin ini mempercepatkan aliran waktu pemakai, membolehkan si pemakai membuat apa jua tindakan lebih pantas.',
  },
  RingOfHerbalism: {
    name: 'Cincin Herba',
    info: 'Cincin ini meningkatkan peluang anda mengumpul embun dan benih daripada rumput yang dipijak.',
  },
  RingOfMending: {
    name: 'Cincin Membaiki',
    info: 'Cincin ini meningkatkan daya pemulihan badan, supaya hayat yang hilang pulih pada kadar lebih pantas. Cincin yang merosot akan mengurangkan atau malah menghentikan pemulihan semula jadi.',
  },
  RingOfPower: {
    name: 'Cincin Kuasa',
    info: 'Tongkat sakti anda menjadi lebih berkuasa dalam medan tenaga yang terpancar daripada cincin ini. Cincin kuasa yang merosot sebaliknya akan melemahkan tongkat sakti anda.',
  },
  RingOfSatiety: {
    name: 'Cincin Kekenyangan',
    info: 'Dengan memakai cincin ini anda boleh bertahan lebih lama tanpa makan. Cincin kekenyangan yang merosot memberi kesan sebaliknya.',
  },
  RingOfShadows: {
    name: 'Cincin Bayang',
    info: 'Musuh kurang perasan kehadiran anda jika anda memakai cincin ini. Cincin bayang yang merosot akan menyedarkan musuh yang sebaliknya mungkin tidak perasan kehadiran anda.',
  },
  RingOfThorns: {
    name: 'Cincin Berduri',
    info: 'Walaupun cincin ini tidak menumbuhkan duri sebenar, musuh yang menyerang anda akan turut cedera sebanyak sebahagian daripada kecederaan yang diberikannya. Menaik taraf cincin ini tidak memberikan bonus tambahan.',
  },
} satisfies Translation<typeof en, 'ms'>;
