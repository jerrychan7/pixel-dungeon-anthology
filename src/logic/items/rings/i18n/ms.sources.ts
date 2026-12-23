// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Ring.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        'biasa dengan %1$s anda untuk mengecamnya. Ia adalah %2$s.',
        'cukup biasa dengan {item} anda untuk mengenal pastinya. Ternyata ia {result}.',
      ],
    ],
    reason: 'mengecam 在马来语里常指谴责，鉴定统一叫 kenal pasti',
  },
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.known': ['remixed', 'Ring_BuffKnown'],
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [
      [
        '%s anda menjerut jari anda dengan kesakitan',
        '{item} anda mengetat pada jari anda dengan menyakitkan',
      ],
    ],
    reason: 'menjerut anda dengan kesakitan 语序不通',
  },
  'Ring.broken': { own: '自译，未经母语者审校' },
  'Ring.unknownName': {
    from: ['remixed', 'Ring_Name'],
    edits: [['Cincin %s', 'cincin {gem}']],
    reason: '放进句中时小写，和 skrol 一致',
  },
  'Ring.unknownInfo': {
    from: ['remixed', 'Ring_Info'],
    edits: [
      [
        'dengan permata %s besar yang bercahaya dalam kegelapan. Siapa tahu kesannya jika disarung ke jari?',
        'permata {gem} besar yang berkilauan dalam gelap. Siapa tahu apa kesannya apabila dipakai?',
      ],
    ],
    reason: '来源把 gem 一句改顺，disarung 改为佩戴',
  },
  'Ring.onFinger': { own: '自译，未经母语者审校' },
  'Ring.onFingerCursed': {
    from: ['remixed', 'Armor_Info7b'],
    edits: [
      [
        ', dan kerana ia telah disumpah, anda tidak berupaya menanggalkannya',
        '{desc} {name} tersarung di jari anda, dan kerana ia disumpah, anda tidak berupaya menanggalkannya.',
      ],
    ],
    reason: '来源用两段拼接的写法，本项目是整句',
  },
  'Ring.lurking': {
    from: ['remixed', 'Ring_Info4'],
    edits: [
      [
        '%1$s Anda dapat rasai kuasa ajaib berunsur kejahatan berlingkar-lingkar di dalam %2$s.',
        '{desc} Anda dapat rasakan sihir jahat bersembunyi di dalam {name}.',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Ring.gems.diamond': ['remixed', 'Ring_Gems_0'],
  'Ring.gems.opal': ['remixed', 'Ring_Gems_1'],
  'Ring.gems.garnet': ['remixed', 'Ring_Gems_2'],
  'Ring.gems.ruby': ['remixed', 'Ring_Gems_3'],
  'Ring.gems.amethyst': ['remixed', 'Ring_Gems_4'],
  'Ring.gems.topaz': ['remixed', 'Ring_Gems_5'],
  'Ring.gems.onyx': ['remixed', 'Potion_Colors_14'],
  'Ring.gems.tourmaline': ['remixed', 'Ring_Gems_7'],
  'Ring.gems.emerald': ['remixed', 'Ring_Gems_8'],
  'Ring.gems.sapphire': ['remixed', 'Ring_Gems_9'],
  'Ring.gems.quartz': ['remixed', 'Potion_Colors_13'],
  'Ring.gems.agate': ['remixed', 'Ring_Gems_11'],
  'RingOfAccuracy.name': ['remixed', 'RingOfAccuracy_Name'],
  'RingOfAccuracy.info': {
    from: ['remixed', 'RingOfAccuracy_Info'],
    edits: [
      [
        'dapat meningkatkan kebarangkalian pihak musuh terkena pukulan.',
        'meningkatkan peluang anda memukul musuh.',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'RingOfDetection.name': ['remixed', 'RingOfDetection_Name'],
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      [
        'pemakai dapat mengesan rahsia yang tersembunyi - perangkap dan pintu rahsia - tanpa perlu mengambil masa mencarinya. Cincin pengesanan yang telah lapuk akan mengurangkan kekuatan deria anda, jadi lebih sukar mengecam rahsia walaupun kerap mencarinya.',
        'pemakainya dapat perasan rahsia yang tersembunyi - perangkap dan pintu rahsia - tanpa perlu meluangkan masa mencarinya. Cincin pengesanan yang merosot akan menumpulkan deria anda, menjadikan rahsia lebih sukar disedari walaupun dicari dengan sengaja.',
      ],
    ],
    reason: '来源句子不通顺，lapuk 指发霉腐朽',
  },
  'RingOfElements.name': ['remixed', 'RingOfElements_Name'],
  'RingOfElements.info': {
    from: ['remixed', 'RingOfElements_Info'],
    edits: [
      [
        'pada unsur-unsur berbeza, seperti api, elektrik, gas dan lain-lain. Ia juga dapat kurangkan',
        'terhadap pelbagai unsur, seperti api, elektrik, gas dan lain-lain. Ia juga mengurangkan',
      ],
    ],
    reason: '来源句子不通顺，lapuk 指发霉腐朽',
  },
  'RingOfEvasion.name': ['remixed', 'RingOfEvasion_Name'],
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [
      [
        'dapat meningkatkan peluang mengindari serangan pihak',
        'meningkatkan peluang anda mengelak serangan',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'RingOfHaggler.name': ['remixed', 'RingOfHaggler_Name'],
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [
      [
        'apa-apa kuasa ajaib, tetapi ia memaklumkan pekedai dan penjual yang mana pemilik cincin ini adalah salah seorang ahli Persatuan Pencuri. Biasanya mereka akan memberikan diskaun sebagai jaminan kekebalan sementara. Menatar cincin ini tidak memberikan apa-apa',
        'sebarang kesan sihir, tetapi ia menunjukkan kepada pekedai dan penjaja bahawa pemiliknya ahli Persatuan Pencuri. Biasanya mereka dengan senang hati memberi diskaun sebagai balasan jaminan kekebalan sementara. Menaik taraf cincin ini tidak memberikan',
      ],
    ],
    reason: '来源句子不通顺，lapuk 指发霉腐朽',
  },
  'RingOfHaste.name': ['remixed', 'RingOfHaste_Name'],
  'RingOfHaste.info': ['remixed', 'RingOfHaste_Info'],
  'RingOfHerbalism.name': ['remixed', 'RingOfHerbalism_Name'],
  'RingOfHerbalism.info': {
    from: ['remixed', 'RingOfHerbalism_Info'],
    edits: [
      [
        'dapat meningkatkan peluang anda mengumpul embun dan benih dari rumput yang dilalui.',
        'meningkatkan peluang anda mengumpul embun dan benih daripada rumput yang dipijak.',
      ],
    ],
    reason: '来源句子不通顺，lapuk 指发霉腐朽',
  },
  'RingOfMending.name': ['remixed', 'RingOfMending_Name'],
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [
      [
        'ciri-ciri jana semula badan, membolehkan anda pulihkan tenaga hayat yang hilang pada kadar lebih pantas. Menyahtatar cincin ini boleh kurangkan tenaga hayat atau batutkan penyembuhan kendiri jasad anda.',
        'daya pemulihan badan, supaya hayat yang hilang pulih pada kadar lebih pantas. Cincin yang merosot akan mengurangkan atau malah menghentikan pemulihan semula jadi.',
      ],
    ],
    reason: '升级统一叫 naik taraf',
  },
  'RingOfPower.name': ['remixed', 'RingOfPower_Name'],
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      [
        'terhasil dari cincin ini. Menyahtatar cincin kuasa ini',
        'terpancar daripada cincin ini. Cincin kuasa yang merosot sebaliknya',
      ],
    ],
    reason: '升级统一叫 naik taraf',
  },
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': {
    from: ['remixed', 'RingOfSatiety_Info'],
    edits: [
      [
        'Menyarung cincin ini membolehkan anda tahan lapar dalam tempoh yang lebih lama. Menyahtatar cincin kekenyangan ini akan memberikan',
        'Dengan memakai cincin ini anda boleh bertahan lebih lama tanpa makan. Cincin kekenyangan yang merosot memberi',
      ],
    ],
    reason: '升级统一叫 naik taraf',
  },
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [
      [
        'Pihak musuh kurang perasan kehadiran anda jika anda memakai cincin ini. Menyatatar cincin bayang akan memudahkan pihak musuh mengesan',
        'Musuh kurang perasan kehadiran anda jika anda memakai cincin ini. Cincin bayang yang merosot akan menyedarkan musuh yang sebaliknya mungkin tidak perasan kehadiran',
      ],
    ],
    reason: '升级统一叫 naik taraf',
  },
  'RingOfThorns.name': ['remixed', 'RingOfThorns_Name'],
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [
      [
        'Sebenarnya cincin ini tidak mengeluarkan duri, tetapi sebahagian serangan pihak musuh akan dikembalikan kepada dirinya. Menyahtatar cincin ini tidak memberikan apa-apa',
        'Walaupun cincin ini tidak menumbuhkan duri sebenar, musuh yang menyerang anda akan turut cedera sebanyak sebahagian daripada kecederaan yang diberikannya. Menaik taraf cincin ini tidak memberikan',
      ],
    ],
    reason: '升级统一叫 naik taraf',
  },
} satisfies TranslationSources<typeof en>;
