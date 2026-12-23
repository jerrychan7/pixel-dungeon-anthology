// Bahasa Melayu（马来语）。取自 pd.ignore 下的 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 ms.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'lebah',
    desc: 'Walaupun kecil, lebah emas cenderung melindungi tuannya dengan garang. Namun hayatnya tidak panjang.',
  },
  Blacksmith: {
    name: 'tukang besi troll',
    gold1:
      'Hei manusia! Nak tolong aku tak? Ambil beliung ini dan cari beberapa _bijih emas gelap_, _15 keping_ dah cukup. Apa, nak balasan? Kau tamak...\nBaiklah, baiklah, aku takde duit, tapi boleh buat kerja tempa untuk kau. Anggaplah kau bertuah, aku sorang jer tukang besi kat sini.',
    blood1:
      'Hei manusia! Nak tolong aku tak? Ambil beliung ini dan _bunuh seekor kelawar_ dengannya, nak ada darah kat beliung ni. Apa, nak balasan? Kau tamak...\nBaiklah, baiklah, aku takde duit, tapi boleh buat kerja tempa untuk kau. Anggaplah kau bertuah, aku sorang jer tukang besi kat sini.',
    noPickaxe: 'Kau main-mainkan aku ke? Mana beliung aku?!',
    gold2: 'Bijih emas gelap. 15 keping. Haa, susah ke dapatkannya?',
    blood2: 'Aku nak darah kelawar ada dekat beliung ini. Chop chop!',
    completed: 'Ah, kau dah balik... Biar lambat asal selamat.',
    getLost: 'Aku sibuk. Pergi berambus!',
    looksBetter: '{item} kau nampaknya lebih baik berbanding dahulu',
    differentItems: 'Pilih 2 item yang berbeza, bukan item yang sama dua kali!',
    sameType: 'Pilih 2 item daripada jenis yang sama!',
    identify: 'Aku perlu tahu benda tu dulu, pergi kenal pasti dahulu.',
    cursed: 'Aku tak buat kerja pada item yang disumpah!',
    junk: 'Ini barang buruk, mutunya terlalu teruk!',
    cannotReforge: 'Aku tak boleh tempa semula item ini!',
    desc: 'Tukang besi troll ini nampak seperti troll biasa: tinggi dan kurus, dengan kulit yang warna dan teksturnya menyerupai batu. Dia sedang membelek-belek alatan yang terlalu kecil untuknya.',
  },
  Ghost: {
    name: 'hantu sedih',
    defenseVerb: 'mengelak',
    desc: 'Hantu hanya separa kelihatan. Ia seakan-akan cahaya pudar tanpa bentuk dengan rupa sedih.',
    rose1:
      'Helo pengembara... Dulu aku seperti kamu - kuat dan yakin... Dan sekarang aku sudah mati... Tetapi aku tidak boleh meninggalkan tempat ini... Tidak selagi aku belum mendapat _mawar kering_ aku... Ia sangat penting bagiku... Ada raksasa yang mencurinya dari jasadku...',
    rose2: 'Tolonglah... Bantu aku... _Cari mawar itu_...',
    rose3:
      'Ya! Ya!!! Inilah dia! Tolong berikannya kepadaku! Dan kamu boleh ambil salah satu item ini, mungkin ia berguna dalam pengembaraan kamu...',
    rat1: 'Helo pengembara... Dulu aku seperti kamu - kuat dan yakin... Dan sekarang aku sudah mati... Tetapi aku tidak boleh meninggalkan tempat ini... Tidak selagi aku belum membalas dendam... Bunuhlah _tikus kohong_ yang telah meragut nyawaku...',
    rat2: 'Tolonglah... Bantu aku... _Bunuh makhluk terkutuk itu_...',
    rat3: 'Ya! Makhluk hodoh itu sudah dibunuh dan akhirnya aku boleh berehat dengan tenang... Ambillah salah satu item ini, mungkin ia berguna dalam pengembaraan kamu...',
    curse1:
      'Helo pengembara... Dulu aku seperti kamu - kuat dan yakin... Dan sekarang aku sudah mati... Tetapi aku tidak boleh meninggalkan tempat ini, kerana aku terikat dengan sumpahan yang dahsyat... Tolonglah... Bantu aku... _Musnahkan sumpahan itu_...',
    curse2:
      'Terima kasih, {hero}! Sumpahan itu sudah terlerai dan akhirnya aku boleh berehat dengan tenang... Ambillah salah satu item ini, mungkin ia berguna dalam pengembaraan kamu...',
    yes: 'Ya, saya akan lakukannya untuk kamu',
    no: 'Tidak, saya tidak boleh bantu kamu',
    weapon: 'Senjata hantu',
    armor: 'Zirah hantu',
    farewell: 'Selamat tinggal, pengembara!',
  },
  Imp: {
    name: 'momok bercita-cita tinggi',
    defenseVerb: 'mengelak',
    desc: 'Momok merupakan setan peringkat rendah. Mereka tidak menonjol dari segi kekuatan atau bakat sihir. Sebaliknya mereka bijak dan suka bersosial, ramai momok suka bersama-sama dengan makhluk bukan-setan.',
    golems1:
      'Awak pengembara? Saya suka pengembara! Kalau ada yang perlu dibunuh, mereka selalu boleh diharap. Betul tak? Dengan ganjaran, tentulah ;)\nDalam kes saya, _golem_ yang perlu dibunuh. Begini, saya nak buka perniagaan kecil di sini, tetapi golem bodoh itu merosakkan perniagaan! Susah betul nak berunding dengan ketulan granit yang merayau, celaka! Jadi tolong bunuh... katakanlah _6 ekor_, dan ganjarannya milik awak.',
    monks1:
      'Awak pengembara? Saya suka pengembara! Kalau ada yang perlu dibunuh, mereka selalu boleh diharap. Betul tak? Dengan ganjaran, tentulah ;)\nDalam kes saya, _sami_ yang perlu dibunuh. Begini, saya nak buka perniagaan kecil di sini, tetapi orang gila ini tidak membeli apa-apa pun dan akan menakutkan pelanggan lain. Jadi tolong bunuh... katakanlah _8 orang_, dan ganjarannya milik awak.',
    golems2: 'Bagaimana dengan pemburuan golem tu?',
    monks2:
      'Oh, awak masih hidup! Saya tahu kung-fu awak lebih hebat ;) Jangan lupa kutip token sami-sami ini.',
    cya: 'Jumpa lagi, {hero}!',
    hey: 'Psst, {hero}!',
    message:
      'Oh ya! Awaklah adiwira saya!\nTentang ganjaran awak, saya tidak membawa wang tunai sekarang, tetapi saya ada sesuatu yang lebih baik. Ini cincin pusaka keluarga saya: datuk saya mengambilnya dari jari seorang paladin yang sudah mati.',
    reward: 'Ambil cincin',
  },
  ImpShopkeeper: {
    greetings: 'Hai, sahabat!',
    name: 'momok bercita-cita tinggi',
    desc: 'Momok merupakan setan peringkat rendah. Mereka tidak menonjol dari segi kekuatan atau bakat sihir. Sebaliknya mereka bijak dan suka bersosial, ramai momok suka bersama-sama dan berurus niaga dengan makhluk bukan-setan.',
  },
  MirrorImage: {
    name: 'imej cermin',
    desc: 'Ilusi ini sangat mirip dengan anda, tetapi lebih pucat dan sedikit terketar-ketar.',
  },
  RatKing: {
    name: 'raja tikus',
    notSleeping: 'Saya tidak tidur!',
    nonsense:
      'Apakah ini? Saya tidak mahu terlibat dengan perkara pelik ini. Kerajaan saya tidak boleh hidup tanpa saya!',
    desc: 'Raja tikus ini lebih besar dari tikus marsupial biasa dan ia memakai mahkota kecil di atas kepalanya.',
  },
  Shopkeeper: {
    name: 'pekedai',
    desc: 'Lelaki gempal ini nampaknya lebih sesuai berada di kawasan perniagaan sebuah bandar besar daripada di kurungan bawah tanah. Harga barangnya menjelaskan mengapa dia lebih suka berniaga di sini.',
  },
  Wandmaker: {
    name: 'pembuat tongkat sakti tua',
    defenseVerb: 'menyerap',
    desc: 'Lelaki tua yang masih sihat ini kelihatan agak keliru. Dia dilindungi oleh perisai sihir.',
    message:
      'Oh, nampaknya awak berjaya! Saya harap ia tidak terlalu menyusahkan awak. Seperti yang dijanjikan, awak boleh pilih salah satu tongkat sakti saya yang bermutu tinggi.',
    battle: 'Tongkat sakti tempur',
    nonBattle: 'Tongkat sakti bukan tempur',
    farewell: 'Semoga berjaya dalam pencarian awak, {hero}!',
    berry1:
      'Oh, sungguh menggembirakan dapat berjumpa orang yang baik di tempat seperti ini! Saya datang ke sini untuk mencari bahan yang jarang ditemui - _benih Rotberi_. Sebagai pengguna sihir, saya cukup mampu mempertahankan diri daripada raksasa di sini, tetapi saya cepat benar sesat, memalukan sungguh. Mungkin awak boleh tolong saya? Saya dengan senang hati akan membayar khidmat awak dengan salah satu tongkat sakti terbaik saya.',
    berry2: 'Sudah jumpa _benih Rotberi_, {hero}? Belum? Jangan risau, saya tidak tergesa-gesa.',
    dust1:
      'Oh, sungguh menggembirakan dapat berjumpa orang yang baik di tempat seperti ini! Saya datang ke sini untuk mencari bahan yang jarang ditemui - _debu mayat_. Ia boleh dikutip daripada tulang manusia, dan banyak terdapat di kurungan bawah tanah ini. Sebagai pengguna sihir, saya cukup mampu mempertahankan diri daripada raksasa di sini, tetapi saya cepat benar sesat, memalukan sungguh. Mungkin awak boleh tolong saya? Saya dengan senang hati akan membayar khidmat awak dengan salah satu tongkat sakti terbaik saya.',
    dust2:
      'Sudah jumpa _debu mayat_, {hero}? Longgokan tulang ialah tempat paling jelas untuk mencarinya.',
    fish1:
      'Oh, sungguh menggembirakan dapat berjumpa orang yang baik di tempat seperti ini! Saya datang ke sini untuk mencari bahan yang jarang ditemui: _ikan hantu_. Awak boleh menangkapnya dengan tangan kosong, tetapi ia sangat sukar dilihat di dalam air. Sebagai pengguna sihir, saya cukup mampu mempertahankan diri daripada raksasa di sini, tetapi saya cepat benar sesat, memalukan sungguh. Mungkin awak boleh tolong saya? Saya dengan senang hati akan membayar khidmat awak dengan salah satu tongkat sakti terbaik saya.',
    fish2: 'Sudah jumpa _ikan hantu_, {hero}? Cubalah cari di salah satu kolam di sini.',
  },
} satisfies Translation<typeof en, 'ms'>;
