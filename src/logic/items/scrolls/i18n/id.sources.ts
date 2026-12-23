// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Scroll.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [
      ['Kau tidak bisa membaca gulungan saat buta.', 'Kamu tidak bisa membaca gulungan saat buta'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    edits: [['Gulungan "%s"', 'gulungan "{rune}"']],
    reason: '对照英文订正并统一术语',
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [
      [
        'ditutupi dengan tulisan tak terbaca, dan menyandang gelar rune %s. Siapa yang tahu apa yang akan dilakukannya ketika dibacakan?',
        'penuh tulisan yang tak terbaca dan berjudul rune {rune}. Siapa tahu apa jadinya jika dibaca keras-keras?',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      [
        'Apakah Anda benar-benar ingin membatalkan penggunaan gulungan ini? Bagaimanapun juga akan dikonsumsi.',
        'Yakin mau membatalkan pemakaian gulungan ini? Gulungannya tetap akan habis.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'InventoryScroll.yes': ['shattered', 'items.scrolls.inventoryscroll.yes'],
  'InventoryScroll.no': ['shattered', 'items.scrolls.inventoryscroll.no'],
  'InventoryScroll.title': {
    from: ['shattered', 'items.quest.escapecrystal.prompt'],
    edits: [['item', 'barang']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfChallenge.name': {
    from: ['remixed', 'ScrollOfChallenge_Name'],
    edits: [['tantangan', 'Tantangan']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [['ruang bawah tanah!', 'dungeon!']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      [
        'Saat dibacakan, gulungan ini akan mengeluarkan raungan menantang yang akan membangunkan semua monster dan mengingatkan mereka ke lokasi pembaca.',
        'Jika dibaca keras-keras, gulungan ini mengeluarkan raungan menantang yang membangunkan semua monster dan memberi tahu mereka letak pembacanya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': {
    from: ['shattered', 'items.scrolls.scrollofidentify.name'],
    edits: [['gulungan identifikasi', 'Gulungan Identifikasi']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfIdentify.title': {
    from: ['remixed', 'ScrollOfIdentify_InvTitle'],
    edits: [['item', 'barang']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfIdentify.itIs': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.info': { own: '自译，未经母语者审校' },
  'ScrollOfLullaby.name': {
    from: ['shattered', 'items.scrolls.scrolloflullaby.name'],
    edits: [['gulungan nina bobo', 'Gulungan Nina Bobo']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfLullaby.melody': {
    from: ['remixed', 'ScrollOfLullaby_Info1'],
    edits: [['mengucapkan', 'melantunkan']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [
      [
        'mengucapkan melodi yang menenangkan dan %s',
        'itu melantunkan melodi yang menenangkan dan {name}',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [
      [
        'mengucapkan melodi yang menenangkan dan monster-monster itu',
        'melantunkan melodi yang menenangkan dan para monster',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfLullaby.info': {
    from: ['remixed', 'ScrollOfLullaby_Info'],
    edits: [
      [
        'di bidang pandang Anda tertidur lelap, memberi Anda kesempatan untuk melarikan diri atau melakukan serangan mendadak pada mereka.',
        'dalam bidang pandangmu tertidur lelap, memberimu kesempatan untuk kabur atau menyerang mereka secara mendadak.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfMagicMapping.layout': { own: '自译，未经母语者审校' },
  'ScrollOfMagicMapping.name': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.name'],
    edits: [['gulungan peta sihir', 'Gulungan Pemetaan Sihir']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfMagicMapping.info': {
    from: ['shattered', 'items.scrolls.scrollofmagicmapping.desc'],
    edits: [
      [
        'kristal jernih akan terukir di memorimu, akan membuatmu dapat mengetahui lapisan luar level dan membuka semua rahasia tersembunyi. Lokasi item dan musuh tetap tidak akan terlihat.',
        'sebening kristal terukir di ingatanmu, memberitahumu denah lantai dengan tepat dan mengungkap semua rahasia tersembunyi. Letak barang dan makhluk tetap tidak diketahui.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfMirrorImage.name': {
    from: ['shattered', 'items.scrolls.scrollofmirrorimage.name'],
    edits: [['gulungan cerminan diri', 'Gulungan Bayangan Cermin']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [['akan menciptakan kembaran ilusi dari', 'menciptakan kembaran semu si']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    edits: [],
    reason: '次序更高的仓库里同一句英文用在别的东西上，不套用',
  },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        'mengandung energi destruktif, yang dapat disalurkan secara psikis untuk menimbulkan kerusakan besar pada semua makhluk dalam bidang pandang. Kilatan cahaya yang menyertainya akan membutakan sementara semua orang di area efek',
        'menyimpan energi penghancur yang bisa disalurkan lewat batin untuk menimbulkan kerusakan besar pada semua makhluk dalam bidang pandang. Kilatan cahaya yang menyertainya membutakan sementara semua yang ada di area efek,',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfRecharging.name': {
    from: ['shattered', 'items.scrolls.scrollofrecharging.name'],
    edits: [['gulungan isi ulang', 'Gulungan Isi Ulang']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfRecharging.nothing': {
    from: ['remixed', 'ScrollOfRecharging_Info2'],
    edits: [
      [
        'aliran energi melalui paket Anda, tetapi tidak ada yang terjadi',
        'energi mengalir di ranselmu, tetapi tidak terjadi apa-apa',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [
      [
        'Kekuatan magis mentah yang terikat dalam perkamen ini, ketika dilepaskan, akan mengisi ulang semua tongkat pembaca dengan kekuatan penuh.',
        'Daya sihir mentah yang terikat dalam perkamen ini, saat dilepaskan, akan mengisi penuh semua tongkat milik pembacanya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfRecharging.charged.other': {
    from: ['remixed', 'ScrollOfRecharging_Info1b'],
    edits: [
      [
        'aliran energi melalui paket Anda, mengisi ulang tongkat Anda',
        'energi mengalir di ranselmu dan mengisi ulang tongkatmu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfRemoveCurse.cleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_Proced'],
    edits: [
      [
        'Paket Anda bersinar dengan cahaya pembersih, dan energi jahat menyebar.',
        'Ranselmu bersinar dengan cahaya penyuci, dan energi jahat pun buyar.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfRemoveCurse.notCleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_NoProced'],
    edits: [
      [
        'Paket Anda bersinar dengan cahaya pembersih, tetapi tidak ada yang terjadi.',
        'Ranselmu bersinar dengan cahaya penyuci, tetapi tidak terjadi apa-apa.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfRemoveCurse.name': {
    from: ['shattered', 'items.scrolls.scrollofremovecurse.name'],
    edits: [['gulungan penghapus kutukan', 'Gulungan Hapus Kutukan']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfRemoveCurse.info': { own: '自译，未经母语者审校' },
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [
      ['kau sudah berpindah ke lokasi lain di level', 'kamu dipindahkan ke tempat lain di lantai'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfTeleportation.noTeleport': {
    from: ['remixed', 'ScrollOfTeleportation_NoTeleport'],
    edits: [
      [
        'yang kuat dari tempat ini mencegahmu dari teleportasi!',
        'kuat di tempat ini mencegahmu berteleportasi!',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfTeleportation.name': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.name'],
    edits: [['gulungan teleportasi', 'Gulungan Teleportasi']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [
      [
        'langsung membawa pembaca ke lokasi acak di tingkat penjara bawah tanah. Ini dapat digunakan untuk melarikan diri dari situasi berbahaya, tetapi pembaca yang tidak beruntung mungkin menemukan dirinya',
        'seketika memindahkan pembacanya ke tempat acak di lantai dungeon ini. Bisa dipakai untuk lolos dari bahaya, tetapi pembaca yang sial mungkin justru tiba',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfTerror.name': {
    from: ['shattered', 'items.scrolls.scrollofterror.name'],
    edits: [['gulungan teror', 'Gulungan Teror']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfTerror.flash': {
    from: ['shattered', 'items.scrolls.scrollofterror.none'],
    edits: [
      [
        'gulungan itu mengeluarkan cahaya merah menyilaukan.',
        'Gulungan itu memancarkan kilatan cahaya merah yang menyilaukan',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfTerror.one': {
    from: ['shattered', 'items.scrolls.scrollofterror.one'],
    edits: [
      [
        'mengeluarkan cahaya merah menyilaukan dan %s',
        'memancarkan kilatan cahaya merah yang menyilaukan dan {name}',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfTerror.many': {
    from: ['shattered', 'items.scrolls.scrollofterror.many'],
    edits: [
      [
        'ini memancarkan cahaya merah dan musuh pun',
        'itu memancarkan kilatan cahaya merah yang menyilaukan dan para monster',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfTerror.info': {
    from: ['remixed', 'ScrollOfTerror_Info'],
    edits: [
      [
        'lampu merah akan membanjiri semua makhluk di bidang pandang Anda dengan teror, dan mereka akan berbalik dan melarikan diri. Menyerang musuh yang melarikan diri',
        'cahaya merah akan mencekam semua makhluk dalam bidang pandangmu dengan teror, sehingga mereka berbalik dan lari. Menyerang musuh yang sedang lari',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfUpgrade.looksBetter': { own: '自译，未经母语者审校' },
  'ScrollOfUpgrade.name': {
    from: ['shattered', 'items.scrolls.scrollofupgrade.name'],
    edits: [['gulungan peningkatan', 'Gulungan Peningkatan']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfUpgrade.title': {
    from: ['remixed', 'ScrollOfUpgrade_InvTitle'],
    edits: [['item', 'barang']],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      [
        'gulungan ini akan meningkatkan satu item, meningkatkan kualitasnya. Sebuah tongkat akan meningkatkan kekuatan dan jumlahnya dari casnya ; senjata menimbulkan lebih banyak kerusakan atau menemukan tandanya lebih sering;zirah akan menangkis pukulan tambahan; efek cincin pada nya pemakainya akan meningkat. senjata dan zirah juga akan membutuhkan lebih sedikit kekuatan untuk digunakan, dan kutukan apa pun pada item itu akan diangkat.',
        'Gulungan ini meningkatkan satu barang dan memperbaiki mutunya. Tongkat bertambah daya dan jumlah muatannya; senjata menimbulkan kerusakan lebih besar atau lebih sering kena sasaran; zirah menangkis pukulan lebih banyak; efek cincin pada pemakainya menguat. Senjata dan zirah juga membutuhkan Kekuatan lebih sedikit, dan kutukan apa pun pada barang itu akan dicabut.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfWipeOut.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [
      ['Kau tidak bisa membaca gulungan saat buta.', 'Kamu tidak bisa membaca gulungan saat buta'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
