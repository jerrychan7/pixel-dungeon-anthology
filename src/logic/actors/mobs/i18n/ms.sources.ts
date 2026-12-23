// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Mob.died': {
    from: ['remixed', 'Mob_Died'],
    edits: [['dengar ada benda yang mati dari jauh', 'terdengar sesuatu mati di kejauhan']],
    reason: '句子不通顺',
  },
  'Mob.description': ['remixed', 'Mob_Desc'],
  'Mob.yell': { own: '自译，未经母语者审校' },
  'Mob.exp': { own: '自译，未经母语者审校' },
  'Sleeping.status': {
    from: ['remixed', 'Mob_StaSleepingStatus'],
    edits: [['%s ini sedang tidur', 'Sedang tidur: {name}']],
    reason: '对照英文核对后改正',
  },
  'Wandering.status': {
    from: ['remixed', 'Mob_StaWanderingStatus'],
    edits: [['%s ini sedang merayau', 'Sedang merayau: {name}']],
    reason: '对照英文核对后改正',
  },
  'Hunting.status': {
    from: ['remixed', 'Mob_StaHuntingStatus'],
    edits: [['%s ini sedang memburu', 'Sedang memburu: {name}']],
    reason: '对照英文核对后改正',
  },
  'Fleeing.status': {
    from: ['remixed', 'Mob_StaFleeingStatus'],
    edits: [['%s ini lari ketakutan', 'Lari ketakutan: {name}']],
    reason: '对照英文核对后改正',
  },
  'Passive.status': {
    from: ['remixed', 'Mob_StaPassiveStatus'],
    edits: [['%s ini kelihatan lembab dan tidak bermaya', 'Sedang pasif: {name}']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Acidic.name': ['remixed', 'Acidic_Name'],
  'Albino.name': ['remixed', 'Albino_Name'],
  'Bandit.name': ['remixed', 'Bandit_Name'],
  'Bat.name': ['remixed', 'Bat_Name'],
  'Bat.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['dielak', 'mengelak']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Bat.desc': {
    from: ['remixed', 'Bat_Desc'],
    edits: [
      [
        'gua yang cergas dan kuat ini dapat mengalahkan musuh yang lebih besar darinya dengan pendekatan menyembuhkan diri bagi setiap serangan yang berjaya.',
        'kubah gua yang cergas dan gigih ini boleh menewaskan lawan yang jauh lebih besar dengan memulihkan hayatnya setiap kali serangannya kena.',
      ],
    ],
    reason: '来源漏了“每次命中回血才打得过大得多的对手”的意思',
  },
  'Brute.name': ['remixed', 'Brute_Name'],
  'Brute.desc': {
    from: ['remixed', 'Brute_Desc'],
    edits: [
      [
        'Si ganas merupakan gnoll terbesar, terkuat dan paling sukar dikalahkan. Jika tercedera teruk, mereka menjadi gila dan dapat mencederakan teruk pihak',
        'Gnoll ganas ialah gnoll yang paling besar, paling kuat dan paling lasak. Apabila cedera parah, mereka mengamuk dan memberikan kecederaan yang lebih teruk kepada',
      ],
    ],
    reason: '来源的 Si ganas 丢了 gnoll，和怪物名不一致',
  },
  'Brute.enraged': ['remixed', 'Brute_Enraged'],
  'Brute.enragedStatus': ['remixed', 'Brute_StaEnraged'],
  'Crab.name': ['remixed', 'Crab_Name'],
  'Crab.defenseVerb': {
    from: ['remixed', 'Crab_Defense'],
    edits: [['ditepis', 'menepis']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Crab.desc': {
    from: ['remixed', 'Crab_Desc'],
    edits: [
      [
        'bahagian teratas rantaian makanan pembentung. Mereka sangat pantas dan memiliki kulit luar yang keras dan dapat',
        'di puncak rantaian makanan dalam pembetungan. Ia sangat pantas dan kulit luarnya yang tebal mampu',
      ],
    ],
    reason: '来源漏了 berada di，pembentung 用法不对',
  },
  'CursePersonification.name': { own: '自译，未经母语者审校' },
  'CursePersonification.desc': { own: '自译，未经母语者审校' },
  'DM300.name': ['remixed', 'DM300_Name'],
  'DM300.desc': {
    from: ['remixed', 'DM300_Desc'],
    edits: [
      [
        'Orang kerdil beberapa abad yang lalu. Kemudian, Orang kerdil mula menggantikan mesin dengan golem, keunsuran dan juga setan. Lama-kelamaan ketamadunan mereka semakin merosot. DM-300 dan mesin serupa dengannya adalah jenis yang kerap digunakan untuk pembinaan dan perlombongan, dan dalam beberapa situasi,',
        'orang kerdil beberapa abad yang lalu. Kemudian, orang kerdil mula menggantikan mesin dengan golem, elemental dan juga setan. Akhirnya hal itu membawa tamadun mereka ke arah kemerosotan. DM-300 dan mesin yang serupa biasanya digunakan untuk pembinaan dan perlombongan, dan dalam sesetengah keadaan',
      ],
    ],
    reason: 'keunsuran 是抽象名词，不能指元素生物',
  },
  'DM300.otherName': { own: '自译，未经母语者审校' },
  'DM300.repairs': ['remixed', 'DM300_Info1'],
  'DM300.missionFailed': ['remixed', 'DM300_Info2'],
  'DM300.unauthorised': { own: '自译，未经母语者审校' },
  'Elemental.name': {
    from: ['remixed', 'FireElemental_Name'],
    edits: [['keunsuran', 'elemental']],
    reason: 'keunsuran 是抽象名词，不能当怪物名',
  },
  'Elemental.desc': {
    from: ['remixed', 'FireElemental_Desc'],
    edits: [
      [
        'Keunsuran api yang merayau adalah hasil dari penyeruan entiti yang lebih hebat. Mereka terlalu ganas untuk dikawal walaupun oleh ahli setan yang terhebat.',
        'Elemental api yang merayau ialah hasil sampingan daripada penyeruan entiti yang lebih hebat. Sifatnya terlalu huru-hara untuk dikawal walaupun oleh ahli ilmu setan yang paling berkuasa.',
      ],
    ],
    reason: 'keunsuran 是抽象名词，不能指元素生物',
  },
  'Eye.name': ['remixed', 'Eye_Name'],
  'Eye.desc': {
    from: ['remixed', 'Eye_Desc'],
    edits: [
      [
        'nama setan ini ialah "bebola kebencian", kerana bila ia melihat musuhnya, ia menggunakan renungan maut secara mendadak, tidak kira lawan atau kawan.',
        'satu nama lain setan ini ialah "bebola kebencian", kerana apabila ternampak musuh, ia menggunakan renungan mautnya secara membabi buta, sering kali tanpa mempedulikan sekutunya sehingga mereka turut tercedera.',
      ],
    ],
    reason: '来源漏了 lain（别名），意思变成“叫错的名字”',
  },
  'Eye.deathgaze': ['remixed', 'Eye_Kill'],
  'FetidRat.name': ['remixed', 'FetidRat_Name'],
  'FetidRat.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['dielak', 'mengelak']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'FetidRat.desc': {
    from: ['remixed', 'FetidRat_Desc'],
    edits: [
      [
        'lebih besar berbanding tikus biasa. Bau pun',
        'jauh lebih besar daripada tikus biasa. Ia diselubungi awan yang',
      ],
    ],
    reason: '来源说“气味也臭”，英文是被一团臭气笼罩',
  },
  'Gnoll.name': ['remixed', 'Gnoll_Name'],
  'Gnoll.desc': {
    from: ['remixed', 'Gnoll_Desc'],
    edits: [
      [
        'adalah seakan-akan makhluk berpenampilan dubuk. Mereka menetap di dalam pembentung dan kurungan bawah tanah, naik ke permukaan hanya untuk merompak dari masa ke semasa. Peninjau gnoll merupakah ahli biasa dalam kumpulan mereka, tidaklah begitu kuat seperti si ganas dan tidak begitu bijak berbanding',
        'ialah makhluk separa manusia yang menyerupai dubuk. Mereka menetap di pembetungan dan kurungan bawah tanah, dan sesekali naik ke permukaan untuk merompak. Peninjau gnoll ialah ahli biasa dalam kumpulan mereka; mereka tidak sekuat gnoll ganas dan tidak sebijak',
      ],
    ],
    reason: 'merupakah 拼错，句子不通',
  },
  'Golem.name': ['remixed', 'Golem_Name'],
  'Golem.defenseVerb': {
    from: ['remixed', 'Golem_Defense'],
    edits: [['disekat', 'menahan']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Golem.desc': {
    from: ['remixed', 'Golem_Desc'],
    edits: [
      [
        'dengan kuasa terbaharu ditemui iaitu pengikatan unsur. Mereka cuba guna semangat tahan sebagai "roh" untuk jasad mekanikal golem, yang mereka percayai paling mudah dikawal. Sebaliknya, jika tersilap sedikit semasa upacara',
        'mereka dengan kuasa baharu yang ditemui, iaitu pengikatan elemental. Mereka menggunakan roh tanah sebagai "jiwa" bagi jasad mekanikal golem, yang dipercayai paling mudah dikawal. Namun begitu, kesilapan yang paling kecil dalam upacara itu',
      ],
    ],
    reason: 'semangat tahan 不通；第二个“灵”指灵魂，用 jiwa',
  },
  'Goo.name': ['remixed', 'Goo_Name'],
  'Goo.desc': { own: '自译，未经母语者审校' },
  'Goo.spawnName': { own: '自译，未经母语者审校' },
  'Goo.pumping': ['remixed', 'Goo_Info1'],
  'Goo.glurp': ['remixed', 'Goo_Info2'],
  'Goo.glurpGlurp': ['remixed', 'Goo_Info3'],
  'King.name': ['remixed', 'King_Name'],
  'King.defenseVerb': {
    from: ['remixed', 'Crab_Defense'],
    edits: [['ditepis', 'menepis']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'King.desc': {
    from: ['remixed', 'King_Desc'],
    edits: [
      [
        'atas pengetahuan mendalam berkenaan kehidupan dan kematian. Dia telah memujuk pengikutnya menyertai satu upacara yang dapat memberi mereka keremajaan abadi. Malangnya, hanya dia sahaja yang berjaya - manakala yang lain telah mati dan menjadi makhluk hidup semula.',
        'dengan pemahamannya yang mendalam tentang proses hidup dan mati. Dia memujuk ahli istananya menyertai satu upacara yang sepatutnya memberi mereka keremajaan abadi. Akhirnya hanya dia seorang yang memperolehnya - berserta bonus sepasukan mayat hidup.',
      ],
    ],
    reason: '来源说其他人死后复活，英文是只有他得到永生并附赠一队亡灵',
  },
  'King.otherName': {
    from: ['remixed', 'King_Name'],
    edits: [['Kerdil', 'Kerdil mayat hidup']],
    reason: '亡灵王和活着的 Raja Orang Kerdil 重名',
  },
  'King.cannotKill': {
    from: ['remixed', 'King_Info1'],
    edits: [
      [
        'Awak tak boleh bunuh saya, %s... Saya...dewa...',
        'Kamu tidak boleh membunuh aku, {hero}... Aku... abadi...',
      ],
    ],
    reason: '来源把 immortal 说成 dewa（神），称呼也和同一角色其他台词不一',
  },
  'King.arise': {
    from: ['remixed', 'King_Info2'],
    edits: [['Bangun, hamba!', 'Bangkitlah, hamba-hamba!']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'King.howDare': ['remixed', 'King_Info3'],
  'Undead.name': ['remixed', 'Undead_Name'],
  'Undead.defenseVerb': {
    from: ['remixed', 'Golem_Defense'],
    edits: [['disekat', 'menahan']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Undead.desc': {
    from: ['remixed', 'Undead_Desc'],
    edits: [
      [
        'dibangunkan atas kehendak Raja Orang Kerdil, merupakan bekas pengikutnya. Mereka wujud sebagai rangka berjambang.',
        'yang dibangkitkan atas kehendak Raja Orang Kerdil, dahulunya ahli istananya. Mereka kelihatan seperti rangka dengan janggut dan misai yang amat lebat.',
      ],
    ],
    reason: 'pengikut 漏了宫廷臣子的意思',
  },
  'Mimic.name': ['remixed', 'MimicAmulet_Name'],
  'Mimic.desc': {
    from: ['remixed', 'Mimic_Desc'],
    edits: [
      [
        'merupakan sejenis makhluk ajaib yang dapat meniru rupa yang dikehendaki. Dalam kurungan bawah tanah meraka suka memilih rupa peti harta-karun, kerana mereka tahu mengumpan pengembara.";',
        'ialah makhluk ajaib yang boleh menyerupai apa sahaja rupa yang dikehendakinya. Dalam kurungan bawah tanah ia hampir selalu memilih rupa peti harta karun, kerana ia tahu cara mengumpan pengembara.',
      ],
    ],
    reason: '来源末尾残留 \\";',
  },
  'Monk.name': ['remixed', 'Monk_Name'],
  'Monk.defenseVerb': {
    from: ['remixed', 'Crab_Defense'],
    edits: [['ditepis', 'menepis']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Monk.desc': {
    from: ['remixed', 'Monk_Desc'],
    edits: [['perisai', 'zirah']],
    reason: '护甲叫 zirah，perisai 是盾',
  },
  'Monk.disarm': {
    from: ['remixed', 'Monk_Disarm'],
    edits: [
      [
        '%1$s telah mengetuk jatuh %2$s dari pegangan',
        '{name} telah menepis jatuh {weapon} daripada tangan',
      ],
    ],
    reason: 'mengetuk jatuh 不是格挡打落的说法',
  },
  'Piranha.name': ['remixed', 'Piranha_Name'],
  'Piranha.desc': {
    from: ['remixed', 'Piranha_Desc'],
    edits: [
      [
        'ikan pemangsa ini bukanlah penghuni kolam bawah tanah ini. Mereka dibiak khusus untuk melindungi harta karun di dalam',
        'Ikan pemakan daging ini bukan penghuni asli kolam bawah tanah. Ia dibiak khusus untuk melindungi bilik harta yang dibanjiri',
      ],
    ],
    reason: '来源句首小写，且把淹水的宝库说成水里的财宝',
  },
  'Rat.name': ['remixed', 'Rat_Name'],
  'Rat.desc': {
    from: ['remixed', 'Rat_Desc'],
    edits: [
      [
        'bersikap agresif, namun ia merupakan haiwan lemah yang menduduki pembetungan. Mereka boleh menjadi bahaya jika dalam kumpulan',
        'ialah penghuni pembetungan yang agresif tetapi agak lemah. Ia hanya berbahaya jika dalam kumpulan yang',
      ],
    ],
    reason: '来源语序不通',
  },
  'Scorpio.name': ['remixed', 'Scorpio_Name'],
  'Scorpio.desc': {
    from: ['remixed', 'Acidic_Desc'],
    edits: [
      [
        'seakan-labah-labah bersaiz besar dan menakutkan itu tidak suka bertempur dalam jarak dekat, ia menembak runcing bergerigi beracun yang dapat melumpuhkan mangsa',
        'setan bersaiz besar yang mirip labah-labah ini sedaya upaya mengelakkan pertempuran jarak dekat, dan menembak duri bergerigi yang melumpuhkan kaki',
      ],
    ],
    reason: 'seakan-labah-labah 不通，runcing 不是名词',
  },
  'Senior.name': ['remixed', 'Senior_Name'],
  'Shaman.name': ['remixed', 'Shaman_Name'],
  'Shaman.desc': ['remixed', 'Shaman_Desc'],
  'Shaman.lightning': {
    from: ['remixed', 'Shaman_Killed'],
    edits: [['Bebola kilat %s', 'Panahan kilat {name}']],
    reason: 'bebola 是球，英文是箭（bolt）',
  },
  'Shielded.name': {
    from: ['remixed', 'Shielded_Name'],
    edits: [['si ganas berpengadang', 'gnoll ganas berperisai']],
    reason: 'si ganas berpengadang 不通，和 gnoll ganas 统一',
  },
  'Shielded.defenseVerb': {
    from: ['remixed', 'Golem_Defense'],
    edits: [['disekat', 'menahan']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Skeleton.name': ['remixed', 'Skeleton_Name'],
  'Skeleton.defenseVerb': {
    from: ['remixed', 'Golem_Defense'],
    edits: [['disekat', 'menahan']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Skeleton.desc': {
    from: ['remixed', 'Skeleton_Desc'],
    edits: [
      [
        'dari tulang manusia daripada pengembara malang dan penghuni kurungan bawah tanah. bergerak dengan kuasa sihir kejahatan yang ada di bawah ini. Selepas mereka dikalahkan, mereka akan meletupkan diri mereka sendiri.',
        'daripada tulang-temulang pengembara malang dan penghuni kurungan bawah tanah, digerakkan oleh pancaran sihir jahat dari kedalaman. Setelah cukup teruk dicederakan, ia berkecai dalam letupan tulang.',
      ],
    ],
    reason: '来源标点错，“被打败后自爆”与英文“受伤够重后碎裂”不符',
  },
  'Skeleton.explosion': ['remixed', 'Skeleton_Killed'],
  'Spinner.name': ['remixed', 'Spinner_Name'],
  'Spinner.desc': {
    from: ['remixed', 'Spinner_Desc'],
    edits: [
      [
        'Lelabah gua berbulu hijau ini cuba menghindari pertempuran bersemuka, lebih suka tunggu dari jarak jauh dan membiarkan mangsanya terperangkap dengan jaringan mereka, mati perlahan-lahan kesan dari gigitan berbisa mereka.',
        'Labah-labah gua berbulu kehijauan ini cuba mengelakkan pertempuran secara berdepan. Ia lebih suka menunggu dari jauh sementara mangsanya, yang terjerat dalam sawang yang dikeluarkannya, mati perlahan-lahan akibat gigitannya yang berbisa.',
      ],
    ],
    reason: '来源把蛛网说成 jaringan，句子不通',
  },
  'Statue.name': ['remixed', 'ArmoredStatue_Name'],
  'Statue.desc': {
    from: ['remixed', 'Statue_Desc'],
    edits: [
      [
        'dapat ia hanyalah sebuah patung hodoh di dalam kurungan bawah tanah, tetapi mata merah bersinar-sinar. Patung sebenar diperbuat daripada batu, manakala _%s_, adalah berpenampilan seperti patung.',
        'mungkin sangka ia cuma satu lagi patung hodoh dalam kurungan bawah tanah ini, tetapi matanya yang merah menyala membocorkan rahsianya. Walaupun patung itu diperbuat daripada batu, _{weapon}_ yang dipegangnya kelihatan asli.',
      ],
    ],
    reason: '后半句错译，读成雕像手里的武器像雕像',
  },
  'Succubus.name': ['remixed', 'Succubus_Name'],
  'Succubus.desc': {
    from: ['remixed', 'Succubus_Desc'],
    edits: [
      [
        'Succubi ialah seekor setan yang kelihatan seperti gadis penggoda. Dengan menggunakan sihirnya, succubus boleh memukau adiwira, yang mana dia tidak dapat menyerang sehinggalah pukau itu terpadam.',
        'Succubus ialah setan yang kelihatan seperti gadis penggoda (dengan gaya yang agak gotik). Dengan sihirnya, succubus boleh memukau adiwira sehingga dia tidak dapat menyerang apa-apa sehingga pukauan itu hilang.',
      ],
    ],
    reason: 'Succubi 是复数写法，terpadam 用错',
  },
  'Swarm.name': ['remixed', 'Swarm_Name'],
  'Swarm.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['dielak', 'mengelak']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Swarm.desc': {
    from: ['remixed', 'Swarm_Desc'],
    edits: [
      [
        'maut yang berdesir kemarahan. Setiap serangan bukan-sihir akan membahagikan lalat tersebut kepada dua ekor yang lebih kecil tetapi masih kawanan yang merbahaya.',
        'yang membawa maut ini berdengung dengan marah. Setiap serangan bukan sihir akan membelahnya menjadi dua kawanan yang lebih kecil tetapi sama berbahaya.',
      ],
    ],
    reason: 'berbahaya 拼成了 merbahaya',
  },
  'Tengu.name': ['remixed', 'Tengu_Name'],
  'Tengu.desc': {
    from: ['remixed', 'Tengu_Desc'],
    edits: [
      [
        'merupakan ahli puak pembunuh purba, yang juga dikenali sebagai Tengu. Pembunuh ini diketahui kerap menggunakan shuriken dan memasang',
        'ialah ahli puak pembunuh purba yang turut dikenali sebagai Tengu. Pembunuh ini terkenal kerana banyak menggunakan shuriken dan',
      ],
    ],
    reason: 'memasang 之外补齐语法，原句 diketahui 用错',
  },
  'Tengu.otherName': { own: '自译，未经母语者审校' },
  'Tengu.freeAtLast': ['remixed', 'Tengu_Info1'],
  'Tengu.gotcha': {
    from: ['remixed', 'Tengu_Info2'],
    edits: [['Dah jumpa, %s!', 'Dapat kamu, {hero}!']],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'Thief.name': ['remixed', 'Thief_Name'],
  'Thief.desc': {
    from: ['remixed', 'Thief_Desc'],
    edits: [
      [
        'Aras lebih dalam kurungan bawah tanah merupakan tempat persembunyian semua kategori penjenayah. Bukan semua yang dapat mengawal kewarasan diri ketika berada di sini. Dahulu, ramai pencuri dan perompak menjadi gila dan lupa diri mereka apa yang mereka telah lakukan.',
        'Aras-aras yang lebih dalam sentiasa menjadi tempat persembunyian segala jenis penjenayah. Bukan semua mampu kekal waras apabila terlalu lama jauh daripada cahaya matahari. Sudah lama pencuri dan perompak gila ini lupa siapa diri mereka dan mengapa mereka mencuri.',
      ],
    ],
    reason: '来源把“他们忘了自己是谁、为何偷窃”说成忘了做过什么',
  },
  'Thief.stole': ['remixed', 'Thief_Stole'],
  'Thief.carries': ['remixed', 'Thief_Carries'],
  'Warlock.name': ['remixed', 'Warlock_Name'],
  'Warlock.desc': {
    from: ['remixed', 'Warlock_Desc'],
    edits: [
      [
        'Bila orang kerdil cuba meminati seni misteri, dukun mengambil alih pemerintahan bandar. Mereka bermula dengan sihir unsur, tetapi telah bertukar ke seni setan dan necromancy.',
        'Apabila minat orang kerdil beralih daripada kejuruteraan kepada ilmu ghaib, para dukun naik berkuasa di bandar. Mereka bermula dengan sihir elemental, tetapi tidak lama kemudian beralih kepada ilmu setan dan nekromansi.',
      ],
    ],
    reason: 'necromancy 没有翻译',
  },
  'Warlock.shadowBolt': {
    from: ['remixed', 'Warlock_Killed'],
    edits: [['Bebola bayang %s', 'Panahan bayang {name}']],
    reason: 'bebola 是球，英文是箭（bolt）',
  },
  'Wraith.name': ['remixed', 'Wraith_Name'],
  'Wraith.defenseVerb': {
    from: ['remixed', 'Bat_Defense'],
    edits: [['dielak', 'mengelak']],
    reason: '来源是被动式 di-，主语是防守方时语法不对',
  },
  'Wraith.desc': {
    from: ['remixed', 'Wraith_Desc'],
    edits: [
      [
        'merupakan roh berdendam sesorang yang berdosa, yang mana kuburnya telah diganggu. Merupakan entiti alam ghaib, ia sangat sukar diserang',
        'ialah roh pendendam seorang pendosa yang kubur atau makamnya telah diganggu. Oleh sebab ia makhluk halus, ia sangat sukar dipukul',
      ],
    ],
    reason: '来源句子生硬',
  },
  'Yog.name': ['remixed', 'Yog_Name'],
  'Yog.otherName': { own: '自译，未经母语者审校' },
  'Yog.desc': {
    from: ['remixed', 'Yog_Desc'],
    edits: [
      [
        'satu entiti berkuasa dari dunia chaos. Berabad-abad dahulu, orang kerdil purba berjaya mengalahkan tentera setannya walaupun menang tipis, mereka gagal membunuh dewa ini. Sebaliknya, mereka mengurung dewa ini dalam suatu ruangan di bawah bandar mereka, dengan harapan dia terlalu lemah untuk bangkit semula.',
        'entiti berkuasa dari alam huru-hara. Seabad lalu, orang kerdil purba hanya menang tipis dalam peperangan menentang bala tentera setannya, tetapi mereka tidak mampu membunuh dewa itu sendiri. Sebaliknya, mereka memenjarakannya di balai di bawah bandar mereka, kerana percaya ia sudah terlalu lemah untuk bangkit lagi.',
      ],
    ],
    reason: 'A century ago 被译成几百年前',
  },
  'Yog.hope': ['remixed', 'Yog_Info2'],
  'RottingFist.name': {
    from: ['remixed', 'RottingFist_Name'],
    edits: [['tumbukan mereput', 'tinju reput']],
    reason: 'tumbukan 指一次击打，不是拳头',
  },
  'BurningFist.name': {
    from: ['remixed', 'BurningFist_Name'],
    edits: [['tumbukan membakar', 'tinju api']],
    reason: 'tumbukan 指一次击打，不是拳头',
  },
  'Larva.name': ['remixed', 'Larva_Name'],
} satisfies TranslationSources<typeof en>;
