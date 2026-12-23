// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Mob.died': {
    from: ['remixed', 'Mob_Died'],
    edits: [['Anda mendengar ada', 'Kamu mendengar']],
    reason: '称呼统一成 kamu、aku',
  },
  'Mob.description': {
    from: ['remixed', 'Mob_Desc'],
    edits: [['sebenarnya akan datang!', 'asli segera hadir!']],
    reason: 'sebenarnya akan datang 改顺',
  },
  'Mob.yell': { own: '自译，未经母语者审校' },
  'Mob.exp': { own: '自译，未经母语者审校' },
  'Sleeping.status': {
    from: ['remixed', 'Mob_StaSleepingStatus'],
    edits: [['%s', '{name}']],
    reason: '占位符按本项目写法',
  },
  'Wandering.status': {
    from: ['remixed', 'Mob_StaWanderingStatus'],
    edits: [['%s', '{name}']],
    reason: '占位符按本项目写法',
  },
  'Hunting.status': {
    from: ['remixed', 'Mob_StaHuntingStatus'],
    edits: [['%s', '{name}']],
    reason: '占位符按本项目写法',
  },
  'Fleeing.status': {
    from: ['remixed', 'Mob_StaFleeingStatus'],
    edits: [['%s', '{name}']],
    reason: '占位符按本项目写法',
  },
  'Passive.status': {
    from: ['remixed', 'Mob_StaPassiveStatus'],
    edits: [['%s', '{name}']],
    reason: '占位符按本项目写法',
  },
  'Acidic.name': ['shattered', 'actors.mobs.acidic.name'],
  'Albino.name': ['shattered', 'actors.mobs.albino.name'],
  'Bandit.name': ['shattered', 'actors.mobs.bandit.name'],
  'Bat.name': ['shattered', 'actors.mobs.bat.name'],
  'Bat.defenseVerb': ['remixed', 'Bat_Defense'],
  'Bat.desc': {
    from: ['remixed', 'Bat_Desc'],
    edits: [
      [
        'Makhluk cepat dan gigih ini adalah penghuni dari gua yang dapat mengalahkan musuh yang lebih besar dengan cara mengisi nyawa mereka dengan tiap serangan sukses mereka.',
        'Penghuni kubah gua yang lincah dan gigih ini bisa mengalahkan lawan yang jauh lebih besar dengan memulihkan HP setiap kali serangannya berhasil.',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'Brute.name': ['shattered', 'actors.mobs.brute.name'],
  'Brute.desc': {
    from: ['remixed', 'Brute_Desc'],
    edits: [
      [
        'besar adalah yang terbesar, terkuat dan tertangguh dari gnoll lainnya. Saat sedikit terluka, mereka akan mengamuk, menyebabkan serangan lebih besar ke musuh mereka.',
        'brutal adalah gnoll yang paling besar, paling kuat, dan paling tangguh. Saat terluka parah, mereka mengamuk dan menimbulkan kerusakan lebih besar lagi pada musuh.',
      ],
    ],
    reason: 'brutal 是怪物名；来源漏了“重伤”',
  },
  'Brute.enraged': ['remixed', 'Brute_Enraged'],
  'Brute.enragedStatus': {
    from: ['remixed', 'Brute_StaEnraged'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Crab.name': ['shattered', 'actors.mobs.crab.name'],
  'Crab.defenseVerb': {
    from: ['shattered', 'actors.mobs.monk.parried'],
    edits: [['tertangkis', 'menangkis']],
    reason: '来源是被动式，主语是防守方时语法不对',
  },
  'Crab.desc': {
    from: ['remixed', 'Crab_Desc'],
    edits: [
      [
        'besar ini adalah puncak rantai makanan di saluran bawah tanah. Mereka sangat cepat dan tulang tebal mereka dapat menahan serangan',
        'raksasa ini berada di puncak rantai makanan di saluran pembuangan. Mereka sangat cepat, dan cangkang tebal mereka mampu menahan pukulan',
      ],
    ],
    reason: '怪物说明机器直译不通，按英文改写',
  },
  'CursePersonification.name': { own: '自译，未经母语者审校' },
  'CursePersonification.desc': { own: '自译，未经母语者审校' },
  'DM300.name': ['shattered', 'actors.mobs.dm300.name'],
  'DM300.desc': {
    from: ['remixed', 'DM300_Desc'],
    edits: [
      [
        'oleh para kurcaci beberapa abad yang lalu. Lalu, setelah para kurcaci mulai mengganti mesin dengan monster batu, elemental dan setan. Itu membuat peradaban mereka mengarah ke penolakan. DM-300 dan mesin lainnya digunakan untuk konstruksi dan menambang, dan dalam keadaan tertentu,',
        'para kurcaci beberapa abad lalu. Belakangan, para kurcaci mulai mengganti mesin dengan golem, elemental, bahkan iblis. Pada akhirnya hal itu membawa peradaban mereka ke jurang kemunduran. DM-300 dan mesin serupa biasanya dipakai untuk pembangunan dan pertambangan, dan dalam keadaan tertentu',
      ],
    ],
    reason: '英文词改成全书统一的印尼语叫法',
  },
  'DM300.otherName': { own: '自译，未经母语者审校' },
  'DM300.repairs': {
    from: ['remixed', 'DM300_Info1'],
    edits: [['membetulkan diri', 'memperbaiki dirinya']],
    reason: '按英文补全“自己”',
  },
  'DM300.missionFailed': {
    from: ['remixed', 'DM300_Info2'],
    edits: [['Mematikan.', 'Mematikan diri.']],
    reason: '按英文补全“自己”',
  },
  'DM300.unauthorised': { own: '自译，未经母语者审校' },
  'Elemental.name': ['shattered', 'actors.mobs.elemental$fireelemental.name'],
  'Elemental.desc': ['remixed', 'FireElemental_Desc'],
  'Eye.name': ['shattered', 'actors.mobs.eye.name'],
  'Eye.desc': {
    from: ['remixed', 'Eye_Desc'],
    edits: [
      [
        'Nama lain dari setan ini adalah "bola kebencian", karena saat dia melihat musuh, dia menggunakan tatapan mematikannya dengan sembrono, kadang tidak mempedulikan sekutunya dan melukai mereka.',
        'Salah satu julukan iblis ini adalah "bola kebencian", karena saat melihat musuh ia memakai tatapan mautnya secara membabi buta, sering kali tanpa peduli pada sekutunya sehingga mereka ikut terluka.',
      ],
    ],
    reason: '怪物说明机器直译不通，按英文改写',
  },
  'Eye.deathgaze': {
    from: ['remixed', 'Eye_Kill'],
    edits: [['kematian %s membunuh Anda...', 'maut {name} membunuhmu...']],
    reason: '称呼统一成 kamu、aku',
  },
  'FetidRat.name': ['shattered', 'actors.mobs.fetidrat.name'],
  'FetidRat.defenseVerb': ['remixed', 'Bat_Defense'],
  'FetidRat.desc': {
    from: ['remixed', 'FetidRat_Desc'],
    edits: [
      [
        'dari tikus biasa. Itu dikelilingi oleh awan',
        'daripada tikus biasa. Tubuhnya diselimuti awan berbau',
      ],
    ],
    reason: '怪物说明机器直译不通，按英文改写',
  },
  'Gnoll.name': ['shattered', 'actors.mobs.gnoll.name'],
  'Gnoll.desc': {
    from: ['remixed', 'Gnoll_Desc'],
    edits: [
      [
        'manusia setengah hyena. Mereka tinggal di saluran dan dugeon, mencoba menyerang permukaan dari waktu ke waktu. Gnoll pengintai adalah anggota biasa dari kelompok mereka, mereka tak sekuat gnoll besar dan tak sepintar',
        'makhluk mirip manusia yang menyerupai hiena. Mereka tinggal di saluran pembuangan dan dungeon, dan sesekali naik untuk menjarah permukaan. Gnoll pengintai adalah anggota biasa kawanannya; mereka tidak sekuat gnoll brutal dan tidak secerdas',
      ],
    ],
    reason: '怪物说明机器直译不通，按英文改写',
  },
  'Golem.name': ['shattered', 'actors.mobs.golem.name'],
  'Golem.defenseVerb': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
    edits: [['ketahan', 'menahan']],
    reason: '来源是被动式，主语是防守方时语法不对',
  },
  'Golem.desc': {
    from: ['remixed', 'Golem_Desc'],
    edits: [
      [
        'menggabungkan pengetahuan mereka tentang mekanisme dengan kekuatan elemental baru mereka. Mereka menggunakan roh bumi sebagai jiwa yang memasuki tubuh monster batu itu. Meskipun, kesalahan terkecil dalam ritual dapat menyebabkan kekacauan.',
        'memadukan pengetahuan mereka tentang mekanika dengan kemampuan baru mereka mengikat elemental. Mereka memakai roh bumi sebagai "jiwa" bagi tubuh mekanis golem, yang diyakini paling mudah dikendalikan. Meski begitu, kesalahan sekecil apa pun dalam ritualnya bisa menimbulkan malapetaka.',
      ],
    ],
    reason: '英文词改成全书统一的印尼语叫法',
  },
  'Goo.name': ['shattered', 'actors.mobs.goo.name'],
  'Goo.desc': {
    from: ['remixed', 'Goo_Desc'],
    edits: [
      [
        'bahwa ia bukanlah makhluk, melainkan gabungan zat dari saluran pembuangan yang mendapatkan dasar-dasar kehendak bebas. Apa pun itu, jelas sekali bahwa sihir gelap bekerja di sini.',
        'ia bahkan bukan makhluk, melainkan gumpalan zat dari saluran pembuangan yang memperoleh secuil kehendak bebas.',
      ],
    ],
    reason: '怪物说明机器直译不通，按英文改写',
  },
  'Goo.spawnName': { own: '自译，未经母语者审校' },
  'Goo.pumping': ['shattered', 'actors.mobs.goo.pumpup'],
  'Goo.glurp': ['shattered', 'actors.mobs.goo.defeated'],
  'Goo.glurpGlurp': ['shattered', 'actors.mobs.goo.notice'],
  'King.name': ['shattered', 'actors.mobs.dwarfking.name'],
  'King.defenseVerb': {
    from: ['shattered', 'actors.mobs.monk.parried'],
    edits: [['tertangkis', 'menangkis']],
    reason: '来源是被动式，主语是防守方时语法不对',
  },
  'King.desc': {
    from: ['remixed', 'King_Desc'],
    edits: [
      [
        'dari kurcaci terkenal akan pengertian mendalamnya tentang proses hidup dan mati. Dia telah membujuk makhamahnya untuk mengikuti sebuah ritual, yang akan memberikan mereka hidup muda abadi. Akhirnya dia hanya satu-satunya yang mendapatkannya - dan mendapat sebuah pasukan mayat hidup sebagai bonus.',
        'para kurcaci terkenal karena pemahamannya yang mendalam tentang proses hidup dan mati. Ia membujuk para pembesar istananya untuk ikut dalam sebuah ritual yang seharusnya memberi mereka awet muda abadi. Pada akhirnya hanya ia sendiri yang mendapatkannya - beserta bonus sepasukan mayat hidup.',
      ],
    ],
    reason: '来源有 makhamahnya、rambut palsu 等错译和错字',
  },
  'King.otherName': {
    from: ['shattered', 'actors.mobs.dwarfking.name'],
    edits: [['Kurcaci', 'Kurcaci mayat hidup']],
    reason: '和活着的 Raja Kurcaci 重名',
  },
  'King.cannotKill': {
    from: ['remixed', 'King_Info1'],
    edits: [['dapat membunuhku, %s... aku...', 'bisa membunuhku, {hero}... Aku...']],
    reason: '占位符和敬语按本项目写法',
  },
  'King.arise': {
    from: ['remixed', 'King_Info2'],
    edits: [['budakku!', 'budak-budakku!']],
    reason: '占位符和敬语按本项目写法',
  },
  'King.howDare': ['remixed', 'King_Info3'],
  'Undead.name': {
    from: ['remixed', 'Undead_Name'],
    edits: [['mayat hidup kurcaci', 'kurcaci mayat hidup']],
    reason: '和说明、国王别名的词序一致',
  },
  'Undead.defenseVerb': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
    edits: [['ketahan', 'menahan']],
    reason: '来源是被动式，主语是防守方时语法不对',
  },
  'Undead.desc': {
    from: ['remixed', 'Undead_Desc'],
    edits: [
      [
        'Mayat hidup kurcaci ini, dihidupkan oleh kemauan dari Raja Kurcaci, dulunya anggota dari makhamahnya. Mereka terlihat sebagai tulang belulang dengan rambut palsu yang menarik perhatian.',
        'Kurcaci mayat hidup ini, yang dibangkitkan oleh kehendak Raja Kurcaci, dulunya para pembesar istananya. Mereka tampak seperti kerangka dengan jenggot dan kumis yang luar biasa lebat.',
      ],
    ],
    reason: '来源有 makhamahnya、rambut palsu 等错译和错字',
  },
  'Mimic.name': ['shattered', 'actors.mobs.mimic.name'],
  'Mimic.desc': {
    from: ['remixed', 'Mimic_Desc'],
    edits: [
      [
        'ajaib yang dapat merubah bentuk ke bentuk apapun yang mereka mau. Di dungeon mereka selalu memilih bentuk peti harta karun, karena mereka tahu cara menarik perhatian petualang.";',
        'gaib yang bisa mengambil bentuk apa saja. Di dungeon mereka hampir selalu menyamar sebagai peti harta, karena tahu cara memancing petualang.',
      ],
    ],
    reason: '来源有 makhamahnya、rambut palsu 等错译和错字',
  },
  'Monk.name': ['shattered', 'actors.mobs.monk.name'],
  'Monk.defenseVerb': {
    from: ['shattered', 'actors.mobs.monk.parried'],
    edits: [['tertangkis', 'menangkis']],
    reason: '来源是被动式，主语是防守方时语法不对',
  },
  'Monk.desc': {
    from: ['remixed', 'Monk_Desc'],
    edits: [
      [
        'Biksu ini adalah fanatik, yang membaktikan diri mereka untuk menjaga rahasia kota mereka dari semua makhluk asing. Mereka tidak menggunakan pengaman atau senjata, hanya mengandalkan seni dari pertempuran tangan.',
        'Para biksu ini adalah orang fanatik yang mengabdikan diri untuk menjaga rahasia kota mereka dari semua orang asing. Mereka tidak memakai zirah atau senjata, hanya mengandalkan seni bertarung tangan kosong.',
      ],
    ],
    reason: '来源有 makhamahnya、rambut palsu 等错译和错字',
  },
  'Monk.disarm': {
    from: ['remixed', 'Monk_Disarm'],
    edits: [
      ['%1$s telah menjatuhkan %2$s dari tangan Anda!', '{name} menepis {weapon} dari tanganmu!'],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'Piranha.name': ['shattered', 'actors.mobs.piranha.name'],
  'Piranha.desc': {
    from: ['remixed', 'Piranha_Desc'],
    edits: [
      [
        'karnivora ini tidak alami penghuni dari kolam bawah tanah. Mereka dibesarkan secara khusus untuk menjaga ruang harta karun tergenang.',
        'pemakan daging ini bukan penghuni asli kolam bawah tanah. Mereka sengaja dibiakkan untuk menjaga ruang harta yang terendam.',
      ],
    ],
    reason: '来源有 makhamahnya、rambut palsu 等错译和错字',
  },
  'Rat.name': ['shattered', 'actors.mobs.rat.name'],
  'Rat.desc': {
    from: ['remixed', 'Rat_Desc'],
    edits: [
      [
        'marsupialia bersifat agresif, tapi penghuni lemah di saluran bawah tanah. Mereka dapat menjadi berbahaya dalam jumlah',
        'marsupial adalah penghuni saluran pembuangan yang agresif tetapi cukup lemah. Mereka hanya berbahaya jika berjumlah',
      ],
    ],
    reason: '来源有 makhamahnya、rambut palsu 等错译和错字',
  },
  'Scorpio.name': ['shattered', 'actors.mobs.scorpio.name'],
  'Scorpio.desc': {
    from: ['remixed', 'Scorpio_Desc'],
    edits: [
      [
        'Arakhinida raksasa ini adalah makhluk yang menghindari serangan jarak dekat dengan segala cara, menembak duri bergerigi yang melumpuhkan',
        'Makhluk iblis raksasa mirip laba-laba ini sebisa mungkin menghindari pertarungan jarak dekat, dan menembakkan duri bergerigi yang membuat pincang',
      ],
    ],
    reason: '怪物说明机器直译或错字，按英文改写',
  },
  'Senior.name': ['shattered', 'actors.mobs.senior.name'],
  'Shaman.name': ['shattered', 'actors.mobs.shaman.name'],
  'Shaman.desc': {
    from: ['remixed', 'Shaman_Desc'],
    edits: [
      [
        'paling pintar dapat menguasai sihir perdukunan. Dukun gnoll memilih untuk bertarung dengan mantra perang untuk mengimbangi kekuatannya yang lemah, tidak ragu untuk mereka yang mempertanyakan status mereka di suku mereka.',
        'yang paling cerdas mampu menguasai sihir perdukunan. Dukun gnoll lebih suka mantra tempur untuk menutupi kurangnya tenaga, dan tidak ragu memakainya pada siapa pun yang mempertanyakan kedudukan mereka di suku.',
      ],
    ],
    reason: '怪物说明机器直译或错字，按英文改写',
  },
  'Shaman.lightning': {
    from: ['remixed', 'Shaman_Killed'],
    edits: [['sambaran petir %s membunuh Anda...', 'Sambaran petir {name} membunuhmu...']],
    reason: '称呼统一成 kamu、aku',
  },
  'Shielded.name': {
    from: ['remixed', 'Shielded_Name'],
    edits: [['berperisai', 'brutal berperisai']],
    reason: '怪物名和 brute 一致',
  },
  'Shielded.defenseVerb': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
    edits: [['ketahan', 'menahan']],
    reason: '来源是被动式，主语是防守方时语法不对',
  },
  'Skeleton.name': ['shattered', 'actors.mobs.skeleton.name'],
  'Skeleton.defenseVerb': {
    from: ['shattered', 'actors.mobs.npcs.blacksmith.def_verb'],
    edits: [['ketahan', 'menahan']],
    reason: '来源是被动式，主语是防守方时语法不对',
  },
  'Skeleton.desc': {
    from: ['remixed', 'Skeleton_Desc'],
    edits: [
      [
        'Tulang belulang terbuat dari tulang mayat petualang dan penghuni dugeon yang tidak beruntung, dirasuki oleh sihir jahat dari bawah. Setelah mereka cukup terluka, mereka akan',
        'Kerangka tersusun dari tulang-belulang petualang dan penghuni dungeon yang malang, digerakkan oleh pancaran sihir jahat dari kedalaman. Setelah cukup rusak, mereka',
      ],
    ],
    reason: '怪物说明机器直译或错字，按英文改写',
  },
  'Skeleton.explosion': {
    from: ['shattered', 'actors.mobs.skeleton.explo_kill'],
    edits: [['kerangka...', 'tulang...']],
    reason: '死因句式按英文，bones 是骨头',
  },
  'Spinner.name': ['shattered', 'actors.mobs.spinner.name'],
  'Spinner.desc': {
    from: ['remixed', 'Spinner_Desc'],
    edits: [
      [
        'kehijauan berbulu ini mencoba untuk menghindari pertarungan langsung, memilih untuk menunggu agak jauh saat korban mereka, terlilit di dalam jaring laba-laba, perlahan akan mati',
        'berbulu kehijauan ini berusaha menghindari pertarungan langsung. Ia lebih suka menunggu dari kejauhan sementara korbannya, yang terlilit jaring keluarannya, mati perlahan',
      ],
    ],
    reason: '怪物说明机器直译或错字，按英文改写',
  },
  'Statue.name': {
    from: ['remixed', 'ArmoredStatue_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Statue.desc': {
    from: ['remixed', 'Statue_Desc'],
    edits: [
      [
        'Anda akan berpikir ini hanyalah patung jelek lainnya dari dungeon ini, tapi mata merah berkilaunya membuka kedoknya. Walaupun patungnya sendiri terbuat dari batu, _%s_, yang dipegannya, terlihat nyata.',
        'Kamu mungkin mengira ini hanyalah patung jelek lain di dungeon ini, tetapi mata merahnya yang menyala membongkar kedoknya. Walaupun patungnya terbuat dari batu, _{weapon}_ yang dipegangnya tampak asli.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Succubus.name': ['shattered', 'actors.mobs.succubus.name'],
  'Succubus.desc': {
    from: ['remixed', 'Succubus_Desc'],
    edits: [
      [
        'Para succubus adalah setan perempuan yang terlihat menarik (dengan cara yang agak gotik). Menggunakan sihirnya, succubus dapat mempesona pahlawan, sehingga tidak menyerang apapun sampai efeknya',
        'Succubus adalah iblis yang tampak seperti gadis-gadis menggoda (dengan gaya agak gotik). Dengan sihirnya, succubus bisa memesona sang pahlawan sehingga tidak bisa menyerang apa pun sampai pesonanya',
      ],
    ],
    reason: '怪物说明机器直译或错字，按英文改写',
  },
  'Swarm.name': {
    from: ['remixed', 'Swarm_Name'],
    edits: [],
    reason: '英文只差大小写标点时取这一条，译文照抄',
  },
  'Swarm.defenseVerb': ['remixed', 'Bat_Defense'],
  'Swarm.desc': {
    from: ['remixed', 'Swarm_Desc'],
    edits: [
      [
        'Gerombolan lalat yang mematikan berdengung dengan marah. Semua serang non-sihir akan membelahnya menjadi dua gerombolan lebih kecil yang sama bahayanya.',
        'Kawanan lalat yang mematikan ini berdengung dengan ganas. Setiap serangan non-sihir akan memecahnya menjadi dua kawanan yang lebih kecil tetapi sama berbahayanya.',
      ],
    ],
    reason: '怪物说明机器直译或错字，按英文改写',
  },
  'Tengu.name': ['shattered', 'actors.mobs.tengu.name'],
  'Tengu.desc': {
    from: ['remixed', 'Tengu_Desc'],
    edits: [
      [
        'dari klan pembunuh kuno, yang juga bernama Tengu. Pembunuh ini dikenal atas penggunaan jebakan dan shuriken yang banyak.',
        'klan pembunuh kuno yang juga bernama Tengu. Para pembunuh ini terkenal sering memakai shuriken dan jebakan.',
      ],
    ],
    reason: '怪物说明机器直译或错字，按英文改写',
  },
  'Tengu.otherName': { own: '自译，未经母语者审校' },
  'Tengu.freeAtLast': ['shattered', 'actors.mobs.tengu.defeated'],
  'Tengu.gotcha': ['shattered', 'actors.mobs.tengu.notice_gotcha'],
  'Thief.name': ['shattered', 'actors.mobs.thief.name'],
  'Thief.desc': {
    from: ['remixed', 'Thief_Desc'],
    edits: [
      [
        'Tingkat lebih dalam dari Dungeon selalu menjadi persembunyian berbagai macam kriminal. Tidak semuanya dapat memiliki pikiran jernih di waktu yang lebih lama jauh dari sinar matahari. Dahulu, pencuri dan penjahat gila ini telah lupa siapa',
        'Lantai-lantai dungeon yang lebih dalam selalu menjadi tempat persembunyian berbagai penjahat. Tidak semuanya mampu tetap waras selama begitu lama jauh dari cahaya matahari. Sudah lama para pencuri dan bandit gila ini lupa siapa diri',
      ],
    ],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
  'Thief.stole': {
    from: ['remixed', 'Thief_Stole'],
    edits: [['%1$s mencuri %2$s dari Anda!', '{name} mencuri {item} darimu!']],
    reason: '称呼统一成 kamu、aku',
  },
  'Thief.carries': {
    from: ['remixed', 'Thief_Carries'],
    edits: [
      [
        '%1$s sedang membawa _%2$s_. Dicuri pastinya.',
        '{name} membawa _{item}_. Jelas hasil curian.',
      ],
    ],
    reason: '来源句子不通顺、重复或漏了意思，用自己的译文',
  },
  'Warlock.name': ['shattered', 'actors.mobs.warlock.name'],
  'Warlock.desc': {
    from: ['remixed', 'Warlock_Desc'],
    edits: [
      [
        'Saat minat para kurcaci berpindah dari teknik mesin ke seni batin, para penyihir muncul di kota. Mereka mulai dengan sihir elemental, tapi akan berubah',
        'Ketika minat para kurcaci beralih dari rekayasa ke ilmu gaib, para penyihir naik ke tampuk kekuasaan di kota. Mereka memulai dengan sihir elemental, tetapi segera beralih',
      ],
    ],
    reason: '来源漏了意思或直译不通（A century ago、barely）',
  },
  'Warlock.shadowBolt': {
    from: ['remixed', 'Warlock_Killed'],
    edits: [['%s membunuh Anda...', '{name} membunuhmu...']],
    reason: '称呼统一成 kamu、aku',
  },
  'Wraith.name': ['shattered', 'actors.mobs.wraith.name'],
  'Wraith.defenseVerb': ['remixed', 'Bat_Defense'],
  'Wraith.desc': {
    from: ['shattered', 'actors.mobs.wraith.desc'],
    edits: [
      [
        'perwujudan roh yang berdosa, yang mana kuburannya telah diganggu. Karena mereka adalah makhluk gaib, maka akan sangat sulit menyerangnya memakai',
        'roh pendosa pendendam yang kubur atau makamnya telah diusik. Karena berupa makhluk halus, ia sangat sulit dipukul dengan',
      ],
    ],
    reason: '来源漏了意思或直译不通（A century ago、barely）',
  },
  'Yog.name': ['shattered', 'actors.mobs.yogdzewa.name'],
  'Yog.otherName': { own: '自译，未经母语者审校' },
  'Yog.desc': {
    from: ['remixed', 'Yog_Desc'],
    edits: [
      [
        'sebuah makhluk kuat dari dunia khaos. Satu abad yang lalu, para kurcaci kuno memenangkan peperangan melawan pasukan setannya, tapi mereka tidak dapat mengalahkan dewa itu sendiri. Sebaliknya, mereka kemudian memenjarakan dewa itu di sebuah ruangan di bawah kota mereka, mereka percaya dewa itu',
        'makhluk perkasa dari alam kekacauan. Seabad lalu, para kurcaci kuno hanya dengan susah payah memenangkan perang melawan pasukan iblisnya, tetapi mereka tidak mampu membunuh sang dewa. Sebagai gantinya, mereka memenjarakannya di aula di bawah kota mereka, karena mengira ia',
      ],
    ],
    reason: '来源漏了意思或直译不通（A century ago、barely）',
  },
  'Yog.hope': ['remixed', 'Yog_Info2'],
  'RottingFist.name': ['shattered', 'actors.mobs.yogfist$rottingfist.name'],
  'BurningFist.name': {
    from: ['remixed', 'BurningFist_Name'],
    edits: [['tinjuan', 'tinju']],
    reason: 'tinjuan 是一击，不是拳头',
  },
  'Larva.name': ['shattered', 'actors.mobs.yogdzewa$larva.name'],
} satisfies TranslationSources<typeof en>;
