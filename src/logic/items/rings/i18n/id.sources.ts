// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Ring.identify': {
    from: ['remixed', 'Armor_Identify'],
    edits: [
      [
        'Anda sudah mengenal %1$s Anda dengan cukup baik untuk mengenalinya. Ini adalah %2$s.',
        'kamu sudah mengenal {item} milikmu dengan cukup baik untuk mengenalinya. Ini adalah {result}.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.known': ['shattered', 'items.rings.ring.known'],
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [
      ['%s mu menyempit disekitar jarimu serasa', '{item} milikmu mengetat di jarimu dengan'],
    ],
    reason: '占位符语序订正，句子改顺',
  },
  'Ring.broken': { own: '自译，未经母语者审校' },
  'Ring.unknownName': {
    from: ['remixed', 'Ring_Name'],
    edits: [['%s cincin', 'cincin {gem}']],
    reason: '占位符语序订正，句子改顺',
  },
  'Ring.unknownInfo': {
    from: ['remixed', 'Ring_Info'],
    edits: [
      [
        'besi ini berhiaskan permata %s besar yang berkilauan di kegelapan. Siapa yang tau apa efeknya ketika permata itu mati',
        'logam ini berhiaskan permata {gem} besar yang berkilauan dalam gelap. Siapa tahu apa efeknya jika dipakai?',
      ],
    ],
    reason: '占位符语序订正，句子改顺',
  },
  'Ring.onFinger': { own: '自译，未经母语者审校' },
  'Ring.onFingerCursed': {
    from: ['remixed', 'Armor_Info7b'],
    edits: [
      [
        ', karena benda ini terkutuk, Anda tidak bisa',
        '{desc} {name} terpasang di jarimu, dan karena terkutuk, kamu tidak berdaya',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Ring.lurking': {
    from: ['remixed', 'Ring_Info4'],
    edits: [
      [
        '%1$s kamu dapat merasakan sihir jahat yang mengintai di dalam%2$s',
        '{desc} Kamu bisa merasakan sihir jahat bersembunyi di dalam {name}.',
      ],
    ],
    reason: '占位符语序订正，句子改顺',
  },
  'Ring.gems.diamond': ['remixed', 'Ring_Gems_0'],
  'Ring.gems.opal': ['remixed', 'Ring_Gems_1'],
  'Ring.gems.garnet': {
    from: ['remixed', 'Ring_Gems_2'],
    edits: [['batu delima', 'garnet']],
    reason: '来源的 batu delima 和 ruby 重名',
  },
  'Ring.gems.ruby': ['remixed', 'WndPremiumSettings_ruby'],
  'Ring.gems.amethyst': ['remixed', 'Ring_Gems_4'],
  'Ring.gems.topaz': {
    from: ['remixed', 'Ring_Gems_5'],
    edits: [['Topaz', 'topaz']],
    reason: '大小写、标点照英文',
  },
  'Ring.gems.onyx': ['remixed', 'Potion_Colors_14'],
  'Ring.gems.tourmaline': ['remixed', 'Ring_Gems_7'],
  'Ring.gems.emerald': ['remixed', 'Ring_Gems_8'],
  'Ring.gems.sapphire': ['remixed', 'Ring_Gems_9'],
  'Ring.gems.quartz': ['remixed', 'Potion_Colors_13'],
  'Ring.gems.agate': ['remixed', 'Ring_Gems_11'],
  'RingOfAccuracy.name': {
    from: ['remixed', 'RingOfAccuracy_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'RingOfAccuracy.info': ['remixed', 'RingOfAccuracy_Info'],
  'RingOfDetection.name': {
    from: ['remixed', 'RingOfDetection_Name'],
    edits: [['deteksi', 'Deteksi']],
    reason: '大小写、标点照英文',
  },
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      [
        'Memakai cincin ini akan membolehkan pemakainya menyadari rahasia tersembunyi - jebakan dan pintu rahasia - tanpa memakan waktu untuk mencarinya. cincin deteksi yang berkualitas buruk akan menumpulkan perasaanmu, membuatmu sulit menyadari sebuah rahasia bahkan ketika secara aktif mencari mereka.',
        'Dengan memakai cincin ini, pemakainya bisa menyadari rahasia tersembunyi - jebakan dan pintu rahasia - tanpa perlu meluangkan waktu mencari. Cincin deteksi yang mutunya menurun akan menumpulkan indramu, sehingga rahasia makin sulit ditemukan bahkan saat kamu sengaja mencarinya.',
      ],
    ],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfElements.name': {
    from: ['remixed', 'RingOfElements_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'RingOfElements.info': {
    from: ['remixed', 'RingOfElements_Info'],
    edits: [
      [
        'memberikan ketahanan terhadap bermacam elemen, seperti api, listrik, gas dll. Juga mengurangi durasi dari',
        'memberi ketahanan terhadap berbagai elemen, seperti api, listrik, gas, dan lain-lain. Cincin ini juga memperpendek durasi',
      ],
    ],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfEvasion.name': {
    from: ['remixed', 'RingOfEvasion_Name'],
    edits: [['penghindaran', 'Penghindaran']],
    reason: '大小写、标点照英文',
  },
  'RingOfEvasion.info': ['remixed', 'RingOfEvasion_Info'],
  'RingOfHaggler.name': {
    from: ['remixed', 'RingOfHaggler_Name'],
    edits: [['Tawar Menawar', 'Tawar-Menawar']],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [
      [
        'Faktanya cincin ini tidak memberikan efek magis apapun, tapi ini berlaku untuk penjaga toko dan pedagang keliling, pemilik dari cincin ini adalah anggota dari serikat pencuri. biasanya mereka dengan senang hati memberikan diskon untuk ditukar dengan jaminan kekebalan sementara. meningkatkan cincin ini tidak akan memberikan bonus tambahan',
        'Sebenarnya cincin ini tidak punya efek sihir apa pun, tetapi ia menunjukkan kepada penjaga toko dan pedagang bahwa pemiliknya adalah anggota Serikat Pencuri. Biasanya mereka dengan senang hati memberi potongan harga sebagai ganti jaminan keamanan sementara. Meningkatkan cincin ini tidak memberi bonus tambahan.',
      ],
    ],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfHaste.name': {
    from: ['shattered', 'items.rings.ringofhaste.name'],
    edits: [['cincin kecepatan', 'Cincin Kecepatan']],
    reason: '大小写、标点照英文',
  },
  'RingOfHaste.info': {
    from: ['remixed', 'RingOfHaste_Info'],
    edits: [
      [
        'jalannya waktu si pemakai, memperbolehkan seseorang melakukan semua aksi sedikit lebih cepat',
        'aliran waktu pemakainya, sehingga semua tindakan bisa dilakukan sedikit lebih cepat.',
      ],
    ],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfHerbalism.name': ['remixed', 'RingOfHerbalism_Name'],
  'RingOfHerbalism.info': {
    from: ['remixed', 'RingOfHerbalism_Info'],
    edits: [
      [
        'untuk mengambil embun dan biji dari rumput yang terinjak.',
        'mendapatkan embun dan benih dari rumput yang diinjak.',
      ],
    ],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfMending.name': {
    from: ['remixed', 'RingOfMending_Name'],
    edits: [['Perbaikan', 'Pemulihan']],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfMending.info': {
    from: ['remixed', 'RingOfMending_Info'],
    edits: [
      [
        'efek regenerasi tubuh, memperbolehkan seseorang untuk mengembalikan nyawa hilang di tingkat yang dipercepat.',
        'daya regenerasi tubuh, sehingga HP yang hilang pulih lebih cepat. Cincin yang mutunya menurun akan mengurangi atau bahkan menghentikan regenerasi alami.',
      ],
    ],
    reason: '地城层叫 lantai，角色和物品的等级叫 level；生命值全书统一写 HP',
  },
  'RingOfPower.name': {
    from: ['remixed', 'RingOfPower_Name'],
    edits: [['kekuatan', 'Daya']],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      [
        'tongkat sihirmu akan menjadi lebih kuat didalam kolom energi yang dipancarkan dari Cincin ini. Cincin kekuatan tingkat rendah akan melemahkan tongkat sihirmu.',
        'Tongkatmu akan menjadi lebih ampuh dalam medan energi yang terpancar dari cincin ini. Cincin daya yang mutunya menurun justru akan melemahkan tongkatmu.',
      ],
    ],
    reason: '地城层叫 lantai，角色和物品的等级叫 level；法杖统一叫 tongkat',
  },
  'RingOfSatiety.name': ['remixed', 'RingOfSatiety_Name'],
  'RingOfSatiety.info': {
    from: ['remixed', 'RingOfSatiety_Info'],
    edits: [
      [
        'Kamu bisa bertahan lebih lama tanpa makan dengan cincin ini. Cincin rasa kenyang yang rusak berdampak',
        'Dengan memakai cincin ini kamu bisa bertahan lebih lama tanpa makan. Cincin rasa kenyang yang mutunya menurun berefek',
      ],
    ],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': {
    from: ['remixed', 'RingOfShadows_Info'],
    edits: [
      [
        'semakin jarang menyadarimu dengan cincin ini. Cincin Bayangan rusak akan membuat musuh sadar posisimu meski biasanya tidak.',
        'lebih sulit menyadarimu jika kamu memakai cincin ini. Cincin bayangan yang mutunya menurun akan membangunkan kewaspadaan musuh yang sebenarnya tidak akan menyadari kehadiranmu.',
      ],
    ],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfThorns.name': {
    from: ['remixed', 'RingOfThorns_Name'],
    edits: [['Berduri', 'Duri']],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [
      [
        'Meski tidak punya duri sungguhan, musuh yang akan terkena sebagian dampak serangan mereka. Mengembangkan',
        'Walaupun cincin ini tidak menumbuhkan duri sungguhan, musuh yang menyerangmu akan ikut terluka sebesar sebagian dari kerusakan yang ditimbulkannya. Meningkatkan',
      ],
    ],
    reason: '戒指说明直译不通，Rusak 指损坏，这里是等级下降',
  },
} satisfies TranslationSources<typeof en>;
