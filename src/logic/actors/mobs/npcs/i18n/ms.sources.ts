// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Bee.name': {
    from: ['remixed', 'Bee_Name'],
    edits: [['lebah', 'lebah emas']],
    reason: '对照英文订正并统一术语',
  },
  'Bee.desc': { own: '自译，未经母语者审校' },
  'Blacksmith.name': ['remixed', 'Blacksmith_Name'],
  'Blacksmith.gold1': ['remixed', 'Blacksmith_Gold1'],
  'Blacksmith.blood1': ['remixed', 'Blacksmith_Blood1'],
  'Blacksmith.noPickaxe': {
    from: ['remixed', 'Blacksmith_Txt2'],
    edits: [['Apa?', 'Kamu main-mainkan aku ke?']],
    reason: '对照英文订正并统一术语',
  },
  'Blacksmith.gold2': ['remixed', 'Blacksmith_Txt3'],
  'Blacksmith.blood2': {
    from: ['remixed', 'Blacksmith_Txt4'],
    edits: [
      [
        'nak darah kelawar ada dekat beliung ini. Chop chop!',
        'kata aku nak darah kelawar pada beliung itu. Cepat!',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Blacksmith.completed': ['remixed', 'Blacksmith_Completed'],
  'Blacksmith.getLost': {
    from: ['remixed', 'Blacksmith_GetLost'],
    edits: [['Saya', 'Aku']],
    reason: '对照英文订正并统一术语',
  },
  'Blacksmith.looksBetter': { own: '自译，未经母语者审校' },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [
      ['berbeza, bukan dua item yang serupa!', 'yang berbeza, bukan item yang sama dua kali!'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Blacksmith.sameType': {
    from: ['remixed', 'Blacksmith_Verify2'],
    edits: [['bagi', 'daripada']],
    reason: '对照英文订正并统一术语',
  },
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [
      ['benda tu dulu, pergi kenal pasti dahulu.', 'apa yang aku kerjakan, kenal pasti dulu!'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Blacksmith.cursed': { own: '自译，未经母语者审校' },
  'Blacksmith.junk': {
    from: ['remixed', 'Blacksmith_Verify5'],
    edits: [['Ia adalah sampah, kualitinya', 'Ini barang buruk, mutunya']],
    reason: '对照英文订正并统一术语',
  },
  'Blacksmith.cannotReforge': {
    from: ['remixed', 'Blacksmith_Verify6'],
    edits: [['Saya tidak', 'Aku tak']],
    reason: '对照英文订正并统一术语',
  },
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      [
        'rupa seperti troll biasa: dia tinggi dan kurus, kulitnya menyerupai warna dan tekstur batu. Tukang besi troll sedang menggodek-godek alat-alat kecil kelihatan tidak seimbang.',
        'nampak seperti troll biasa: tinggi dan kurus, dengan kulit yang warna dan teksturnya menyerupai batu. Dia sedang membelek-belek alatan yang terlalu kecil untuknya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ghost.name': {
    from: ['remixed', 'Ghost_Name'],
    edits: [['sedu', 'sedih']],
    reason: '对照英文订正并统一术语',
  },
  'Ghost.defenseVerb': { own: '自译，未经母语者审校' },
  'Ghost.desc': ['remixed', 'Ghost_Desc'],
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        'Hai pengembara.... Dulu saya pun seperti awak - kuat dan yakin... Kini saya telah mati... Malangnya saya tidak boleh tinggalkan tempat ini... Sehinggalah saya dapat kembali _mawar kering_... Ia sangat penting buat saya... Ada beberapa ekor raksaksa mencurinya dari jasad saya...',
        'Helo pengembara... Dulu aku seperti kamu - kuat dan yakin... Dan sekarang aku sudah mati... Tetapi aku tidak boleh meninggalkan tempat ini... Tidak selagi aku belum mendapat _mawar kering_ aku... Ia sangat penting bagiku... Ada raksasa yang mencurinya dari jasadku...',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ghost.rose2': {
    from: ['remixed', 'Ghost_Rose2'],
    edits: [
      [
        'Tolong... Bantulah saya... Cari bunga mawar...',
        'Tolonglah... Bantu aku... _Cari mawar itu_...',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [
      [
        'Semestinya! Inilah dia yang dicari-cari! Tolonglah berikan kepada saya! Awak boleh ambil salah satu item ini, mungkin ianya berguna dalam pengembaraan anda...',
        'Ya! Ya!!! Inilah dia! Tolong berikannya kepadaku! Dan kamu boleh ambil salah satu item ini, mungkin ia berguna dalam pengembaraan kamu...',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [
      [
        'Hai pengembara.... Dulu saya pun seperti awak - kuat dan yakin... Kini saya telah mati... Malangnya saya tidak boleh tinggalkan tempat ini... Sehinggalah saya dapat membalas dendam... Bunuh _tikus kohong_, yang telah membunuh saya...',
        'Helo pengembara... Dulu aku seperti kamu - kuat dan yakin... Dan sekarang aku sudah mati... Tetapi aku tidak boleh meninggalkan tempat ini... Tidak selagi aku belum membalas dendam... Bunuhlah _tikus kohong_ yang telah meragut nyawaku...',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ghost.rat2': {
    from: ['remixed', 'Ghost_Rat2'],
    edits: [
      [
        'Tolong... Bantulah saya... Bunuh mahkluk terkutuk itu...',
        'Tolonglah... Bantu aku... _Bunuh makhluk terkutuk itu_...',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'Bagus! makhluk hodoh itu telah dibunuh dan saya akhirnya mendapat ketenangan... Ambillah salah satu item ini, mungkin ianya berguna dalam pengembaraan anda...',
        'Ya! Makhluk hodoh itu sudah dibunuh dan akhirnya aku boleh berehat dengan tenang... Ambillah salah satu item ini, mungkin ia berguna dalam pengembaraan kamu...',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ghost.curse1': { own: '自译，未经母语者审校' },
  'Ghost.curse2': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'Bagus! makhluk hodoh itu telah dibunuh dan saya akhirnya mendapat ketenangan... Ambillah salah satu item ini, mungkin ianya berguna dalam pengembaraan anda...',
        'Terima kasih, {hero}! Sumpahan itu sudah terlerai dan akhirnya aku boleh berehat dengan tenang... Ambillah salah satu item ini, mungkin ia berguna dalam pengembaraan kamu...',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': { own: '自译，未经母语者审校' },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': {
    from: ['remixed', 'WndSadGhost_Armor'],
    edits: [['Perisai', 'Zirah']],
    reason: '对照英文订正并统一术语',
  },
  'Ghost.farewell': ['remixed', 'WndSadGhost_Farewell'],
  'Imp.name': {
    from: ['remixed', 'Imp_Name'],
    edits: [['momok', 'imp']],
    reason: '对照英文订正并统一术语',
  },
  'Imp.defenseVerb': { own: '自译，未经母语者审校' },
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [
      [
        'Momok merupakan setan peringkat rendah. Mereka terkenal dengan kelemahan dari segi kekuatan atau bakat sihir. Sebaliknya mereka bijak dan suka bersosial, ramai momok suka bersama-sama dengan makhluk bukan-setan.',
        'Imp ialah setan peringkat rendah. Ia tidak menonjol dari segi kekuatan mahupun bakat sihir, tetapi ia agak bijak dan suka bergaul. Ramai imp lebih suka hidup dalam kalangan yang bukan setan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Imp.golems1': {
    from: ['remixed', 'Imp_Golems1'],
    edits: [
      [
        'Ohh rupanya si pengembara? Saya suka pengembara! Mereka boleh dipercayai jika mahu sesuatu dibunuh. Betul tak? Tetapi mestilah dengan ganjaran ;) dalam situasi saya, _golem_ yang perlu dimusnahkan. Awak tau tak, saya mahu buka perniagaan di sini, tetapi golem bodoh tu mengganggu perniagaan saya! Susah dan beroperasi dengan mahkluk batu yang berkeliaran, mengacau! Oleh itu, tolong musnahkannya... kira-kira _6 ekor golem_ dan ganjarannya selepas itu.',
        'Awak pengembara? Saya suka pengembara! Kalau ada yang perlu dibunuh, mereka selalu boleh diharap. Betul tak? Dengan ganjaran, tentulah ;) Dalam kes saya, _golem_ yang perlu dibunuh. Begini, saya nak buka perniagaan kecil di sini, tetapi golem bodoh itu merosakkan perniagaan! Susah betul nak berunding dengan ketulan granit yang merayau, celaka! Jadi tolong bunuh... katakanlah _6 ekor_, dan ganjarannya milik awak.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Imp.monks1': {
    from: ['remixed', 'Imp_Monks1'],
    edits: [
      [
        'Ohh rupanya si pengembara? Saya suka pengembara! Mereka boleh dipercayai jika mahu sesuatu dibunuh. Betul tak? Tetapi mestilah dengan ganjaran ;) dalam situasi saya, _sami_ yang perlu dibunuh. Awak tau tak, saya mahu buka perniagaan di sini, tetapi sami gila tak beli apa-apa malahan mengganggu pelanggan saya! Oleh itu, tolong bunuh sama tu... kira-kira _8 orang kesemuanya_ dan ganjarannya selepas itu.',
        'Awak pengembara? Saya suka pengembara! Kalau ada yang perlu dibunuh, mereka selalu boleh diharap. Betul tak? Dengan ganjaran, tentulah ;) Dalam kes saya, _sami_ yang perlu dibunuh. Begini, saya nak buka perniagaan kecil di sini, tetapi orang gila ini tidak membeli apa-apa pun dan akan menakutkan pelanggan lain. Jadi tolong bunuh... katakanlah _8 orang_, dan ganjarannya milik awak.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Imp.golems2': {
    from: ['remixed', 'Imp_Golems2'],
    edits: [['dengan pemburuan golem tu?', 'pemburuan golem awak?']],
    reason: '对照英文订正并统一术语',
  },
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [
      [
        'anda lebih kuat ;) Jangan lupa kutip token sami',
        'awak lebih hebat ;) Jangan lupa kutip token sami-sami',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Imp.cya': ['remixed', 'Imp_Cya'],
  'Imp.hey': ['remixed', 'Imp_Hey'],
  'Imp.message': {
    from: ['remixed', 'WndImp_Message'],
    edits: [
      [
        'Terbaik! Awaklah adiwira saya! Berkenaan ganjaran awak. saya tidak membawa wang buat masa ini, tetapi saya boleh tawarkan yang lebih baik. Ini ialah cincin pusaka keluarga saya: datuk saya mencabutnya dari jari pahlawan yang telah lama',
        'Oh ya! Awaklah adiwira saya! Tentang ganjaran awak, saya tidak membawa wang tunai sekarang, tetapi saya ada sesuatu yang lebih baik. Ini cincin pusaka keluarga saya: datuk saya mengambilnya dari jari seorang paladin yang sudah',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Imp.reward': ['remixed', 'WndImp_Reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': {
    from: ['remixed', 'ImpShopkeeper_Name'],
    edits: [['momok', 'imp']],
    reason: '对照英文订正并统一术语',
  },
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [
      [
        'Momok merupakan setan peringkat rendah. Mereka terkenal dengan kelemahan dari segi kekuatan atau bakat sihir. Sebaliknya mereka bijak dan suka bersosial, ramai momok suka bersama-sama dan berurusniaga dengan makhluk bukan-setan.',
        'Imp ialah setan peringkat rendah. Ia tidak menonjol dari segi kekuatan mahupun bakat sihir. Tetapi ia agak bijak dan suka bergaul, dan ramai imp lebih suka hidup dan berniaga dalam kalangan yang bukan setan.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'MirrorImage.name': { own: '自译，未经母语者审校' },
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [
      [
        'Beruang ilusi ini hampir menyerupai anda, tetapi lebih pucat dan sedikit bergetar.',
        'Ilusi ini sangat mirip dengan anda, tetapi lebih pucat dan sedikit terketar-ketar.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'RatKing.name': ['remixed', 'RatKing_Name'],
  'RatKing.notSleeping': {
    from: ['remixed', 'RatKing_Info1'],
    edits: [['Saya tidak tidur!', 'Aku tak tidur pun!']],
    reason: '对照英文订正并统一术语',
  },
  'RatKing.nonsense': { own: '自译，未经母语者审校' },
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [
      [
        'Raja tikus ini lebih besar dari tikus marsupial biasa dan ia memakai mahkota kecil di atas',
        'Tikus ini lebih besar sedikit daripada tikus marsupial biasa dan memakai mahkota kecil di',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Shopkeeper.name': ['remixed', 'Shopkeeper_Name'],
  'Shopkeeper.desc': {
    from: ['remixed', 'Shopkeeper_Desc'],
    edits: [
      [
        'lebih sesuai berniaga di kawasan perniagaan di bandar besar berbanding kurungan bawah tanah ini. Hmm patutlah harga yang ditawarkan memang....',
        'nampaknya lebih sesuai berada di kawasan perniagaan sebuah bandar besar daripada di kurungan bawah tanah. Harga barangnya menjelaskan mengapa dia lebih suka berniaga di sini.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wandmaker.name': ['remixed', 'WandMaker_Name'],
  'Wandmaker.defenseVerb': { own: '自译，未经母语者审校' },
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [
      [
        'Sibudiman tua tetapi nampak sihat ini kelihatan keliru. Dia dilindungi dengan pengadang ajaib.',
        'Lelaki tua yang masih sihat ini kelihatan agak keliru. Dia dilindungi oleh perisai sihir.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wandmaker.message': {
    from: ['remixed', 'WndWandmaker_Message'],
    edits: [
      [
        'Hmm, baiklah awak berjaya! Saya harap ianya tidak menyusahkan anda. Sebagaimana yang telah dijanjikan, awak boleh pilih salah satu tongkat sakti terbaik saya.',
        'Oh, nampaknya awak berjaya! Saya harap ia tidak terlalu menyusahkan awak. Seperti yang dijanjikan, awak boleh pilih salah satu tongkat sakti saya yang bermutu tinggi.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': {
    from: ['remixed', 'WndWandmaker_Battle'],
    edits: [['tempur', 'bukan tempur']],
    reason: '对照英文订正并统一术语',
  },
  'Wandmaker.farewell': {
    from: ['remixed', 'WndWandmaker_Farawell'],
    edits: [
      ['anda mencapai kejayaan dalam pencarian anda, %s!', 'berjaya dalam pencarian awak, {hero}!'],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        'Fuh lega, masih ada orang yang baik hati di tempat seperti ini! saya kemari untuk mencari bahan yang jarang ditemui - iaitu _benih Rotberi_. Sebagai seorang pengguna kuasa sihir, saya dapat mempertahankan diri saya dengan serangan raksaksa tempatan ini, tetapi saya tak tahu masa yang berlalu, memalukan. Oleh itu awak boleh tolong saya tak? saya bayar bantuan',
        'Oh, sungguh menggembirakan dapat berjumpa orang yang baik di tempat seperti ini! Saya datang ke sini untuk mencari bahan yang jarang ditemui - _benih Rotberi_. Sebagai pengguna sihir, saya cukup mampu mempertahankan diri daripada raksasa di sini, tetapi saya cepat benar sesat, memalukan sungguh. Mungkin awak boleh tolong saya? Saya dengan senang hati akan membayar khidmat',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wandmaker.berry2': {
    from: ['remixed', 'WandMaker_Berry2'],
    edits: [
      [
        'Bernasib baik jumpa benih Rotberi, %s? Belum jumpa lagi? Jangan risau, saya pun tidak terburu-buru.',
        'Sudah jumpa _benih Rotberi_, {hero}? Belum? Jangan risau, saya tidak tergesa-gesa.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        'Fuh lega, masih ada orang yang baik hati di tempat seperti ini! saya kemari untuk mencari bahan yang jarang ditemui - iaitu _debu mayat_. Ia boleh diperoleh dari saki-baki rangka dan ada banyak bertaburan di dalam kurungan bawah tanah. Sebagai seorang pengguna kuasa sihir, saya dapat mempertahankan diri saya dengan serangan raksaksa tempatan ini, tetapi saya tak tahu masa yang berlalu, memalukan. Oleh itu awak boleh tolong saya tak? saya bayar bantuan',
        'Oh, sungguh menggembirakan dapat berjumpa orang yang baik di tempat seperti ini! Saya datang ke sini untuk mencari bahan yang jarang ditemui - _debu mayat_. Ia boleh dikutip daripada saki-baki rangka, dan banyak terdapat di kurungan bawah tanah ini. Sebagai pengguna sihir, saya cukup mampu mempertahankan diri daripada raksasa di sini, tetapi saya cepat benar sesat, memalukan sungguh. Mungkin awak boleh tolong saya? Saya dengan senang hati akan membayar khidmat',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wandmaker.dust2': {
    from: ['remixed', 'WandMaker_Dust2'],
    edits: [
      [
        'Bernasib baik jumpa debu mayat, %s? Longgokan tulang merupakan tempat terbaik',
        'Sudah jumpa _debu mayat_, {hero}? Longgokan tulang ialah tempat paling jelas untuk',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wandmaker.fish1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        'Fuh lega, masih ada orang yang baik hati di tempat seperti ini! saya kemari untuk mencari bahan yang jarang ditemui - iaitu _benih Rotberi_. Sebagai seorang pengguna kuasa sihir, saya dapat mempertahankan diri saya dengan serangan raksaksa tempatan ini, tetapi saya tak tahu masa yang berlalu, memalukan. Oleh itu awak boleh tolong saya tak? saya bayar bantuan',
        'Oh, sungguh menggembirakan dapat berjumpa orang yang baik di tempat seperti ini! Saya datang ke sini untuk mencari bahan yang jarang ditemui: _ikan hantu_. Awak boleh menangkapnya dengan tangan kosong, tetapi ia sangat sukar dilihat di dalam air. Sebagai pengguna sihir, saya cukup mampu mempertahankan diri daripada raksasa di sini, tetapi saya cepat benar sesat, memalukan sungguh. Mungkin awak boleh tolong saya? Saya dengan senang hati akan membayar khidmat',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
