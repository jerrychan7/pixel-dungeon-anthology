// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Sedang apa kamu di sini?!',
    tip1: 'Jangan melebih-lebihkan kekuatanmu, pakailah senjata dan zirah yang sanggup kamu tangani.',
    tip2: 'Tidak semua pintu di dungeon terlihat sekilas. Jika kamu mentok, carilah pintu tersembunyi.',
    tip3: 'Ingat, menaikkan Kekuatan bukan satu-satunya cara memakai perlengkapan yang lebih baik. Kamu bisa menempuh cara lain, yaitu menurunkan syarat kekuatannya dengan Gulungan Peningkatan.',
    tip4: 'Kamu bisa membelanjakan emas di toko pada lantai dungeon yang lebih dalam. Toko pertama ada di lantai 6.',
    tip5: 'Waspadalah terhadap Goo!',
    tip6: 'Pixel-Mart - semua yang kamu perlukan untuk petualangan yang sukses!',
    tip7: 'Identifikasi ramuan dan gulunganmu secepat mungkin. Jangan tunda sampai saat kamu benar-benar membutuhkannya.',
    tip8: 'Lapar tidak menyakitkan, tetapi kelaparan menyakitkan.',
    tip9: 'Serangan mendadak lebih besar peluangnya untuk kena. Misalnya, kamu bisa menyergap musuh dari balik pintu tertutup saat tahu ia mendekat.',
    tip10: 'Jangan biarkan Tengu keluar!',
    tip11: 'Pixel-Mart. Belanjakan uang. Hidup lebih lama.',
    tip12: 'Jika diserang beberapa monster sekaligus, cobalah mundur ke balik pintu.',
    tip13: 'Jika kamu terbakar sambil melayang, kamu tidak bisa memadamkan api dengan air.',
    tip14:
      'Tidak ada gunanya memiliki lebih dari satu Ankh sekaligus, karena sisanya akan hilang saat kamu bangkit.',
    tip15: 'BAHAYA! Mesin berat dapat menyebabkan cedera, kehilangan anggota badan atau kematian!',
    tip16: 'Pixel-Mart. Hidup lebih aman di dungeon.',
    tip17: 'Saat meningkatkan senjata yang disihir, ada kemungkinan enchantment-nya hancur.',
    tip18:
      'Senjata dan zirah lebih cepat rusak daripada tongkat dan cincin, tetapi ada lebih banyak cara untuk memperbaikinya.',
    tip19:
      'Satu-satunya cara memperoleh Gulungan Pemusnahan adalah menerimanya sebagai hadiah dari roh-roh dungeon.',
    tip20: 'Dilarang membawa senjata di hadapan Yang Mulia!',
    tip21: 'Pixel-Mart. Harga khusus untuk pemburu iblis!',
    burn: 'Saat kamu mencoba membaca papan itu, ia menyala dengan api kehijauan.',
  },
  Chasm: {
    title: 'Jurang',
    yes: 'Ya, aku tahu apa yang kulakukan',
    no: 'Tidak, aku berubah pikiran',
    jump: 'Yakin mau melompat ke jurang? Kamu bisa mati.',
    onDeath: 'Kamu mati terjatuh...',
  },
  AlchemyPot: {
    selectSeed: 'Pilih benih untuk dilempar',
  },
} satisfies Translation<typeof en, 'id'>;
