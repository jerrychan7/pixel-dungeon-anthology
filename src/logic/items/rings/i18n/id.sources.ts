// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Ring.identify': { own: '自译，未经母语者审校' },
  'Ring.unequipTitle': { own: '自译，未经母语者审校' },
  'Ring.unequipMessage': { own: '自译，未经母语者审校' },
  'Ring.known': { own: '自译，未经母语者审校' },
  'Ring.tightens': {
    from: ['remixed', 'Ring_Info2'],
    edits: [
      ['%s mu menyempit disekitar jarimu serasa', '{item} milikmu mengetat di jarimu dengan'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ring.broken': { own: '自译，未经母语者审校' },
  'Ring.unknownName': { own: '自译，未经母语者审校' },
  'Ring.unknownInfo': {
    from: ['remixed', 'Ring_Info'],
    edits: [
      [
        'besi ini berhiaskan permata %s besar yang berkilauan di kegelapan. Siapa yang tau apa efeknya ketika permata itu mati',
        'logam ini berhiaskan permata {gem} besar yang berkilauan dalam gelap. Siapa tahu apa efeknya jika dipakai?',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Ring.lurking': {
    from: ['remixed', 'Ring_Info4'],
    edits: [
      [
        '%1$s kamu dapat merasakan sihir jahat yang mengintai di dalam%2$s',
        '{desc} Kamu bisa merasakan sihir jahat bersembunyi di dalam {name}.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ring.gems.diamond': ['remixed', 'Ring_Gems_0'],
  'Ring.gems.opal': ['remixed', 'Ring_Gems_1'],
  'Ring.gems.garnet': { own: '自译，未经母语者审校' },
  'Ring.gems.ruby': { own: '自译，未经母语者审校' },
  'Ring.gems.amethyst': ['remixed', 'Ring_Gems_4'],
  'Ring.gems.topaz': {
    from: ['remixed', 'Ring_Gems_5'],
    edits: [['Topaz', 'topaz']],
    reason: '对照英文订正并统一术语',
  },
  'Ring.gems.onyx': ['remixed', 'Ring_Gems_6'],
  'Ring.gems.tourmaline': ['remixed', 'Ring_Gems_7'],
  'Ring.gems.emerald': ['remixed', 'Ring_Gems_8'],
  'Ring.gems.sapphire': ['remixed', 'Ring_Gems_9'],
  'Ring.gems.quartz': ['remixed', 'Ring_Gems_10'],
  'Ring.gems.agate': {
    from: ['remixed', 'Ring_Gems_11'],
    edits: [['batu akik', 'akik']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfAccuracy.name': {
    from: ['shattered', 'items.rings.ringofaccuracy.name'],
    edits: [['cincin akurasi', 'Cincin Akurasi']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfAccuracy.info': {
    from: ['remixed', 'RingOfAccuracy_Info'],
    edits: [['untuk mengenai', 'mengenai']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfDetection.name': {
    from: ['remixed', 'RingOfDetection_Name'],
    edits: [['deteksi', 'Deteksi']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfDetection.info': {
    from: ['remixed', 'RingOfDetection_Info'],
    edits: [
      [
        'Memakai cincin ini akan membolehkan pemakainya menyadari rahasia tersembunyi - jebakan dan pintu rahasia - tanpa memakan waktu untuk mencarinya. cincin deteksi yang berkualitas buruk akan menumpulkan perasaanmu, membuatmu sulit menyadari sebuah rahasia bahkan ketika secara aktif mencari mereka.',
        'Dengan memakai cincin ini, pemakainya bisa menyadari rahasia tersembunyi - jebakan dan pintu rahasia - tanpa perlu meluangkan waktu mencari. Cincin deteksi yang mutunya menurun akan menumpulkan indramu, sehingga rahasia makin sulit ditemukan bahkan saat kamu sengaja mencarinya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'RingOfElements.name': {
    from: ['shattered', 'items.rings.ringofelements.name'],
    edits: [['cincin elemen', 'Cincin Elemen']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfElements.info': {
    from: ['remixed', 'RingOfElements_Info'],
    edits: [
      [
        'memberikan ketahanan terhadap bermacam elemen, seperti api, listrik, gas dll. Juga mengurangi durasi dari',
        'memberi ketahanan terhadap berbagai elemen, seperti api, listrik, gas, dan lain-lain. Cincin ini juga memperpendek durasi',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'RingOfEvasion.name': {
    from: ['shattered', 'items.rings.ringofevasion.name'],
    edits: [['cincin penghindaran', 'Cincin Penghindaran']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfEvasion.info': {
    from: ['remixed', 'RingOfEvasion_Info'],
    edits: [['untuk menghindari', 'menghindari']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfHaggler.name': {
    from: ['remixed', 'RingOfHaggler_Name'],
    edits: [['Tawar Menawar', 'Tawar-Menawar']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfHaggler.info': {
    from: ['remixed', 'RingOfHaggler_Info'],
    edits: [
      [
        'Faktanya cincin ini tidak memberikan efek magis apapun, tapi ini berlaku untuk penjaga toko dan pedagang keliling, pemilik dari cincin ini adalah anggota dari serikat pencuri. biasanya mereka dengan senang hati memberikan diskon untuk ditukar dengan jaminan kekebalan sementara. meningkatkan cincin ini tidak akan memberikan bonus tambahan',
        'Sebenarnya cincin ini tidak punya efek sihir apa pun, tetapi ia menunjukkan kepada penjaga toko dan pedagang bahwa pemiliknya adalah anggota Serikat Pencuri. Biasanya mereka dengan senang hati memberi potongan harga sebagai ganti jaminan keamanan sementara. Meningkatkan cincin ini tidak memberi bonus tambahan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'RingOfHaste.name': {
    from: ['shattered', 'items.rings.ringofhaste.name'],
    edits: [['cincin kecepatan', 'Cincin Kecepatan']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfHaste.info': {
    from: ['remixed', 'RingOfHaste_Info'],
    edits: [
      [
        'jalannya waktu si pemakai, memperbolehkan seseorang melakukan semua aksi sedikit lebih cepat',
        'aliran waktu pemakainya, sehingga semua tindakan bisa dilakukan sedikit lebih cepat.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'RingOfMending.name': {
    from: ['remixed', 'RingOfMending_Name'],
    edits: [['Perbaikan', 'Pemulihan']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfMending.info': { own: '自译，未经母语者审校' },
  'RingOfPower.name': {
    from: ['remixed', 'RingOfPower_Name'],
    edits: [['kekuatan', 'Daya']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfPower.info': {
    from: ['remixed', 'RingOfPower_Info'],
    edits: [
      [
        'tongkat sihirmu akan menjadi lebih kuat didalam kolom energi yang dipancarkan dari Cincin ini. Cincin kekuatan tingkat rendah akan melemahkan tongkat sihirmu.',
        'Tongkatmu akan menjadi lebih ampuh dalam medan energi yang terpancar dari cincin ini. Cincin daya yang mutunya menurun justru akan melemahkan tongkatmu.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'RingOfShadows.name': ['remixed', 'RingOfShadows_Name'],
  'RingOfShadows.info': { own: '自译，未经母语者审校' },
  'RingOfThorns.name': {
    from: ['remixed', 'RingOfThorns_Name'],
    edits: [['Berduri', 'Duri']],
    reason: '对照英文订正并统一术语',
  },
  'RingOfThorns.info': {
    from: ['remixed', 'RingOfThorns_Info'],
    edits: [
      [
        'Meski tidak punya duri sungguhan, musuh yang akan terkena sebagian dampak serangan mereka. Mengembangkan',
        'Walaupun cincin ini tidak menumbuhkan duri sungguhan, musuh yang menyerangmu akan ikut terluka sebesar sebagian dari kerusakan yang ditimbulkannya. Meningkatkan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
