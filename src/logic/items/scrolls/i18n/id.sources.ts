// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Scroll.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [
      ['Kau tidak bisa membaca gulungan saat buta.', 'Kamu tidak bisa membaca gulungan saat buta'],
    ],
    reason: '称呼统一成 kamu',
  },
  'Scroll.unknownName': {
    from: ['remixed', 'Scroll_Name'],
    edits: [['Gulungan "%s"', 'gulungan "{rune}"']],
    reason: '大小写、标点照英文',
  },
  'Scroll.unknownInfo': {
    from: ['remixed', 'Scroll_Info'],
    edits: [
      [
        'ditutupi dengan tulisan tak terbaca, dan menyandang gelar rune %s. Siapa yang tahu apa yang akan dilakukannya ketika dibacakan?',
        'penuh tulisan yang tak terbaca dan berjudul rune {rune}. Siapa tahu apa jadinya jika dibaca keras-keras?',
      ],
    ],
    reason: 'item 改 barang，卷轴句子改顺',
  },
  'InventoryScroll.warning': {
    from: ['remixed', 'InventoryScroll_Warning'],
    edits: [
      [
        'Apakah Anda benar-benar ingin membatalkan penggunaan gulungan ini? Bagaimanapun juga akan dikonsumsi.',
        'Yakin mau membatalkan pemakaian gulungan ini? Gulungannya tetap akan habis.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'InventoryScroll.yes': ['shattered', 'items.potions.exotic.exoticpotion.yes'],
  'InventoryScroll.no': ['shattered', 'items.artifacts.chaliceofblood.no'],
  'InventoryScroll.title': {
    from: ['shattered', 'items.quest.escapecrystal.prompt'],
    edits: [['item', 'barang']],
    reason: 'item 改 barang，卷轴句子改顺',
  },
  'ScrollOfChallenge.name': {
    from: ['shattered', 'items.scrolls.exotic.scrollofchallenge.name'],
    edits: [['tantangan', 'Tantangan']],
    reason: '大小写、标点照英文',
  },
  'ScrollOfChallenge.roar': {
    from: ['remixed', 'ScrollOfChallenge_Info1'],
    edits: [['ruang bawah tanah!', 'dungeon!']],
    reason: 'item 改 barang，卷轴句子改顺',
  },
  'ScrollOfChallenge.info': {
    from: ['remixed', 'ScrollOfChallenge_Info'],
    edits: [
      [
        'Saat dibacakan, gulungan ini akan mengeluarkan raungan menantang yang akan membangunkan semua monster dan mengingatkan mereka ke lokasi pembaca.',
        'Jika dibaca keras-keras, gulungan ini mengeluarkan raungan menantang yang membangunkan semua monster dan memberi tahu mereka letak pembacanya.',
      ],
    ],
    reason: 'item 改 barang，卷轴句子改顺',
  },
  'ScrollOfEnchantment.glows': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.name': {
    from: ['shattered', 'items.scrolls.exotic.scrollofenchantment.name'],
    edits: [['gulungan enchantment', 'Gulungan Enchantment']],
    reason: '大小写、标点照英文',
  },
  'ScrollOfEnchantment.title': { own: '自译，未经母语者审校' },
  'ScrollOfEnchantment.info': { own: '自译，未经母语者审校' },
  'ScrollOfIdentify.name': {
    from: ['remixed', 'ScrollOfIdentify_Name'],
    edits: [['identifikasi', 'Identifikasi']],
    reason: '大小写、标点照英文',
  },
  'ScrollOfIdentify.title': {
    from: ['remixed', 'ScrollOfIdentify_InvTitle'],
    edits: [['item', 'barang']],
    reason: 'item 改 barang，卷轴句子改顺',
  },
  'ScrollOfIdentify.itIs': ['remixed', 'ScrollOfIdentify_Info1'],
  'ScrollOfIdentify.info': {
    from: ['remixed', 'ScrollOfIdentify_Info'],
    edits: [
      [
        'Secara permanen mengungkapkan semua rahasia dari satu item.',
        'Mengungkap semua rahasia sebuah barang secara permanen.',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'ScrollOfLullaby.name': {
    from: ['remixed', 'ScrollOfLullaby_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'ScrollOfLullaby.melody': {
    from: ['remixed', 'ScrollOfLullaby_Info1'],
    edits: [['mengucapkan', 'melantunkan']],
    reason: 'item 改 barang，卷轴句子改顺',
  },
  'ScrollOfLullaby.one': {
    from: ['remixed', 'ScrollOfLullaby_Info2'],
    edits: [
      [
        'mengucapkan melodi yang menenangkan dan %s',
        'itu melantunkan melodi yang menenangkan dan {name}',
      ],
    ],
    reason: 'item 改 barang，卷轴句子改顺',
  },
  'ScrollOfLullaby.many': {
    from: ['remixed', 'ScrollOfLullaby_Info3'],
    edits: [
      [
        'mengucapkan melodi yang menenangkan dan monster-monster itu',
        'melantunkan melodi yang menenangkan dan para monster',
      ],
    ],
    reason: '英文词改成全书统一的印尼语叫法',
  },
  'ScrollOfLullaby.info': {
    from: ['remixed', 'ScrollOfLullaby_Info'],
    edits: [
      [
        'di bidang pandang Anda tertidur lelap, memberi Anda kesempatan untuk melarikan diri atau melakukan serangan mendadak pada mereka.',
        'dalam bidang pandangmu tertidur lelap, memberimu kesempatan untuk kabur atau menyerang mereka secara mendadak.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'ScrollOfMagicMapping.layout': {
    from: ['remixed', 'ScrollOfMagicMapping_Layout'],
    edits: [
      ['Anda sekarang mengetahui tata letak level.', 'Kamu sekarang mengetahui tata letak lantai.'],
    ],
    reason: '称呼统一成 kamu、aku；地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ScrollOfMagicMapping.name': {
    from: ['remixed', 'ScrollOfMagicMapping_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'ScrollOfMagicMapping.info': {
    from: ['remixed', 'ScrollOfMagicMapping_Info'],
    edits: [
      [
        'gambar kejernihan kristal akan terukir ke dalam memori Anda, mengingatkan Anda tentang tata letak level yang tepat dan mengungkapkan semua rahasia tersembunyi. Lokasi item dan makhluk akan',
        'gambaran sebening kristal terukir di ingatanmu, memberitahumu denah lantai dengan tepat dan mengungkap semua rahasia tersembunyi. Letak barang dan makhluk',
      ],
    ],
    reason: '称呼统一成 kamu、aku；地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ScrollOfMirrorImage.name': {
    from: ['remixed', 'ScrollOfMirrorImage_Name'],
    edits: [['cermin', 'Cermin']],
    reason: '大小写、标点照英文',
  },
  'ScrollOfMirrorImage.info': {
    from: ['remixed', 'ScrollOfMirrorImage_Info'],
    edits: [['akan menciptakan kembaran ilusi dari', 'menciptakan kembaran semu si']],
    reason: '卷轴说明直译不通，按英文改写',
  },
  'ScrollOfPsionicBlast.name': {
    from: ['remixed', 'ScrollOfPsionicBlast_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'ScrollOfPsionicBlast.info': {
    from: ['remixed', 'ScrollOfPsionicBlast_Info'],
    edits: [
      [
        'mengandung energi destruktif, yang dapat disalurkan secara psikis untuk menimbulkan kerusakan besar pada semua makhluk dalam bidang pandang. Kilatan cahaya yang menyertainya akan membutakan sementara semua orang di area efek',
        'menyimpan energi penghancur yang bisa disalurkan lewat batin untuk menimbulkan kerusakan besar pada semua makhluk dalam bidang pandang. Kilatan cahaya yang menyertainya membutakan sementara semua yang ada di area efek,',
      ],
    ],
    reason: '卷轴说明直译不通，按英文改写',
  },
  'ScrollOfRecharging.name': {
    from: ['remixed', 'ScrollOfRecharging_Name'],
    edits: [['isi ulang', 'Isi Ulang']],
    reason: '大小写、标点照英文',
  },
  'ScrollOfRecharging.nothing': {
    from: ['remixed', 'ScrollOfRecharging_Info2'],
    edits: [
      [
        'aliran energi melalui paket Anda, tetapi tidak ada yang terjadi',
        'energi mengalir di tas punggungmu, tetapi tidak terjadi apa-apa',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'ScrollOfRecharging.info': {
    from: ['remixed', 'ScrollOfRecharging_Info'],
    edits: [
      [
        'Kekuatan magis mentah yang terikat dalam perkamen ini, ketika dilepaskan, akan mengisi ulang semua tongkat pembaca dengan kekuatan penuh.',
        'Daya sihir mentah yang terikat dalam perkamen ini, saat dilepaskan, akan mengisi penuh semua tongkat milik pembacanya.',
      ],
    ],
    reason: '卷轴说明直译不通，按英文改写',
  },
  'ScrollOfRecharging.charged.other': {
    from: ['remixed', 'ScrollOfRecharging_Info1b'],
    edits: [
      [
        'aliran energi melalui paket Anda, mengisi ulang tongkat Anda',
        'energi mengalir di tas punggungmu dan mengisi ulang tongkatmu',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'ScrollOfRemoveCurse.cleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_Proced'],
    edits: [
      [
        'Paket Anda bersinar dengan cahaya pembersih, dan energi jahat menyebar.',
        'Tas punggungmu bersinar dengan cahaya penyuci, dan energi jahat pun buyar.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'ScrollOfRemoveCurse.notCleansed': {
    from: ['remixed', 'ScrollOfRemoveCurse_NoProced'],
    edits: [
      [
        'Paket Anda bersinar dengan cahaya pembersih, tetapi tidak ada yang terjadi.',
        'Tas punggungmu bersinar dengan cahaya penyuci, tetapi tidak terjadi apa-apa.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'ScrollOfRemoveCurse.name': {
    from: ['shattered', 'items.scrolls.scrollofremovecurse.name'],
    edits: [['gulungan penghapus kutukan', 'Gulungan Penghapus Kutukan']],
    reason: '大小写、标点照英文',
  },
  'ScrollOfRemoveCurse.info': {
    from: ['remixed', 'ScrollOfRemoveCurse_Info'],
    edits: [
      [
        'akan langsung melepaskan dari senjata pembaca, baju besi, cincin dan membawa item mantra jahat apa pun yang mungkin mencegah pemakainya untuk melepaskannya.',
        'langsung melucuti sihir jahat apa pun yang menghalangi pembaca melepaskan senjata, zirah, cincin, dan barang bawaannya.',
      ],
    ],
    reason: '护甲统一叫 zirah',
  },
  'ScrollOfTeleportation.teleported': {
    from: ['shattered', 'items.scrolls.scrollofteleportation.tele'],
    edits: [
      ['kau sudah berpindah ke lokasi lain di level', 'kamu dipindahkan ke tempat lain di lantai'],
    ],
    reason: '称呼统一成 kamu；地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ScrollOfTeleportation.noTeleport': {
    from: ['remixed', 'ScrollOfTeleportation_NoTeleport'],
    edits: [
      [
        'yang kuat dari tempat ini mencegahmu dari teleportasi!',
        'kuat di tempat ini mencegahmu berteleportasi!',
      ],
    ],
    reason: '卷轴说明直译不通，按英文改写',
  },
  'ScrollOfTeleportation.name': {
    from: ['remixed', 'ScrollOfTeleportation_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'ScrollOfTeleportation.info': {
    from: ['remixed', 'ScrollOfTeleportation_Info'],
    edits: [
      [
        'langsung membawa pembaca ke lokasi acak di tingkat penjara bawah tanah. Ini dapat digunakan untuk melarikan diri dari situasi berbahaya, tetapi pembaca yang tidak beruntung mungkin menemukan dirinya',
        'seketika memindahkan pembacanya ke tempat acak di lantai dungeon ini. Bisa dipakai untuk lolos dari bahaya, tetapi pembaca yang sial mungkin justru tiba',
      ],
    ],
    reason: 'dungeon 全书照写，不叫 terungku；地城层叫 lantai，角色和物品的等级叫 level',
  },
  'ScrollOfTerror.name': {
    from: ['remixed', 'ScrollOfTerror_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'ScrollOfTerror.flash': {
    from: ['remixed', 'ScrollOfTerror_Info1'],
    edits: [['cemerlang', 'menyilaukan']],
    reason: '卷轴说明直译不通，按英文改写',
  },
  'ScrollOfTerror.one': {
    from: ['remixed', 'ScrollOfTerror_Info2'],
    edits: [
      [
        'memancarkan kilatan cahaya merah yang cemerlang dan %s',
        'itu memancarkan kilatan cahaya merah yang menyilaukan dan {name}',
      ],
    ],
    reason: '卷轴说明直译不通，按英文改写',
  },
  'ScrollOfTerror.many': {
    from: ['remixed', 'ScrollOfTerror_Info3'],
    edits: [['cemerlang dan monster-monster itu', 'menyilaukan dan para monster']],
    reason: '英文词改成全书统一的印尼语叫法',
  },
  'ScrollOfTerror.info': {
    from: ['remixed', 'ScrollOfTerror_Info'],
    edits: [
      [
        'lampu merah akan membanjiri semua makhluk di bidang pandang Anda dengan teror, dan mereka akan berbalik dan melarikan diri. Menyerang musuh yang melarikan diri',
        'cahaya merah akan mencekam semua makhluk dalam bidang pandangmu dengan teror, sehingga mereka berbalik dan lari. Menyerang musuh yang sedang lari',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'ScrollOfUpgrade.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['Anda 1%s lebih terlihat membaik', '{item} milikmu jelas tampak lebih bagus']],
    reason: '称呼统一成 kamu、aku',
  },
  'ScrollOfUpgrade.name': {
    from: ['remixed', 'ScrollOfUpgrade_Name'],
    edits: [['peningkatan', 'Peningkatan']],
    reason: '大小写、标点照英文',
  },
  'ScrollOfUpgrade.title': {
    from: ['remixed', 'ScrollOfUpgrade_InvTitle'],
    edits: [['item', 'barang']],
    reason: '卷轴说明直译不通，按英文改写',
  },
  'ScrollOfUpgrade.info': {
    from: ['remixed', 'ScrollOfUpgrade_Info'],
    edits: [
      [
        'gulungan ini akan meningkatkan satu item, meningkatkan kualitasnya. Sebuah tongkat akan meningkatkan kekuatan dan jumlahnya dari casnya ; senjata menimbulkan lebih banyak kerusakan atau menemukan tandanya lebih sering;zirah akan menangkis pukulan tambahan; efek cincin pada nya pemakainya akan meningkat. senjata dan zirah juga akan membutuhkan lebih sedikit kekuatan untuk digunakan, dan kutukan apa pun pada item itu akan diangkat.',
        'Gulungan ini meningkatkan satu barang dan memperbaiki mutunya. Tongkat bertambah daya dan jumlah muatannya; senjata menimbulkan kerusakan lebih besar atau lebih sering kena sasaran; zirah menangkis pukulan lebih banyak; efek cincin pada pemakainya menguat. Senjata dan zirah juga membutuhkan Kekuatan lebih sedikit, dan kutukan apa pun pada barang itu akan dicabut.',
      ],
    ],
    reason: '卷轴说明直译不通，按英文改写',
  },
  'ScrollOfWipeOut.blinded': {
    from: ['shattered', 'items.scrolls.scroll.blinded'],
    edits: [
      ['Kau tidak bisa membaca gulungan saat buta.', 'Kamu tidak bisa membaca gulungan saat buta'],
    ],
    reason: '称呼统一成 kamu',
  },
  'ScrollOfWipeOut.name': { own: '自译，未经母语者审校' },
  'ScrollOfWipeOut.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
