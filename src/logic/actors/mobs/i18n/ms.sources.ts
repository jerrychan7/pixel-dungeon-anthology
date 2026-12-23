// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Mob.died': {
    from: ['remixed', 'Mob_Died'],
    edits: [['dengar ada benda yang mati dari jauh', 'terdengar sesuatu mati di kejauhan']],
    reason: '对照英文订正并统一术语',
  },
  'Mob.description': ['remixed', 'Mob_Desc'],
  'Mob.yell': { own: '自译，未经母语者审校' },
  'Mob.exp': { own: '自译，未经母语者审校' },
  'Sleeping.status': ['remixed', 'Mob_StaSleepingStatus'],
  'Wandering.status': ['remixed', 'Mob_StaWanderingStatus'],
  'Hunting.status': ['remixed', 'Mob_StaHuntingStatus'],
  'Fleeing.status': ['remixed', 'Mob_StaFleeingStatus'],
  'Passive.status': { own: '自译，未经母语者审校' },
  'Acidic.name': ['remixed', 'Acidic_Name'],
  'Albino.name': ['remixed', 'Albino_Name'],
  'Bandit.name': ['remixed', 'Bandit_Name'],
  'Bat.name': ['remixed', 'Bat_Name'],
  'Bat.defenseVerb': { own: '自译，未经母语者审校' },
  'Bat.desc': {
    from: ['remixed', 'Bat_Desc'],
    edits: [
      [
        'gua yang cergas dan kuat ini dapat mengalahkan musuh yang lebih besar darinya dengan pendekatan menyembuhkan diri bagi setiap serangan yang berjaya.',
        'kubah gua yang cergas dan gigih ini boleh menewaskan lawan yang jauh lebih besar dengan memulihkan hayatnya setiap kali serangannya kena.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Brute.enraged': ['remixed', 'Brute_Enraged'],
  'Brute.enragedStatus': ['remixed', 'Brute_StaEnraged'],
  'Crab.name': ['remixed', 'Crab_Name'],
  'Crab.defenseVerb': { own: '自译，未经母语者审校' },
  'Crab.desc': {
    from: ['remixed', 'Crab_Desc'],
    edits: [
      [
        'bahagian teratas rantaian makanan pembentung. Mereka sangat pantas dan memiliki kulit luar yang keras dan dapat',
        'di puncak rantaian makanan dalam pembetungan. Ia sangat pantas dan kulit luarnya yang tebal mampu',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'DM300.otherName': { own: '自译，未经母语者审校' },
  'DM300.repairs': ['remixed', 'DM300_Info1'],
  'DM300.missionFailed': {
    from: ['remixed', 'DM300_Info2'],
    edits: [['diri sendiri.', 'diri.']],
    reason: '对照英文订正并统一术语',
  },
  'DM300.unauthorised': { own: '自译，未经母语者审校' },
  'Elemental.name': { own: '自译，未经母语者审校' },
  'Elemental.desc': {
    from: ['remixed', 'FireElemental_Desc'],
    edits: [
      [
        'Keunsuran api yang merayau adalah hasil dari penyeruan entiti yang lebih hebat. Mereka terlalu ganas untuk dikawal walaupun oleh ahli setan yang terhebat.',
        'Elemental api yang merayau ialah hasil sampingan daripada penyeruan entiti yang lebih hebat. Sifatnya terlalu huru-hara untuk dikawal walaupun oleh ahli ilmu setan yang paling berkuasa.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Eye.deathgaze': ['remixed', 'Eye_Kill'],
  'FetidRat.name': ['remixed', 'FetidRat_Name'],
  'FetidRat.defenseVerb': { own: '自译，未经母语者审校' },
  'FetidRat.desc': {
    from: ['remixed', 'FetidRat_Desc'],
    edits: [
      [
        'lebih besar berbanding tikus biasa. Bau pun',
        'jauh lebih besar daripada tikus biasa. Ia diselubungi awan yang',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Golem.name': ['remixed', 'Golem_Name'],
  'Golem.defenseVerb': { own: '自译，未经母语者审校' },
  'Golem.desc': {
    from: ['remixed', 'Golem_Desc'],
    edits: [
      [
        'dengan kuasa terbaharu ditemui iaitu pengikatan unsur. Mereka cuba guna semangat tahan sebagai "roh" untuk jasad mekanikal golem, yang mereka percayai paling mudah dikawal. Sebaliknya, jika tersilap sedikit semasa upacara',
        'mereka dengan kuasa baharu yang ditemui, iaitu pengikatan elemental. Mereka menggunakan roh tanah sebagai "roh" bagi jasad mekanikal golem, yang dipercayai paling mudah dikawal. Namun begitu, kesilapan yang paling kecil dalam upacara itu',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Goo.name': ['remixed', 'Goo_Name'],
  'Goo.desc': { own: '自译，未经母语者审校' },
  'Goo.spawnName': { own: '自译，未经母语者审校' },
  'Goo.pumping': ['remixed', 'Goo_Info1'],
  'Goo.glurp': ['remixed', 'Goo_Info2'],
  'Goo.glurpGlurp': ['remixed', 'Goo_Info3'],
  'King.name': ['remixed', 'King_Name'],
  'King.defenseVerb': { own: '自译，未经母语者审校' },
  'King.desc': {
    from: ['remixed', 'King_Desc'],
    edits: [
      [
        'atas pengetahuan mendalam berkenaan kehidupan dan kematian. Dia telah memujuk pengikutnya menyertai satu upacara yang dapat memberi mereka keremajaan abadi. Malangnya, hanya dia sahaja yang berjaya - manakala yang lain telah mati dan menjadi makhluk hidup semula.',
        'dengan pemahamannya yang mendalam tentang proses hidup dan mati. Dia memujuk ahli istananya menyertai satu upacara yang sepatutnya memberi mereka keremajaan abadi. Akhirnya hanya dia seorang yang memperolehnya - berserta bonus sepasukan mayat hidup.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'King.otherName': {
    from: ['remixed', 'King_Name'],
    edits: [['Kerdil', 'Kerdil mayat hidup']],
    reason: '对照英文订正并统一术语',
  },
  'King.cannotKill': {
    from: ['remixed', 'King_Info1'],
    edits: [
      [
        'Awak tak boleh bunuh saya, %s... Saya...dewa...',
        'Kamu tidak boleh membunuh aku, {hero}... Aku... abadi...',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'King.arise': {
    from: ['remixed', 'King_Info2'],
    edits: [['Bangun, hamba!', 'Bangkitlah, hamba-hamba!']],
    reason: '对照英文订正并统一术语',
  },
  'King.howDare': {
    from: ['remixed', 'King_Info3'],
    edits: [['kau!', 'kamu!']],
    reason: '对照英文订正并统一术语',
  },
  'Undead.name': {
    from: ['remixed', 'Undead_Name'],
    edits: [['hidup semula', 'mayat hidup']],
    reason: '对照英文订正并统一术语',
  },
  'Undead.defenseVerb': { own: '自译，未经母语者审校' },
  'Undead.desc': {
    from: ['remixed', 'Undead_Desc'],
    edits: [
      [
        'hidup semula ini, dibangunkan atas kehendak Raja Orang Kerdil, merupakan bekas pengikutnya. Mereka wujud sebagai rangka berjambang.',
        'mayat hidup ini, yang dibangkitkan atas kehendak Raja Orang Kerdil, dahulunya ahli istananya. Mereka kelihatan seperti rangka dengan janggut dan misai yang amat lebat.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Mimic.name': ['remixed', 'Mimic_Name'],
  'Mimic.desc': {
    from: ['remixed', 'Mimic_Desc'],
    edits: [
      [
        'merupakan sejenis makhluk ajaib yang dapat meniru rupa yang dikehendaki. Dalam kurungan bawah tanah meraka suka memilih rupa peti harta-karun, kerana mereka tahu mengumpan pengembara.";',
        'ialah makhluk ajaib yang boleh menyerupai apa sahaja rupa yang dikehendakinya. Dalam kurungan bawah tanah ia hampir selalu memilih rupa peti harta karun, kerana ia tahu cara mengumpan pengembara.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Monk.name': ['remixed', 'Monk_Name'],
  'Monk.defenseVerb': { own: '自译，未经母语者审校' },
  'Monk.desc': {
    from: ['remixed', 'Monk_Desc'],
    edits: [['perisai', 'zirah']],
    reason: '对照英文订正并统一术语',
  },
  'Monk.disarm': {
    from: ['remixed', 'Monk_Disarm'],
    edits: [
      [
        '%1$s telah mengetuk jatuh %2$s dari pegangan',
        '{name} telah menepis jatuh {weapon} daripada tangan',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Scorpio.name': ['remixed', 'Scorpio_Name'],
  'Scorpio.desc': {
    from: ['remixed', 'Scorpio_Desc'],
    edits: [
      [
        'seakan-labah-labah bersaiz besar dan menakutkan itu tidak suka bertempur dalam jarak dekat, ia menembak runcing bergerigi beracun yang dapat melumpuhkan mangsa',
        'setan bersaiz besar yang mirip labah-labah ini sedaya upaya mengelakkan pertempuran jarak dekat, dan menembak duri bergerigi yang melumpuhkan kaki',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Senior.name': ['remixed', 'Senior_Name'],
  'Shaman.name': ['remixed', 'Shaman_Name'],
  'Shaman.desc': ['remixed', 'Shaman_Desc'],
  'Shaman.lightning': {
    from: ['remixed', 'Shaman_Killed'],
    edits: [['Bebola kilat %s', 'Panahan kilat {name}']],
    reason: '对照英文订正并统一术语',
  },
  'Shielded.name': {
    from: ['remixed', 'Shielded_Name'],
    edits: [['si ganas berpengadang', 'gnoll ganas berperisai']],
    reason: '对照英文订正并统一术语',
  },
  'Shielded.defenseVerb': { own: '自译，未经母语者审校' },
  'Skeleton.name': ['remixed', 'Skeleton_Name'],
  'Skeleton.defenseVerb': { own: '自译，未经母语者审校' },
  'Skeleton.desc': {
    from: ['remixed', 'Skeleton_Desc'],
    edits: [
      [
        'dari tulang manusia daripada pengembara malang dan penghuni kurungan bawah tanah. bergerak dengan kuasa sihir kejahatan yang ada di bawah ini. Selepas mereka dikalahkan, mereka akan meletupkan diri mereka sendiri.',
        'daripada tulang-temulang pengembara malang dan penghuni kurungan bawah tanah, digerakkan oleh pancaran sihir jahat dari kedalaman. Setelah cukup teruk dicederakan, ia berkecai dalam letupan tulang.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Statue.name': ['remixed', 'Statue_Name'],
  'Statue.desc': {
    from: ['remixed', 'Statue_Desc'],
    edits: [
      [
        'dapat ia hanyalah sebuah patung hodoh di dalam kurungan bawah tanah, tetapi mata merah bersinar-sinar. Patung sebenar diperbuat daripada batu, manakala _%s_, adalah berpenampilan seperti patung.',
        'mungkin sangka ia cuma satu lagi patung hodoh dalam kurungan bawah tanah ini, tetapi matanya yang merah menyala membocorkan rahsianya. Walaupun patung itu diperbuat daripada batu, _{weapon}_ yang dipegangnya kelihatan asli.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Swarm.name': ['remixed', 'Swarm_Name'],
  'Swarm.defenseVerb': { own: '自译，未经母语者审校' },
  'Swarm.desc': {
    from: ['remixed', 'Swarm_Desc'],
    edits: [
      [
        'maut yang berdesir kemarahan. Setiap serangan bukan-sihir akan membahagikan lalat tersebut kepada dua ekor yang lebih kecil tetapi masih kawanan yang merbahaya.',
        'yang membawa maut ini berdengung dengan marah. Setiap serangan bukan sihir akan membelahnya menjadi dua kawanan yang lebih kecil tetapi sama berbahaya.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Tengu.otherName': { own: '自译，未经母语者审校' },
  'Tengu.freeAtLast': ['remixed', 'Tengu_Info1'],
  'Tengu.gotcha': { own: '自译，未经母语者审校' },
  'Thief.name': ['remixed', 'Thief_Name'],
  'Thief.desc': {
    from: ['remixed', 'Thief_Desc'],
    edits: [
      [
        'Aras lebih dalam kurungan bawah tanah merupakan tempat persembunyian semua kategori penjenayah. Bukan semua yang dapat mengawal kewarasan diri ketika berada di sini. Dahulu, ramai pencuri dan perompak menjadi gila dan lupa diri mereka apa yang mereka telah lakukan.',
        'Aras-aras yang lebih dalam sentiasa menjadi tempat persembunyian segala jenis penjenayah. Bukan semua mampu kekal waras apabila terlalu lama jauh daripada cahaya matahari. Sudah lama pencuri dan perompak gila ini lupa siapa diri mereka dan mengapa mereka mencuri.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'Warlock.shadowBolt': {
    from: ['remixed', 'Warlock_Killed'],
    edits: [['Bebola bayang %s', 'Panahan bayang {name}']],
    reason: '对照英文订正并统一术语',
  },
  'Wraith.name': { own: '自译，未经母语者审校' },
  'Wraith.defenseVerb': { own: '自译，未经母语者审校' },
  'Wraith.desc': {
    from: ['remixed', 'Wraith_Desc'],
    edits: [
      [
        'Hantu merupakan roh berdendam sesorang yang berdosa, yang mana kuburnya telah diganggu. Merupakan entiti alam ghaib, ia sangat sukar diserang',
        'Roh dendam ialah roh pendosa yang kubur atau makamnya telah diganggu. Oleh sebab ia makhluk halus, ia sangat sukar dipukul',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Yog.name': ['remixed', 'Yog_Name'],
  'Yog.otherName': { own: '自译，未经母语者审校' },
  'Yog.desc': {
    from: ['remixed', 'Yog_Desc'],
    edits: [
      [
        'satu entiti berkuasa dari dunia chaos. Berabad-abad dahulu, orang kerdil purba berjaya mengalahkan tentera setannya walaupun menang tipis, mereka gagal membunuh dewa ini. Sebaliknya, mereka mengurung dewa ini dalam suatu ruangan di bawah bandar mereka, dengan harapan dia terlalu lemah untuk bangkit semula.',
        'entiti berkuasa dari alam huru-hara. Seabad lalu, orang kerdil purba nyaris-nyaris sahaja memenangi peperangan menentang bala tentera setannya, tetapi mereka tidak mampu membunuh dewa itu sendiri. Sebaliknya, mereka memenjarakannya di balai di bawah bandar mereka, kerana percaya ia sudah terlalu lemah untuk bangkit lagi.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Yog.hope': ['remixed', 'Yog_Info2'],
  'RottingFist.name': { own: '自译，未经母语者审校' },
  'BurningFist.name': { own: '自译，未经母语者审校' },
  'Larva.name': ['remixed', 'Larva_Name'],
} satisfies TranslationSources<typeof en>;
