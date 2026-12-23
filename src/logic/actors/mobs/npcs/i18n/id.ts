// Bahasa Indonesia（印尼语）。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4），均为 GPLv3；
// 其余自译，未经母语者审校。每一条取自哪里见同目录的 id.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'lebah emas',
    desc: 'Walaupun kecil, lebah emas cenderung melindungi tuannya dengan garang. Tetapi umurnya tidak panjang.',
  },
  Blacksmith: {
    name: 'pandai besi troll',
    gold1:
      'Hei manusia! Mau berguna, eh? Ambil beliung ini dan tambangkan aku _bijih emas gelap_, _15 buah_ mestinya cukup. Apa maksudmu, bagaimana aku membayarnya? Dasar rakus...\nBaik, baik, aku tidak punya uang untuk membayar, tapi aku bisa mengerjakan pandai besi untukmu. Anggap dirimu beruntung, cuma aku pandai besi di sekitar sini.',
    blood1:
      'Hei manusia! Mau berguna, eh? Ambil beliung ini dan _bunuh seekor kelelawar_ dengannya, aku butuh darahnya di mata beliung itu. Apa maksudmu, bagaimana aku membayarnya? Dasar rakus...\nBaik, baik, aku tidak punya uang untuk membayar, tapi aku bisa mengerjakan pandai besi untukmu. Anggap dirimu beruntung, cuma aku pandai besi di sekitar sini.',
    noPickaxe: 'Kau mempermainkanku? Mana beliungku?!',
    gold2: 'Bijih emas gelap. 15 buah. Serius, sesusah itukah?',
    blood2: 'Sudah kubilang aku butuh darah kelelawar di beliung itu. Cepat!',
    completed: 'Oh, kau sudah kembali... Lebih baik terlambat daripada tidak sama sekali.',
    getLost: 'Aku sibuk. Enyahlah!',
    looksBetter: '{item} milikmu jelas tampak lebih bagus sekarang',
    differentItems: 'Pilih 2 barang yang berbeda, bukan barang yang sama dua kali!',
    sameType: 'Pilih 2 barang yang sejenis!',
    identify: 'Aku harus tahu apa yang kukerjakan, identifikasi dulu!',
    cursed: 'Aku tidak mengerjakan barang terkutuk!',
    junk: 'Ini rongsokan, mutunya terlalu jelek!',
    cannotReforge: 'Aku tidak bisa menempa ulang barang-barang ini!',
    desc: 'Pandai besi troll ini terlihat seperti troll pada umumnya: tinggi dan kurus, dengan kulit yang warna dan teksturnya menyerupai batu. Ia sedang mengutak-atik perkakas yang terlalu kecil untuk ukurannya.',
  },
  Ghost: {
    name: 'hantu sedih',
    defenseVerb: 'menghindar',
    desc: 'Hantu itu nyaris tak terlihat. Ia tampak seperti noda cahaya redup tanpa bentuk dengan wajah berduka.',
    rose1:
      'Halo petualang... Dulu aku sepertimu - kuat dan percaya diri... Dan sekarang aku sudah mati... Tapi aku tidak bisa meninggalkan tempat ini... Tidak sebelum aku mendapatkan _mawar kering_-ku... Benda itu sangat penting bagiku... Ada monster yang mencurinya dari jasadku...',
    rose2: 'Kumohon... Tolong aku... _Temukan mawar itu_...',
    rose3:
      'Ya! Ya!!! Itu dia! Tolong berikan padaku! Dan kamu boleh mengambil salah satu barang ini, mungkin akan berguna dalam perjalananmu...',
    rat1: 'Halo petualang... Dulu aku sepertimu - kuat dan percaya diri... Dan sekarang aku sudah mati... Tapi aku tidak bisa meninggalkan tempat ini... Tidak sebelum aku membalas dendam... Bunuhlah _tikus busuk_ yang telah merenggut nyawaku...',
    rat2: 'Kumohon... Tolong aku... _Bunuh makhluk terkutuk itu_...',
    rat3: 'Ya! Makhluk jelek itu sudah mati dan akhirnya aku bisa beristirahat... Silakan ambil salah satu barang ini, mungkin akan berguna dalam perjalananmu...',
    curse1:
      'Halo petualang... Dulu aku sepertimu - kuat dan percaya diri... Dan sekarang aku sudah mati... Tapi aku tidak bisa meninggalkan tempat ini, karena aku terikat kutukan yang mengerikan... Kumohon... Tolong aku... _Hancurkan kutukan itu_...',
    curse2:
      'Terima kasih, {hero}! Kutukannya sudah patah dan akhirnya aku bisa beristirahat... Silakan ambil salah satu barang ini, mungkin akan berguna dalam perjalananmu...',
    yes: 'Ya, akan kulakukan untukmu',
    no: 'Tidak, aku tidak bisa membantumu',
    weapon: 'Senjata hantu',
    armor: 'Zirah hantu',
    farewell: 'Selamat tinggal, petualang!',
  },
  Imp: {
    name: 'imp ambisius',
    defenseVerb: 'mengelak',
    desc: 'Imp adalah iblis kelas rendah. Mereka tidak menonjol dalam hal kekuatan maupun bakat sihir, tetapi cukup cerdik dan pandai bergaul. Banyak imp lebih suka hidup di antara makhluk yang bukan iblis.',
    golems1:
      'Kamu petualang? Aku suka petualang! Kalau ada yang perlu dibunuh, mereka selalu bisa diandalkan. Betul, kan? Tentu saja dengan imbalan ;)\nDalam urusanku, _golem_-lah yang perlu dibunuh. Begini, aku mau membuka usaha kecil di sini, tapi golem-golem bodoh itu merusak bisnis! Susah sekali berunding dengan bongkahan granit keluyuran, sialan! Jadi tolong bunuh... katakanlah _6 ekor_, dan hadiahnya jadi milikmu.',
    monks1:
      'Kamu petualang? Aku suka petualang! Kalau ada yang perlu dibunuh, mereka selalu bisa diandalkan. Betul, kan? Tentu saja dengan imbalan ;)\nDalam urusanku, _biksu_-lah yang perlu dibunuh. Begini, aku mau membuka usaha kecil di sini, tapi orang-orang gila ini tidak membeli apa pun dan bakal menakuti pelanggan lain. Jadi tolong bunuh... katakanlah _8 orang_, dan hadiahnya jadi milikmu.',
    golems2: 'Bagaimana perburuan golemmu?',
    monks2:
      'Oh, kamu masih hidup! Aku sudah tahu kung-fumu lebih hebat ;) Jangan lupa ambil token para biksu itu.',
    cya: 'Sampai jumpa, {hero}!',
    hey: 'Psst, {hero}!',
    message:
      'Oh ya! Kamu pahlawanku!\nSoal hadiahmu, sekarang aku tidak membawa uang tunai, tapi aku punya yang lebih baik. Ini cincin pusaka keluargaku: kakekku mengambilnya dari jari paladin yang sudah mati.',
    reward: 'Ambil cincinnya',
  },
  ImpShopkeeper: {
    greetings: 'Hai, teman!',
    name: 'imp ambisius',
    desc: 'Imp adalah iblis kelas rendah. Mereka tidak menonjol dalam hal kekuatan maupun bakat sihir. Tetapi mereka cukup cerdik dan pandai bergaul, dan banyak imp lebih suka hidup dan berdagang di antara makhluk yang bukan iblis.',
  },
  MirrorImage: {
    name: 'bayangan cermin',
    desc: 'Ilusi ini sangat mirip denganmu, tetapi lebih pucat dan sedikit berkedut.',
  },
  RatKing: {
    name: 'raja tikus',
    notSleeping: 'Aku tidak sedang tidur!',
    nonsense:
      'Ada apa? Aku tidak punya waktu untuk omong kosong ini. Kerajaanku tidak akan memerintah dirinya sendiri!',
    desc: 'Tikus ini sedikit lebih besar daripada tikus marsupial biasa dan memakai mahkota mungil di kepalanya.',
  },
  Shopkeeper: {
    name: 'penjaga toko',
    desc: 'Pria gempal ini tampaknya lebih cocok berada di kawasan dagang kota besar daripada di dungeon. Harga-harganya menjelaskan mengapa ia lebih suka berjualan di sini.',
  },
  Wandmaker: {
    name: 'pembuat tongkat tua',
    defenseVerb: 'menyerap',
    desc: 'Pria tua yang masih bugar ini tampak agak kebingungan. Ia dilindungi perisai sihir.',
    message:
      'Oh, rupanya kamu berhasil! Semoga tidak terlalu merepotkanmu. Seperti janjiku, kamu boleh memilih salah satu tongkat bermutu tinggiku.',
    battle: 'Tongkat tempur',
    nonBattle: 'Tongkat non-tempur',
    farewell: 'Semoga berhasil dalam misimu, {hero}!',
    berry1:
      'Oh, sungguh kejutan menyenangkan bertemu orang baik di tempat seperti ini! Aku datang untuk mencari bahan langka - _benih Rotberry_. Sebagai pengguna sihir, aku cukup mampu membela diri dari monster di sini, tapi aku cepat sekali tersesat, memalukan memang. Mungkin kamu bisa membantuku? Dengan senang hati akan kubayar jasamu dengan salah satu tongkat terbaikku.',
    berry2: 'Sudah dapat _benih Rotberry_, {hero}? Belum? Jangan khawatir, aku tidak terburu-buru.',
    dust1:
      'Oh, sungguh kejutan menyenangkan bertemu orang baik di tempat seperti ini! Aku datang untuk mencari bahan langka - _debu mayat_. Bahan itu bisa dikumpulkan dari sisa-sisa kerangka, dan di dungeon jumlahnya banyak. Sebagai pengguna sihir, aku cukup mampu membela diri dari monster di sini, tapi aku cepat sekali tersesat, memalukan memang. Mungkin kamu bisa membantuku? Dengan senang hati akan kubayar jasamu dengan salah satu tongkat terbaikku.',
    dust2:
      'Sudah dapat _debu mayat_, {hero}? Tumpukan tulang adalah tempat paling jelas untuk mencarinya.',
    fish1:
      'Oh, sungguh kejutan menyenangkan bertemu orang baik di tempat seperti ini! Aku datang untuk mencari bahan langka: _ikan hantu_. Kamu bisa menangkapnya dengan tangan kosong, tapi ikan itu sangat sulit terlihat di dalam air. Sebagai pengguna sihir, aku cukup mampu membela diri dari monster di sini, tapi aku cepat sekali tersesat, memalukan memang. Mungkin kamu bisa membantuku? Dengan senang hati akan kubayar jasamu dengan salah satu tongkat terbaikku.',
    fish2: 'Sudah dapat _ikan hantu_, {hero}? Coba cari di salah satu kolam di sini.',
  },
} satisfies Translation<typeof en, 'id'>;
