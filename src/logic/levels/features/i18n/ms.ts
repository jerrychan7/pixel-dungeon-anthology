// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: 'Apa awak buat di sini?!',
    tip1: 'Jangan terlalu yakin dengan kekuatan anda, gunakan senjata dan zirah yang anda mampu.',
    tip2: 'Bukan semua pintu di kurungan bawah tanah kelihatan pada pandangan pertama. Jika anda buntu, carilah pintu tersembunyi.',
    tip3: 'Ingat, menaikkan Kekuatan bukan satu-satunya cara untuk menggunakan kelengkapan yang lebih baik. Anda boleh ambil jalan lain, iaitu menurunkan keperluan kekuatannya dengan Skrol Naik Taraf.',
    tip4: 'Anda boleh membelanjakan emas di kedai pada aras kurungan bawah tanah yang lebih dalam. Kedai pertama terdapat di aras 6.',
    tip5: 'Hati-hati dengan Goo!',
    tip6: 'Pixel-Mart - semua yang anda perlukan untuk pengembaraan yang berjaya!',
    tip7: 'Kenal pasti posyen dan skrol anda secepat mungkin. Jangan bertangguh sehingga saat anda benar-benar memerlukannya.',
    tip8: 'Rasa lapar tidak menyakitkan, tetapi kebuluran amat menyakitkan.',
    tip9: 'Serangan hendap lebih berpeluang mengena. Contohnya, anda boleh menyerang hendap musuh dari sebalik pintu tertutup apabila anda tahu ia sedang menghampiri.',
    tip10: 'Jangan biarkan Tengu keluar!',
    tip11: 'Pixel-Mart. Belanja wang. Hidup lebih lama.',
    tip12:
      'Apabila anda diserang oleh beberapa raksasa serentak, cubalah berundur ke sebalik pintu.',
    tip13: 'Jika anda terbakar sambil terapung, anda tidak boleh memadamkan api dengan air.',
    tip14:
      'Tiada gunanya memiliki lebih daripada satu Ankh pada masa yang sama, kerana anda akan kehilangan yang lain apabila dihidupkan semula.',
    tip15:
      'BAHAYA! Mesin berat boleh menyebabkan kecederaan, kehilangan anggota badan atau kematian!',
    tip16: 'Pixel-Mart. Hidup lebih selamat di kurungan bawah tanah.',
    tip17: 'Apabila anda menaik taraf senjata yang disihir, ada kemungkinan sihir itu musnah.',
    tip18:
      'Senjata dan zirah lebih cepat rosak daripada tongkat sakti dan cincin, tetapi ada lebih banyak cara untuk membaikinya.',
    tip19:
      'Satu-satunya cara memperoleh Skrol Pemusnahan ialah menerimanya sebagai hadiah daripada roh kurungan bawah tanah.',
    tip20: 'Senjata tidak boleh dibawa jika menghadap Tuanku!',
    tip21: 'Pixel-Mart. Harga istimewa untuk pemburu setan!',
    burn: 'Sebaik anda cuba membaca papan tanda itu, ia marak dengan api kehijauan.',
  },
  Chasm: {
    title: 'Jurang',
    yes: 'Ya, saya tahu apa yang saya buat',
    no: 'Tidak, saya ubah fikiran',
    jump: 'Anda pasti mahu terjun ke dalam jurang itu? Anda boleh mati.',
    onDeath: 'Anda mati terjatuh...',
  },
  AlchemyPot: {
    selectSeed: 'Pilih benih untuk dilontar',
  },
} satisfies Translation<typeof en, 'ms'>;
