// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'Kamu tidak bisa membaca gulungan saat buta',
    unknownName: 'gulungan "{rune}"',
    unknownInfo:
      'Perkamen ini penuh tulisan yang tak terbaca dan berjudul rune {rune}. Siapa tahu apa jadinya jika dibaca keras-keras?',
  },
  InventoryScroll: {
    warning: 'Yakin mau membatalkan pemakaian gulungan ini? Gulungannya tetap akan habis.',
    yes: 'Ya, aku yakin',
    no: 'Tidak, aku berubah pikiran',
    title: 'Pilih sebuah barang',
  },
  ScrollOfChallenge: {
    name: 'Gulungan Tantangan',
    roar: 'Gulungan itu mengeluarkan raungan menantang yang bergema di seluruh dungeon!',
    info: 'Jika dibaca keras-keras, gulungan ini mengeluarkan raungan menantang yang membangunkan semua monster dan memberi tahu mereka letak pembacanya.',
  },
  ScrollOfEnchantment: {
    glows: '{item} milikmu bersinar dalam gelap',
    name: 'Gulungan Enchantment',
    title: 'Pilih barang yang bisa disihir',
    info: 'Gulungan ini mampu meresapkan enchantment acak ke senjata atau zirah, memberinya kekuatan khusus.',
  },
  ScrollOfIdentify: {
    name: 'Gulungan Identifikasi',
    title: 'Pilih barang untuk diidentifikasi',
    itIs: 'Ini adalah {item}',
    info: 'Secara permanen mengungkapkan semua rahasia dari satu item.',
  },
  ScrollOfLullaby: {
    name: 'Gulungan Nina Bobo',
    melody: 'Gulungan itu melantunkan melodi yang menenangkan.',
    one: 'Gulungan itu melantunkan melodi yang menenangkan dan {name} tertidur!',
    many: 'Gulungan itu melantunkan melodi yang menenangkan dan para monster tertidur!',
    info: 'Melodi yang menenangkan akan membuat semua makhluk dalam bidang pandangmu tertidur lelap, memberimu kesempatan untuk kabur atau menyerang mereka secara mendadak.',
  },
  ScrollOfMagicMapping: {
    layout: 'Kamu sekarang mengetahui tata letak lantai.',
    name: 'Gulungan Pemetaan Sihir',
    info: 'Saat gulungan ini dibaca, gambaran sebening kristal terukir di ingatanmu, memberitahumu denah lantai dengan tepat dan mengungkap semua rahasia tersembunyi. Letak barang dan makhluk tetap tidak diketahui.',
  },
  ScrollOfMirrorImage: {
    name: 'Gulungan Bayangan Cermin',
    info: 'Mantra pada gulungan ini menciptakan kembaran semu si pembaca, yang akan mengejar musuh-musuhnya.',
  },
  ScrollOfPsionicBlast: {
    name: 'Gulungan Ledakan Psionik',
    info: 'Gulungan ini menyimpan energi penghancur yang bisa disalurkan lewat batin untuk menimbulkan kerusakan besar pada semua makhluk dalam bidang pandang. Kilatan cahaya yang menyertainya membutakan sementara semua yang ada di area efek, termasuk pembaca gulungan.',
  },
  ScrollOfRecharging: {
    name: 'Gulungan Isi Ulang',
    nothing: 'gelombang energi mengalir di tas punggungmu, tetapi tidak terjadi apa-apa',
    info: 'Daya sihir mentah yang terikat dalam perkamen ini, saat dilepaskan, akan mengisi penuh semua tongkat milik pembacanya.',
    charged: {
      other: 'gelombang energi mengalir di tas punggungmu dan mengisi ulang tongkatmu',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Tas punggungmu bersinar dengan cahaya penyuci, dan energi jahat pun buyar.',
    notCleansed: 'Tas punggungmu bersinar dengan cahaya penyuci, tetapi tidak terjadi apa-apa.',
    name: 'Gulungan Penghapus Kutukan',
    info: 'Mantra pada gulungan ini langsung melucuti sihir jahat apa pun yang menghalangi pembaca melepaskan senjata, zirah, cincin, dan barang bawaannya.',
  },
  ScrollOfTeleportation: {
    teleported: 'Dalam sekejap mata kamu dipindahkan ke tempat lain di lantai ini.',
    noTeleport: 'Aura sihir kuat di tempat ini mencegahmu berteleportasi!',
    name: 'Gulungan Teleportasi',
    info: 'Mantra pada perkamen ini seketika memindahkan pembacanya ke tempat acak di lantai dungeon ini. Bisa dipakai untuk lolos dari bahaya, tetapi pembaca yang sial mungkin justru tiba di tempat yang lebih berbahaya.',
  },
  ScrollOfTerror: {
    name: 'Gulungan Teror',
    flash: 'Gulungan itu memancarkan kilatan cahaya merah yang menyilaukan',
    one: 'Gulungan itu memancarkan kilatan cahaya merah yang menyilaukan dan {name} melarikan diri!',
    many: 'Gulungan itu memancarkan kilatan cahaya merah yang menyilaukan dan para monster melarikan diri!',
    info: 'Kilatan cahaya merah akan mencekam semua makhluk dalam bidang pandangmu dengan teror, sehingga mereka berbalik dan lari. Menyerang musuh yang sedang lari akan menghilangkan efeknya.',
  },
  ScrollOfUpgrade: {
    looksBetter: '{item} milikmu jelas tampak lebih bagus sekarang',
    name: 'Gulungan Peningkatan',
    title: 'Pilih barang untuk ditingkatkan',
    info: 'Gulungan ini meningkatkan satu barang dan memperbaiki mutunya. Tongkat bertambah daya dan jumlah muatannya; senjata menimbulkan kerusakan lebih besar atau lebih sering kena sasaran; zirah menangkis pukulan lebih banyak; efek cincin pada pemakainya menguat. Senjata dan zirah juga membutuhkan Kekuatan lebih sedikit, dan kutukan apa pun pada barang itu akan dicabut.',
  },
  ScrollOfWipeOut: {
    blinded: 'Kamu tidak bisa membaca gulungan saat buta',
    name: 'Gulungan Pemusnahan',
    info: 'Bacalah gulungan ini untuk melepaskan murka roh-roh dungeon yang membunuh segalanya di lantai ini. Yah, hampir segalanya. Beberapa makhluk yang lebih kuat mungkin tidak terpengaruh.',
  },
} satisfies Translation<typeof en, 'id'>;
