// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Bee.name': ['shattered', 'actors.mobs.bee.name'],
  'Bee.desc': {
    from: ['remixed', 'Bee_Desc'],
    edits: [
      [
        'Meskipun ukurannya kecil, lebah cenderung melindungi sarangnya dengan keras. Mereka tidak hidup lama sekalipun.',
        'Walaupun kecil, lebah emas cenderung melindungi tuannya dengan garang. Tetapi umurnya tidak panjang.',
      ],
    ],
    reason: '来源指普通蜜蜂的巢，这里是金蜂护主',
  },
  'Blacksmith.name': ['shattered', 'actors.mobs.npcs.blacksmith.name'],
  'Blacksmith.gold1': {
    from: ['remixed', 'Blacksmith_Gold1'],
    edits: [
      [
        'Kau ingin berguna, kan? Ambil kapak ini dan carikan aku _Biji emas hitam_, _15 buah_sudah cukup harusnya. Apa maksudmu, bagaimana saya membayarnya? Kau rakus... Ok, ok, aku tidak punya uang untuk membayarmu, tapi aku bisa membuatkan sesuatu untukmu. Anggap saja kau beruntung, aku satu-satunya pandai besi didaerah ini.',
        'Mau berguna, eh? Ambil beliung ini dan tambangkan aku _bijih emas gelap_, _15 buah_ mestinya cukup. Apa maksudmu, bagaimana aku membayarnya? Dasar rakus... Baik, baik, aku tidak punya uang untuk membayar, tapi aku bisa menempakan sesuatu untukmu. Anggap dirimu beruntung, cuma aku pandai besi di sekitar sini.',
      ],
    ],
    reason: '称呼统一成 kamu、aku；称呼统一成 kamu',
  },
  'Blacksmith.blood1': {
    from: ['remixed', 'Blacksmith_Blood1'],
    edits: [
      [
        'Kau ingin berguna, kan? Ambil kapak ini dan _Bunuh kalelawar_ dengan itu, Aku butuh darahnya pada mata pisaunya. Apa maksudmu, bagaimana saya membayarnya? Kau rakus... Ok, ok, aku tidak punya uang untuk membayarmu, tapi aku bisa membuatkan sesuatu untukmu. Anggap saja kau beruntung, aku satu-satunya pandai besi didaerah ini.',
        'Mau berguna, eh? Ambil beliung ini dan _bunuh seekor kelelawar_ dengannya, aku butuh darahnya di mata beliung itu. Apa maksudmu, bagaimana aku membayarnya? Dasar rakus... Baik, baik, aku tidak punya uang untuk membayar, tapi aku bisa menempakan sesuatu untukmu. Anggap dirimu beruntung, cuma aku pandai besi di sekitar sini.',
      ],
    ],
    reason: '称呼统一成 kamu、aku；称呼统一成 kamu',
  },
  'Blacksmith.noPickaxe': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.lost_pick'],
    edits: [['Apa kamu', 'Kau']],
    reason: '铁匠台词里有错字（Biji、kalelawar、kapakku）和没译的 Chop chop',
  },
  'Blacksmith.gold2': {
    from: ['remixed', 'Blacksmith_Txt3'],
    edits: [['Biji emas hitam.', 'Bijih emas gelap.']],
    reason: '铁匠台词里有错字（Biji、kalelawar、kapakku）和没译的 Chop chop',
  },
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [
      [
        'Aku bilang aku butuh darah kalelawar di kapakku. Chop chop!',
        'Sudah kubilang aku butuh darah kelelawar di beliung itu. Cepat!',
      ],
    ],
    reason: '铁匠台词里有错字（Biji、kalelawar、kapakku）和没译的 Chop chop',
  },
  'Blacksmith.completed': {
    from: ['remixed', 'Blacksmith_Completed'],
    edits: [['Anda telah', 'kau sudah']],
    reason: '称呼统一成 kamu、aku',
  },
  'Blacksmith.getLost': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.get_lost'],
    edits: [['Pergilah!', 'Enyahlah!']],
    reason: '铁匠台词里有错字（Biji、kalelawar、kapakku）和没译的 Chop chop',
  },
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['Anda 1%s lebih terlihat membaik', '{item} milikmu jelas tampak lebih bagus']],
    reason: '称呼统一成 kamu、aku',
  },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [['item yang berbeda, tidak item', 'barang yang berbeda, bukan barang']],
    reason: 'item 改 barang，句子改顺',
  },
  'Blacksmith.sameType': {
    from: ['remixed', 'Blacksmith_Verify2'],
    edits: [['item yang sama tipenya!', 'barang yang sejenis!']],
    reason: 'item 改 barang，句子改顺',
  },
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [
      [
        'aku akan mengerjakan apa, identifikasi itu dulu.',
        'apa yang kukerjakan, identifikasi dulu!',
      ],
    ],
    reason: 'item 改 barang，句子改顺',
  },
  'Blacksmith.cursed': {
    from: ['remixed', 'Blacksmith_Verify4'],
    edits: [['Saya tidak bekerja dengan benda', 'Aku tidak mengerjakan barang']],
    reason: '称呼统一成 kamu、aku',
  },
  'Blacksmith.junk': ['remixed', 'Blacksmith_Verify5'],
  'Blacksmith.cannotReforge': {
    from: ['remixed', 'Blacksmith_Verify6'],
    edits: [
      ['Saya tidak dapat menenmpa ulang barang', 'Aku tidak bisa menempa ulang barang-barang'],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      [
        'Troll pandai besi ini terlihat sama dengan troll lainnya. Ia pendek dan kurus, dan kulitnya menyerupai baru baik warna maupun teksturnya. Ia sedang mengutak-atik dengan alat kecil yang tidak proporsional.',
        'Pandai besi troll ini terlihat seperti troll pada umumnya: tinggi dan kurus, dengan kulit yang warna dan teksturnya menyerupai batu. Ia sedang mengutak-atik perkakas yang terlalu kecil untuk ukurannya.',
      ],
    ],
    reason: '来源把 tall 译成矮，石头译成 baru',
  },
  'Ghost.name': ['shattered', 'actors.mobs.npcs.ghost.name'],
  'Ghost.defenseVerb': ['remixed', 'Bat_Defense'],
  'Ghost.desc': {
    from: ['remixed', 'Ghost_Desc'],
    edits: [
      [
        'hampir tidak terlihat. Itu terlihat seperti titik cahaya redup tak berbentuk dengan wajah sedih.',
        'nyaris tak terlihat. Ia tampak seperti noda cahaya redup tanpa bentuk dengan wajah berduka.',
      ],
    ],
    reason: '改顺',
  },
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        'sama seperti Anda - kuat dan percaya diri... tapi sekarang saya sudah mati... Tapi saya tidak bisa meninggalkan tempat ini... Tidak sampai aku menemukan _bunga rose keringku_... Itu sangat berguna untukku... Beberapa monster mencurinya dari tubuhku...',
        'sepertimu - kuat dan percaya diri... Dan sekarang aku sudah mati... Tapi aku tidak bisa meninggalkan tempat ini... Tidak sebelum aku mendapatkan _mawar kering_-ku... Benda itu sangat penting bagiku... Ada monster yang mencurinya dari jasadku...',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Ghost.rose2': { own: '自译，未经母语者审校' },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [
      [
        'Ini dia! Mohon berikan padaku! Dan Anda boleh mengambil salah satu item ini, mungkin mereka akan berguna di petualangan Anda.',
        'Itu dia! Tolong berikan padaku! Dan kamu boleh mengambil salah satu barang ini, mungkin akan berguna dalam perjalananmu...',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [
      [
        'Saat saya sepertimu - kuat dan percaya diri... dan sekarang aku mati... Tapi aku tidak bisa meninggalkan tempat ini... Tidak sampai saya balas dendam.... Bunuh...Tikus Busuk_, yang telah mengambil',
        'Dulu aku sepertimu - kuat dan percaya diri... Dan sekarang aku sudah mati... Tapi aku tidak bisa meninggalkan tempat ini... Tidak sebelum aku membalas dendam... Bunuhlah _tikus busuk_ yang telah merenggut',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Ghost.rat2': {
    from: ['remixed', 'Ghost_Rat2'],
    edits: [
      [
        'Tolong... Tolong aku... Bunuh mahluk itu...',
        'Kumohon... Tolong aku... _Bunuh makhluk terkutuk itu_...',
      ],
    ],
    reason: '幽灵台词改顺',
  },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'buruk itu telah terbunuh dan saya akhirnya dapat beristirahat... Mohon ambil salah satu item ini, mungkin mereka akan berguna di petualangan Anda.',
        'jelek itu sudah mati dan akhirnya aku bisa beristirahat... Silakan ambil salah satu barang ini, mungkin akan berguna dalam perjalananmu...',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Ghost.curse1': { own: '自译，未经母语者审校' },
  'Ghost.curse2': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'Ya! Makhluk buruk itu telah terbunuh dan saya akhirnya dapat beristirahat... Mohon ambil salah satu item ini, mungkin mereka akan berguna di petualangan Anda.',
        'Terima kasih, {hero}! Kutukannya sudah patah dan akhirnya aku bisa beristirahat... Silakan ambil salah satu barang ini, mungkin akan berguna dalam perjalananmu...',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': {
    from: ['shattered', 'items.artifacts.driedrose$ghosthero.defeated_by_boss_3'],
    edits: [['Tidak... Aku tidak bisa...', 'Tidak, aku tidak bisa membantumu']],
    reason: '幽灵台词改顺',
  },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': ['remixed', 'WndSadGhost_Armor'],
  'Ghost.farewell': ['shattered', 'windows.wndsadghost.farewell'],
  'Imp.name': ['shattered', 'actors.mobs.npcs.imp.name'],
  'Imp.defenseVerb': ['remixed', 'Bat_Defense'],
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [
      [
        'yang lebih rendah. Mereka terkenal baik karena kekuatan maupun bakat sihir mereka, tetapi mereka cukup pintar dan mudah bergaul. Banyak imp lebih suka hidup di antara non-iblis.',
        'kelas rendah. Mereka tidak menonjol dalam hal kekuatan maupun bakat sihir, tetapi cukup cerdik dan pandai bergaul. Banyak imp lebih suka hidup di antara makhluk yang bukan iblis.',
      ],
    ],
    reason: '来源把“不以力量或法术见长”译反',
  },
  'Imp.golems1': {
    from: ['shattered', 'actors.mobs.npcs.imp.old_golems_1'],
    edits: [
      [
        'Dalam kasus saya, _golem_ yang perlu dibunuh. Soalnya, saya akan memulai bisnis kecil-kecilan di sini, tapi golem bodoh itu buruk untuk bisnisku! Sangat sulit untuk bernegosiasi dengan bongkahan granit yang berkeliaran, sialan! Jadi tolong bunuh... kira-kira _4 dari mereka_ dan hadiah ini menjadi',
        'Kamu petualang? Aku suka petualang! Kalau ada yang perlu dibunuh, mereka selalu bisa diandalkan. Betul, kan? Tentu saja dengan imbalan ;) Dalam urusanku, _golem_-lah yang perlu dibunuh. Begini, aku mau membuka usaha kecil di sini, tapi golem-golem bodoh itu merusak bisnis! Susah sekali berunding dengan bongkahan granit keluyuran, sialan! Jadi tolong bunuh... katakanlah _6 golem_, dan hadiahnya jadi',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Imp.monks1': {
    from: ['remixed', 'Imp_Monks1'],
    edits: [
      [
        'Apakah Anda seorang petualang? Saya suka petualang! Anda selalu dapat mengandalkan mereka jika ada sesuatu yang perlu dibunuh. Apakah saya benar? Untuk hadiah, tentu saja ;) Dalam kasus saya ini adalah _monks_ yang perlu dibunuh. Anda tahu, saya akan memulai bisnis kecil di sini, tetapi orang gila ini tidak membeli apa pun sendiri dan akan menakuti pelanggan lain. Jadi tolong, bunuh... katakanlah _8 dari mereka_ dan hadiah menjadi',
        'Kamu petualang? Aku suka petualang! Kalau ada yang perlu dibunuh, mereka selalu bisa diandalkan. Betul, kan? Tentu saja dengan imbalan ;) Dalam urusanku, _biksu_-lah yang perlu dibunuh. Begini, aku mau membuka usaha kecil di sini, tapi orang-orang gila ini tidak membeli apa pun dan bakal menakuti pelanggan lain. Jadi tolong bunuh... katakanlah _8 orang_, dan hadiahnya jadi',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Imp.golems2': {
    from: ['remixed', 'Imp_Golems2'],
    edits: [['perjalanan golem safari Anda?', 'perburuan golemmu?']],
    reason: '称呼统一成 kamu、aku',
  },
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [
      [
        'Ah, kamu masih hidup! Saya tahu bahwa kung-fu Anda lebih kuat ;) Jangan lupa untuk mengambil token biksu ini.',
        'Oh, kamu masih hidup! Aku sudah tahu kung-fumu lebih hebat ;) Jangan lupa ambil token para biksu itu.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Imp.cya': ['shattered', 'actors.mobs.npcs.imp.cya'],
  'Imp.hey': ['shattered', 'actors.mobs.npcs.imp.hey'],
  'Imp.message': {
    from: ['remixed', 'WndImp_Message'],
    edits: [
      [
        'Kau pahlawanku! Mengenai hadiahmu, saya tidak punya uang sekarang, tapi saya akan memberikanmu sesuatu yang lebih baik. Ini adalah cincin milik keluargaku: kakekku mengambilnya dari jari ksatria yang telah',
        'Kamu pahlawanku! Soal hadiahmu, sekarang aku tidak membawa uang tunai, tapi aku punya yang lebih baik. Ini cincin pusaka keluargaku: kakekku mengambilnya dari jari paladin yang sudah',
      ],
    ],
    reason: '称呼统一成 kamu、aku；称呼统一成 kamu',
  },
  'Imp.reward': ['shattered', 'windows.wndimpold.reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': ['shattered', 'actors.mobs.npcs.imp.name'],
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [
      [
        'yang lebih rendah. Mereka terkenal baik karena kekuatan maupun bakat sihir mereka. Tapi mereka cukup pintar dan mudah bergaul, dan banyak dari imp lebih suka hidup dan berbisnis di antara non-iblis.',
        'kelas rendah. Mereka tidak menonjol dalam hal kekuatan maupun bakat sihir. Tetapi mereka cukup cerdik dan pandai bergaul, dan banyak imp lebih suka hidup dan berdagang di antara makhluk yang bukan iblis.',
      ],
    ],
    reason: '来源把“不以力量或法术见长”译反',
  },
  'MirrorImage.name': {
    from: ['remixed', 'MirrorImage_Name'],
    edits: [['Bayangan', 'bayangan']],
    reason: '大小写、标点照英文',
  },
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [['dengan Anda,', 'denganmu,']],
    reason: '称呼统一成 kamu、aku',
  },
  'RatKing.name': ['shattered', 'actors.mobs.npcs.ratking.name'],
  'RatKing.notSleeping': {
    from: ['remixed', 'RatKing_Info1'],
    edits: [['Saya', 'Aku']],
    reason: '称呼统一成 kamu、aku',
  },
  'RatKing.nonsense': {
    from: ['shattered', 'actors.mobs.npcs.ratking.what_is_it'],
    edits: [
      [
        'Apaan? Gua gak punya waktu buat omong kosong ni. Kerajaan gua gak bakal bisa ngaturin diri',
        'Ada apa? Aku tidak punya waktu untuk omong kosong ini. Kerajaanku tidak akan memerintah dirinya',
      ],
    ],
    reason: '来源是俚语 gua、gak',
  },
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [
      [
        'lebih besar dari tikus marsupial dan memakai mahkota kecil',
        'sedikit lebih besar daripada tikus marsupial biasa dan memakai mahkota mungil',
      ],
    ],
    reason: '按英文补 sedikit',
  },
  'Shopkeeper.name': ['shattered', 'actors.mobs.npcs.shopkeeper.name'],
  'Shopkeeper.desc': {
    from: ['shattered', 'actors.mobs.npcs.shopkeeper.desc'],
    edits: [
      [
        'gemuk ini terlihat lebih cocok untuk distrik perdagangan di kota besar daripada terungku. Harganya menjelaskan mengapa dia lebih memilih berbisnis',
        'gempal ini tampaknya lebih cocok berada di kawasan dagang kota besar daripada di dungeon. Harga-harganya menjelaskan mengapa ia lebih suka berjualan',
      ],
    ],
    reason: 'dungeon 全书照写，不叫 terungku',
  },
  'Wandmaker.name': {
    from: ['remixed', 'WandMaker_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Wandmaker.defenseVerb': {
    from: ['remixed', 'WandMaker_Defense'],
    edits: [['terserap', 'menyerap']],
    reason: '来源是被动式，主语是防守方时语法不对',
  },
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [
      [
        'tapi sehat ini memasang ekspresi sedikit bingung. Dia dilindungi oleh perisai ajaib.',
        'yang masih bugar ini tampak agak kebingungan. Ia dilindungi perisai sihir.',
      ],
    ],
    reason: '改顺',
  },
  'Wandmaker.message': {
    from: ['remixed', 'WndWandmaker_Message'],
    edits: [
      [
        'saya melihat Anda telah berhasil! Saya berharap hal ini tidak menyusahkan Anda terlalu banyak. Seperti janji saya, Anda dapat memilih salah satu tongkat berkualitas tinggi saya.',
        'rupanya kamu berhasil! Semoga tidak terlalu merepotkanmu. Seperti janjiku, kamu boleh memilih salah satu tongkat bermutu tinggiku.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Wandmaker.battle': {
    from: ['remixed', 'WndWandmaker_Battle'],
    edits: [['Perang', 'tempur']],
    reason: '改顺',
  },
  'Wandmaker.nonBattle': {
    from: ['remixed', 'WndWandmaker_Battle'],
    edits: [['Perang', 'non-tempur']],
    reason: 'non-combat 漏了“非”',
  },
  'Wandmaker.farewell': {
    from: ['shattered', 'windows.wndwandmaker.farewell'],
    edits: [['beruntung dalam tugasmu, %s!', 'berhasil dalam misimu, {hero}!']],
    reason: '占位符和敬语按本项目写法',
  },
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        'kejutan yang menyenangkan bertemu orang yang baik di tempat seperti itu! Saya datang ke sini untuk bahan langka - _Benih Rotberry_. Menjadi pengguna sihir, aku cukup bisa membela diri melawan monster lokal, tapi aku tersesat dalam waktu singkat, itu sangat memalukan. Mungkin Anda bisa membantu saya? Saya akan dengan senang hati membayar layanan Anda dengan salah satu tongkat terbaik saya.',
        'sungguh kejutan menyenangkan bertemu orang baik di tempat seperti ini! Aku datang untuk mencari bahan langka - _benih Rotberry_. Sebagai pengguna sihir, aku cukup mampu membela diri dari monster di sini, tapi aku cepat sekali tersesat, memalukan memang. Mungkin kamu bisa membantuku? Dengan senang hati akan kubayar jasamu dengan salah satu tongkat terbaikku.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Wandmaker.berry2': {
    from: ['remixed', 'WandMaker_Berry2'],
    edits: [
      [
        'Adakah keberuntungan dengan benih Rotberry, %s? Tidak? Jangan khawatir, saya',
        'Sudah dapat _benih Rotberry_, {hero}? Belum? Jangan khawatir, aku',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        'kejutan yang menyenangkan bertemu orang yang baik di tempat seperti itu! Saya datang ke sini untuk bahan langka - _debu mayat_. Itu dapat dikumpulkan dari sisa-sisa kerangka dan ada banyak dari mereka di ruang bawah tanah. Menjadi pengguna sihir, aku cukup bisa membela diri melawan monster lokal, tapi aku tersesat dalam waktu singkat, itu sangat memalukan. Mungkin Anda bisa membantu saya? Saya akan dengan senang hati membayar layanan Anda dengan salah satu tongkat terbaik saya.',
        'sungguh kejutan menyenangkan bertemu orang baik di tempat seperti ini! Aku datang untuk mencari bahan langka - _debu mayat_. Bahan itu bisa dikumpulkan dari sisa-sisa kerangka, dan di dungeon jumlahnya banyak. Sebagai pengguna sihir, aku cukup mampu membela diri dari monster di sini, tapi aku cepat sekali tersesat, memalukan memang. Mungkin kamu bisa membantuku? Dengan senang hati akan kubayar jasamu dengan salah satu tongkat terbaikku.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Wandmaker.dust2': {
    from: ['remixed', 'WandMaker_Dust2'],
    edits: [
      [
        'Apakah Anda beruntung dengan debu mayat, %s ? Tumpukan tulang adalah tempat yang paling jelas untuk dilihat.',
        'Sudah dapat _debu mayat_, {hero}? Tumpukan tulang adalah tempat paling jelas untuk mencarinya.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Wandmaker.fish1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        'kejutan yang menyenangkan bertemu orang yang baik di tempat seperti itu! Saya datang ke sini untuk bahan langka - _Benih Rotberry_. Menjadi pengguna sihir, aku cukup bisa membela diri melawan monster lokal, tapi aku tersesat dalam waktu singkat, itu sangat memalukan. Mungkin Anda bisa membantu saya? Saya akan dengan senang hati membayar layanan Anda dengan salah satu tongkat terbaik saya.',
        'sungguh kejutan menyenangkan bertemu orang baik di tempat seperti ini! Aku datang untuk mencari bahan langka: _ikan hantu_. Kamu bisa menangkapnya dengan tangan kosong, tapi ikan itu sangat sulit terlihat di dalam air. Sebagai pengguna sihir, aku cukup mampu membela diri dari monster di sini, tapi aku cepat sekali tersesat, memalukan memang. Mungkin kamu bisa membantuku? Dengan senang hati akan kubayar jasamu dengan salah satu tongkat terbaikku.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
