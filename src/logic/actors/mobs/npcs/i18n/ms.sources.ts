// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Bee.name': {
    from: ['remixed', 'Bee_Name'],
    edits: [['lebah', 'lebah emas']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Bee.desc': { own: '自译，未经母语者审校' },
  'Blacksmith.name': ['remixed', 'Blacksmith_Name'],
  'Blacksmith.gold1': ['remixed', 'Blacksmith_Gold1'],
  'Blacksmith.blood1': ['remixed', 'Blacksmith_Blood1'],
  'Blacksmith.noPickaxe': {
    from: ['remixed', 'Blacksmith_Txt2'],
    edits: [['Apa?', 'Kau main-mainkan aku ke?']],
    reason: '来源漏了“你在耍我吗”；铁匠统一用 kau',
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
    reason: '来源漏了“我说过了”，镐在主角手里',
  },
  'Blacksmith.completed': ['remixed', 'Blacksmith_Completed'],
  'Blacksmith.getLost': {
    from: ['remixed', 'Blacksmith_GetLost'],
    edits: [['Saya', 'Aku']],
    reason: '铁匠对话统一用 aku、kau',
  },
  'Blacksmith.looksBetter': {
    from: ['remixed', 'Blacksmith_LooksBetter'],
    edits: [['%s anda', '{item} kau']],
    reason: '铁匠统一用 kau',
  },
  'Blacksmith.differentItems': {
    from: ['remixed', 'Blacksmith_Verify1'],
    edits: [
      ['berbeza, bukan dua item yang serupa!', 'yang berbeza, bukan item yang sama dua kali!'],
    ],
    reason: '来源说“两个相似的物品”，和下一句要求同类矛盾',
  },
  'Blacksmith.sameType': {
    from: ['remixed', 'Blacksmith_Verify2'],
    edits: [['bagi', 'daripada']],
    reason: 'jenis 前应用 daripada',
  },
  'Blacksmith.identify': {
    from: ['remixed', 'Blacksmith_Verify3'],
    edits: [
      ['benda tu dulu, pergi kenal pasti dahulu.', 'apa yang aku kerjakan, kenal pasti dulu!'],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Blacksmith.cursed': {
    from: ['remixed', 'Blacksmith_Verify4'],
    edits: [['Saya tidak dapat mengendalikan item', 'Aku tak buat kerja pada item yang']],
    reason: '铁匠对话统一用 aku、kau',
  },
  'Blacksmith.junk': {
    from: ['remixed', 'Blacksmith_Verify5'],
    edits: [['Ia adalah sampah, kualitinya', 'Ini barang buruk, mutunya']],
    reason: '和铁匠口语一致，sampah 改为说品质差',
  },
  'Blacksmith.cannotReforge': {
    from: ['remixed', 'Blacksmith_Verify6'],
    edits: [['Saya tidak', 'Aku tak']],
    reason: '铁匠对话统一用 aku、kau',
  },
  'Blacksmith.desc': {
    from: ['remixed', 'Blacksmith_Desc'],
    edits: [
      [
        'rupa seperti troll biasa: dia tinggi dan kurus, kulitnya menyerupai warna dan tekstur batu. Tukang besi troll sedang menggodek-godek alat-alat kecil kelihatan tidak seimbang.',
        'nampak seperti troll biasa: tinggi dan kurus, dengan kulit yang warna dan teksturnya menyerupai batu. Dia sedang membelek-belek alatan yang terlalu kecil untuknya.',
      ],
    ],
    reason: 'menggodek 不通，漏了“工具对他太小”',
  },
  'Ghost.name': {
    from: ['remixed', 'Ghost_Name'],
    edits: [['sedu', 'sedih']],
    reason: 'sedu 是抽泣，不是难过',
  },
  'Ghost.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['dielak', 'mengelak']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Ghost.desc': ['remixed', 'Ghost_Desc'],
  'Ghost.rose1': {
    from: ['remixed', 'Ghost_Rose1'],
    edits: [
      [
        'Hai pengembara.... Dulu saya pun seperti awak - kuat dan yakin... Kini saya telah mati... Malangnya saya tidak boleh tinggalkan tempat ini... Sehinggalah saya dapat kembali _mawar kering_... Ia sangat penting buat saya... Ada beberapa ekor raksaksa mencurinya dari jasad saya...',
        'Helo pengembara... Dulu aku seperti kamu - kuat dan yakin... Dan sekarang aku sudah mati... Tetapi aku tidak boleh meninggalkan tempat ini... Tidak selagi aku belum mendapat _mawar kering_ aku... Ia sangat penting bagiku... Ada raksasa yang mencurinya dari jasadku...',
      ],
    ],
    reason: 'raksasa 拼成了 raksaksa',
  },
  'Ghost.rose2': {
    from: ['remixed', 'Ghost_Rose2'],
    edits: [
      [
        'Tolong... Bantulah saya... Cari bunga mawar...',
        'Tolonglah... Bantu aku... _Cari mawar itu_...',
      ],
    ],
    reason: '幽灵对话统一用 aku、kamu，并订正 mahkluk 等错字',
  },
  'Ghost.rose3': {
    from: ['remixed', 'WndSadGhost_Rose'],
    edits: [
      [
        'Semestinya! Inilah dia yang dicari-cari! Tolonglah berikan kepada saya! Awak boleh ambil salah satu item ini, mungkin ianya berguna dalam pengembaraan anda...',
        'Ya! Ya!!! Inilah dia! Tolong berikannya kepadaku! Dan kamu boleh ambil salah satu item ini, mungkin ia berguna dalam pengembaraan kamu...',
      ],
    ],
    reason: '幽灵对话统一用 aku、kamu，并订正 mahkluk 等错字',
  },
  'Ghost.rat1': {
    from: ['remixed', 'Ghost_Rat1'],
    edits: [
      [
        'Hai pengembara.... Dulu saya pun seperti awak - kuat dan yakin... Kini saya telah mati... Malangnya saya tidak boleh tinggalkan tempat ini... Sehinggalah saya dapat membalas dendam... Bunuh _tikus kohong_, yang telah membunuh saya...',
        'Helo pengembara... Dulu aku seperti kamu - kuat dan yakin... Dan sekarang aku sudah mati... Tetapi aku tidak boleh meninggalkan tempat ini... Tidak selagi aku belum membalas dendam... Bunuhlah _tikus kohong_ yang telah meragut nyawaku...',
      ],
    ],
    reason: '幽灵对话统一用 aku、kamu，并订正 mahkluk 等错字',
  },
  'Ghost.rat2': {
    from: ['remixed', 'Ghost_Rat2'],
    edits: [
      [
        'Tolong... Bantulah saya... Bunuh mahkluk terkutuk itu...',
        'Tolonglah... Bantu aku... _Bunuh makhluk terkutuk itu_...',
      ],
    ],
    reason: '幽灵对话统一用 aku、kamu，并订正 mahkluk 等错字',
  },
  'Ghost.rat3': {
    from: ['remixed', 'WndSadGhost_Rat'],
    edits: [
      [
        'Bagus! makhluk hodoh itu telah dibunuh dan saya akhirnya mendapat ketenangan... Ambillah salah satu item ini, mungkin ianya berguna dalam pengembaraan anda...',
        'Ya! Makhluk hodoh itu sudah dibunuh dan akhirnya aku boleh berehat dengan tenang... Ambillah salah satu item ini, mungkin ia berguna dalam pengembaraan kamu...',
      ],
    ],
    reason: '幽灵对话统一用 aku、kamu，并订正 mahkluk 等错字',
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
    reason: '幽灵对话统一用 aku、kamu，并订正 mahkluk 等错字',
  },
  'Ghost.yes': { own: '自译，未经母语者审校' },
  'Ghost.no': { own: '自译，未经母语者审校' },
  'Ghost.weapon': ['remixed', 'WndSadGhost_Wepon'],
  'Ghost.armor': {
    from: ['remixed', 'WndSadGhost_Armor'],
    edits: [['Perisai', 'Zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'Ghost.farewell': ['remixed', 'WndSadGhost_Farewell'],
  'Imp.name': ['remixed', 'ImpShopkeeper_Name'],
  'Imp.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['dielak', 'mengelak']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Imp.desc': {
    from: ['remixed', 'Imp_Desc'],
    edits: [
      [
        'merupakan setan peringkat rendah. Mereka terkenal dengan kelemahan dari segi kekuatan atau bakat sihir. Sebaliknya mereka bijak dan suka bersosial, ramai momok suka bersama-sama dengan makhluk bukan-setan.',
        'ialah setan peringkat rendah. Ia tidak menonjol dari segi kekuatan mahupun bakat sihir, tetapi ia agak bijak dan suka bergaul. Ramai momok lebih suka hidup dalam kalangan yang bukan setan.',
      ],
    ],
    reason: '来源句子连成一团，漏了“住在非恶魔中间”',
  },
  'Imp.golems1': {
    from: ['remixed', 'Imp_Golems1'],
    edits: [
      [
        'Ohh rupanya si pengembara? Saya suka pengembara! Mereka boleh dipercayai jika mahu sesuatu dibunuh. Betul tak? Tetapi mestilah dengan ganjaran ;) dalam situasi saya, _golem_ yang perlu dimusnahkan. Awak tau tak, saya mahu buka perniagaan di sini, tetapi golem bodoh tu mengganggu perniagaan saya! Susah dan beroperasi dengan mahkluk batu yang berkeliaran, mengacau! Oleh itu, tolong musnahkannya... kira-kira _6 ekor golem_ dan ganjarannya selepas itu.',
        'Awak pengembara? Saya suka pengembara! Kalau ada yang perlu dibunuh, mereka selalu boleh diharap. Betul tak? Dengan ganjaran, tentulah ;) Dalam kes saya, _golem_ yang perlu dibunuh. Begini, saya nak buka perniagaan kecil di sini, tetapi golem bodoh itu merosakkan perniagaan! Susah betul nak berunding dengan ketulan granit yang merayau, celaka! Jadi tolong bunuh... katakanlah _6 ekor_, dan ganjarannya milik awak.',
      ],
    ],
    reason: '来源的 beroperasi dengan mahkluk batu 错（应是谈判），mahkluk 拼错',
  },
  'Imp.monks1': {
    from: ['remixed', 'Imp_Monks1'],
    edits: [
      [
        'Ohh rupanya si pengembara? Saya suka pengembara! Mereka boleh dipercayai jika mahu sesuatu dibunuh. Betul tak? Tetapi mestilah dengan ganjaran ;) dalam situasi saya, _sami_ yang perlu dibunuh. Awak tau tak, saya mahu buka perniagaan di sini, tetapi sami gila tak beli apa-apa malahan mengganggu pelanggan saya! Oleh itu, tolong bunuh sama tu... kira-kira _8 orang kesemuanya_ dan ganjarannya selepas itu.',
        'Awak pengembara? Saya suka pengembara! Kalau ada yang perlu dibunuh, mereka selalu boleh diharap. Betul tak? Dengan ganjaran, tentulah ;) Dalam kes saya, _sami_ yang perlu dibunuh. Begini, saya nak buka perniagaan kecil di sini, tetapi orang gila ini tidak membeli apa-apa pun dan akan menakutkan pelanggan lain. Jadi tolong bunuh... katakanlah _8 orang_, dan ganjarannya milik awak.',
      ],
    ],
    reason: '来源的 sama 拼错且句子不通',
  },
  'Imp.golems2': ['remixed', 'Imp_Golems2'],
  'Imp.monks2': {
    from: ['remixed', 'Imp_Monks2'],
    edits: [
      [
        'anda lebih kuat ;) Jangan lupa kutip token sami',
        'awak lebih hebat ;) Jangan lupa kutip token sami-sami',
      ],
    ],
    reason: '同一段里 awak 和 anda 混用',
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
    reason: '来源把圣武士说成战士，标点错误',
  },
  'Imp.reward': ['remixed', 'WndImp_Reward'],
  'ImpShopkeeper.greetings': ['remixed', 'ImpShopkeeper_Greetings'],
  'ImpShopkeeper.name': ['remixed', 'ImpShopkeeper_Name'],
  'ImpShopkeeper.desc': {
    from: ['remixed', 'ImpShopkeeper_Desc'],
    edits: [
      [
        'merupakan setan peringkat rendah. Mereka terkenal dengan kelemahan dari segi kekuatan atau bakat sihir. Sebaliknya mereka bijak dan suka bersosial, ramai momok suka bersama-sama dan berurusniaga dengan makhluk bukan-setan.',
        'ialah setan peringkat rendah. Ia tidak menonjol dari segi kekuatan mahupun bakat sihir. Tetapi ia agak bijak dan suka bergaul, dan ramai momok lebih suka hidup dan berniaga dalam kalangan yang bukan setan.',
      ],
    ],
    reason: '来源句子连成一团，漏了“住在非恶魔中间”',
  },
  'MirrorImage.name': ['remixed', 'MirrorImage_Name'],
  'MirrorImage.desc': {
    from: ['remixed', 'MirrorImage_Desc'],
    edits: [
      [
        'Beruang ilusi ini hampir menyerupai anda, tetapi lebih pucat dan sedikit bergetar.',
        'Ilusi ini sangat mirip dengan anda, tetapi lebih pucat dan sedikit terketar-ketar.',
      ],
    ],
    reason: 'bears a resemblance 的 bears 被译成熊',
  },
  'RatKing.name': ['remixed', 'RatKing_Name'],
  'RatKing.notSleeping': ['remixed', 'RatKing_Info1'],
  'RatKing.nonsense': {
    from: ['remixed', 'RatKing_Info2'],
    edits: [
      [
        'Apakah ini? Saya tidak mahu terlibat dengan perkara pelik ini. Kerajaan saya tidak boleh hidup tanpa saya!',
        'Ada apa? Saya tiada masa untuk karut-marut ini. Kerajaan saya takkan memerintah dirinya sendiri!',
      ],
    ],
    reason: '来源漏了“没空理会”，后半句走样',
  },
  'RatKing.desc': {
    from: ['remixed', 'RatKing_Desc'],
    edits: [
      [
        'Raja tikus ini lebih besar dari tikus marsupial biasa dan ia memakai mahkota kecil di atas',
        'Tikus ini lebih besar sedikit daripada tikus marsupial biasa dan memakai mahkota kecil di',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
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
    reason: '来源末尾是译者自己加的感叹',
  },
  'Wandmaker.name': ['remixed', 'WandMaker_Name'],
  'Wandmaker.defenseVerb': {
    from: ['remixed', 'WandMaker_Defense'],
    edits: [['diserap', 'menyerap']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Wandmaker.desc': {
    from: ['remixed', 'WandMaker_Desc'],
    edits: [
      [
        'Sibudiman tua tetapi nampak sihat ini kelihatan keliru. Dia dilindungi dengan pengadang ajaib.',
        'Lelaki tua yang masih sihat ini kelihatan agak keliru. Dia dilindungi oleh perisai sihir.',
      ],
    ],
    reason: 'Sibudiman、pengadang 不通',
  },
  'Wandmaker.message': {
    from: ['remixed', 'WndWandmaker_Message'],
    edits: [
      [
        'Hmm, baiklah awak berjaya! Saya harap ianya tidak menyusahkan anda. Sebagaimana yang telah dijanjikan, awak boleh pilih salah satu tongkat sakti terbaik saya.',
        'Oh, nampaknya awak berjaya! Saya harap ia tidak terlalu menyusahkan awak. Seperti yang dijanjikan, awak boleh pilih salah satu tongkat sakti saya yang bermutu tinggi.',
      ],
    ],
    reason: '同一段里 awak 和 anda 混用',
  },
  'Wandmaker.battle': ['remixed', 'WndWandmaker_Battle'],
  'Wandmaker.nonBattle': {
    from: ['remixed', 'WndWandmaker_Battle'],
    edits: [['tempur', 'bukan tempur']],
    reason: 'non-combat 漏了“非”',
  },
  'Wandmaker.farewell': {
    from: ['remixed', 'WndWandmaker_Farawell'],
    edits: [
      ['anda mencapai kejayaan dalam pencarian anda, %s!', 'berjaya dalam pencarian awak, {hero}!'],
    ],
    reason: '同一段里 awak 和 anda 混用',
  },
  'Wandmaker.berry1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        'Fuh lega, masih ada orang yang baik hati di tempat seperti ini! saya kemari untuk mencari bahan yang jarang ditemui - iaitu _benih Rotberi_. Sebagai seorang pengguna kuasa sihir, saya dapat mempertahankan diri saya dengan serangan raksaksa tempatan ini, tetapi saya tak tahu masa yang berlalu, memalukan. Oleh itu awak boleh tolong saya tak? saya bayar bantuan',
        'Oh, sungguh menggembirakan dapat berjumpa orang yang baik di tempat seperti ini! Saya datang ke sini untuk mencari bahan yang jarang ditemui - _benih Rotberi_. Sebagai pengguna sihir, saya cukup mampu mempertahankan diri daripada raksasa di sini, tetapi saya cepat benar sesat, memalukan sungguh. Mungkin awak boleh tolong saya? Saya dengan senang hati akan membayar khidmat',
      ],
    ],
    reason: 'raksasa 拼成了 raksaksa',
  },
  'Wandmaker.berry2': {
    from: ['remixed', 'WandMaker_Berry2'],
    edits: [
      [
        'Bernasib baik jumpa benih Rotberi, %s? Belum jumpa lagi? Jangan risau, saya pun tidak terburu-buru.',
        'Sudah jumpa _benih Rotberi_, {hero}? Belum? Jangan risau, saya tidak tergesa-gesa.',
      ],
    ],
    reason: 'Bernasib baik 是“运气好”，英文是问“找到了吗”',
  },
  'Wandmaker.dust1': {
    from: ['remixed', 'WandMaker_Dust1'],
    edits: [
      [
        'Fuh lega, masih ada orang yang baik hati di tempat seperti ini! saya kemari untuk mencari bahan yang jarang ditemui - iaitu _debu mayat_. Ia boleh diperoleh dari saki-baki rangka dan ada banyak bertaburan di dalam kurungan bawah tanah. Sebagai seorang pengguna kuasa sihir, saya dapat mempertahankan diri saya dengan serangan raksaksa tempatan ini, tetapi saya tak tahu masa yang berlalu, memalukan. Oleh itu awak boleh tolong saya tak? saya bayar bantuan',
        'Oh, sungguh menggembirakan dapat berjumpa orang yang baik di tempat seperti ini! Saya datang ke sini untuk mencari bahan yang jarang ditemui - _debu mayat_. Ia boleh dikutip daripada tulang manusia, dan banyak terdapat di kurungan bawah tanah ini. Sebagai pengguna sihir, saya cukup mampu mempertahankan diri daripada raksasa di sini, tetapi saya cepat benar sesat, memalukan sungguh. Mungkin awak boleh tolong saya? Saya dengan senang hati akan membayar khidmat',
      ],
    ],
    reason: '来源不通顺并拼错 raksaksa；道具名按现成叫法 tulang manusia',
  },
  'Wandmaker.dust2': {
    from: ['remixed', 'WandMaker_Dust2'],
    edits: [
      [
        'Bernasib baik jumpa debu mayat, %s? Longgokan tulang merupakan tempat terbaik',
        'Sudah jumpa _debu mayat_, {hero}? Longgokan tulang ialah tempat paling jelas untuk',
      ],
    ],
    reason: 'Bernasib baik 是“运气好”，英文是问“找到了吗”',
  },
  'Wandmaker.fish1': {
    from: ['remixed', 'WandMaker_Berry1'],
    edits: [
      [
        'Fuh lega, masih ada orang yang baik hati di tempat seperti ini! saya kemari untuk mencari bahan yang jarang ditemui - iaitu _benih Rotberi_. Sebagai seorang pengguna kuasa sihir, saya dapat mempertahankan diri saya dengan serangan raksaksa tempatan ini, tetapi saya tak tahu masa yang berlalu, memalukan. Oleh itu awak boleh tolong saya tak? saya bayar bantuan',
        'Oh, sungguh menggembirakan dapat berjumpa orang yang baik di tempat seperti ini! Saya datang ke sini untuk mencari bahan yang jarang ditemui: _ikan hantu_. Awak boleh menangkapnya dengan tangan kosong, tetapi ia sangat sukar dilihat di dalam air. Sebagai pengguna sihir, saya cukup mampu mempertahankan diri daripada raksasa di sini, tetapi saya cepat benar sesat, memalukan sungguh. Mungkin awak boleh tolong saya? Saya dengan senang hati akan membayar khidmat',
      ],
    ],
    reason: 'raksasa 拼成了 raksaksa',
  },
  'Wandmaker.fish2': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
