// 每条印尼语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      [
        'tipis %s ini hangat saat disentuh. siapa yang tahu apa yang akan dilakukan ketika digunakan?',
        '{wood} yang tipis ini terasa hangat saat disentuh. Siapa tahu apa jadinya jika dipakai?',
      ],
    ],
    reason: '法杖说明和占位符语序订正',
  },
  'Wand.damage': {
    from: ['remixed', 'Wand_Damage'],
    edits: [
      [
        'digunakan sebagai senjata jarak dekat, kerusakan rata-ratanya adalah %d poin per hit.',
        'dipakai sebagai senjata jarak dekat, kerusakan rata-ratanya {damage} poin per pukulan.',
      ],
    ],
    reason: '法杖说明和占位符语序订正',
  },
  'Wand.weapon': {
    from: ['remixed', 'Wand_Weapon'],
    edits: [
      ['Anda Dapat Menggunakan Tongkat Ini Sebagai', 'Kamu bisa memakai tongkat ini sebagai'],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Wand.fizzles': {
    from: ['remixed', 'Wand_Fizzles'],
    edits: [
      [
        'Tongkat anda berdesis; mungkin untuk sekarang kehabisan cas',
        'tongkatmu hanya berdesis; sepertinya muatannya habis',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'Wand.selfTarget': {
    from: ['shattered', 'actors.hero.abilities.armorability.self_target'],
    edits: [['dapat menargetkan diri sendiri!', 'bisa membidik dirimu sendiri']],
    reason: '法杖说明和占位符语序订正',
  },
  'Wand.identify': { own: '自译，未经母语者审校' },
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': {
    from: ['remixed', 'Wand_Prompt'],
    edits: [['untuk menembak', 'tembakan']],
    reason: '法杖说明和占位符语序订正',
  },
  'Wand.broken': { own: '自译，未经母语者审校' },
  'Wand.unknownName': {
    from: ['remixed', 'Wand_Name'],
    edits: [['%s Tongkat', 'tongkat {wood}']],
    reason: '法杖说明和占位符语序订正',
  },
  'Wand.woods.holly': ['remixed', 'Wand_Wood_Types_0'],
  'Wand.woods.yew': ['remixed', 'Wand_Wood_Types_1'],
  'Wand.woods.ebony': ['remixed', 'Wand_Wood_Types_2'],
  'Wand.woods.cherry': ['remixed', 'Wand_Wood_Types_3'],
  'Wand.woods.teak': {
    from: ['remixed', 'Wand_Wood_Types_4'],
    edits: [['kayu jati', 'jati']],
    reason: '法杖说明和占位符语序订正',
  },
  'Wand.woods.rowan': ['remixed', 'Wand_Wood_Types_5'],
  'Wand.woods.willow': {
    from: ['remixed', 'Wand_Wood_Types_6'],
    edits: [['willow', 'dedalu']],
    reason: '法杖说明和占位符语序订正',
  },
  'Wand.woods.mahogany': ['remixed', 'Wand_Wood_Types_7'],
  'Wand.woods.bamboo': ['remixed', 'Wand_Wood_Types_8'],
  'Wand.woods.purpleheart': {
    from: ['remixed', 'Wand_Wood_Types_9'],
    edits: [['hati ungu', 'purpleheart']],
    reason: '法杖说明和占位符语序订正',
  },
  'Wand.woods.oak': ['remixed', 'Wand_Wood_Types_10'],
  'Wand.woods.birch': ['remixed', 'Wand_Wood_Types_11'],
  'WandOfAmok.name': ['remixed', 'WandOfAmok_Name'],
  'WandOfAmok.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfAmok.info': {
    from: ['remixed', 'WandOfAmok_Info'],
    edits: [['akan membuat target mengamuk,', 'membuat sasarannya mengamuk dan']],
    reason: '法杖说明和占位符语序订正',
  },
  'WandOfAvalanche.name': ['remixed', 'WandOfAvalanche_Name'],
  'WandOfAvalanche.killed': {
    from: ['shattered', 'items.wands.wandoflightning.ondeath'],
    edits: [
      [
        'Kau bunuh diri dengan Tongkat Sihir Petir milikmu sendiri...',
        'Kamu membunuh dirimu sendiri dengan Tongkat Longsor milikmu...',
      ],
    ],
    reason: '称呼统一成 kamu；法杖统一叫 tongkat',
  },
  'WandOfAvalanche.info': {
    from: ['remixed', 'WandOfAvalanche_Info'],
    edits: [
      [
        'Ketika pelepasan tongkat ini mengenai dinding (atau rintangan padat lainnya) itu menyebabkan longsoran batu, merusak dan membuat semua makhluk di area yang terkena dampak stun.',
        'Saat lecutan tongkat ini mengenai dinding (atau rintangan padat lain), terjadi longsoran batu yang melukai dan melumpuhkan sesaat semua makhluk di area yang terkena.',
      ],
    ],
    reason: '法杖说明和占位符语序订正',
  },
  'WandOfBlink.name': {
    from: ['remixed', 'WandOfBlink_Name'],
    edits: [['tongkat teleportasi', 'Tongkat Kedip']],
    reason: '来源名和传送法杖重名',
  },
  'WandOfBlink.info': {
    from: ['remixed', 'WandOfBlink_Info'],
    edits: [
      [
        'akan memungkinkan Anda untuk berteleportasi ke arah yang dipilih makhluk dan benda mati yang terhalang akan memblokir teleportasi.',
        'memungkinkanmu berteleportasi ke arah yang dipilih. Makhluk dan penghalang berupa benda mati akan menahan teleportasi itu.',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'WandOfDisintegration.name': {
    from: ['remixed', 'WandOfDisintegration_Name'],
    edits: [['Kehacuran', 'Penghancur']],
    reason: '来源的 Kehacuran 是“毁灭”这个状态，法杖名按破碎版的 penghancur',
  },
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [
      [
        'penghancur, yang menembus semua makhluk di jalannya. Semakin banyak target yang terkena, semakin banyak kerusakan yang ditimbulkannya pada masing-masing dari mereka.',
        'penghancur yang menembus semua makhluk di jalurnya. Makin banyak sasaran yang kena, makin besar kerusakan pada masing-masing.',
      ],
    ],
    reason: '法杖说明直译不通',
  },
  'WandOfFirebolt.name': ['remixed', 'WandOfFirebolt_Name'],
  'WandOfFirebolt.killed': {
    from: ['shattered', 'items.wands.wandoflightning.ondeath'],
    edits: [
      [
        'Kau bunuh diri dengan Tongkat Sihir Petir milikmu sendiri...',
        'Kamu membunuh dirimu sendiri dengan Tongkat Api milikmu...',
      ],
    ],
    reason: '称呼统一成 kamu；法杖统一叫 tongkat',
  },
  'WandOfFirebolt.info': {
    from: ['remixed', 'WandOfFirebolt_Info'],
    edits: [
      [
        'sihir ini melepaskan semburan api magis. Ini akan menyalakan medan yang mudah terbakar, dan akan merusak',
        'ini melepaskan semburan api sihir. Ia menyulut medan yang mudah terbakar, serta melukai',
      ],
    ],
    reason: '法杖统一叫 tongkat',
  },
  'WandOfFlock.baa1': ['shattered', 'actors.mobs.npcs.sheep.baa!'],
  'WandOfFlock.baa2': ['shattered', 'actors.mobs.npcs.sheep.baa?'],
  'WandOfFlock.baa3': ['shattered', 'actors.mobs.npcs.sheep.baa.'],
  'WandOfFlock.baa4': ['shattered', 'actors.mobs.npcs.sheep.baa...'],
  'WandOfFlock.name': {
    from: ['remixed', 'WandOfFlock_Name'],
    edits: [['kawanan', 'Kawanan']],
    reason: '大小写、标点照英文',
  },
  'WandOfFlock.info': {
    from: ['remixed', 'WandOfFlock_Info'],
    edits: [
      [
        'Jentikan tongkat ini memanggil sekawanan domba ajaib menciptakan hambatan sementara yang tidak dapat',
        'Sekali kibasan tongkat ini memanggil sekawanan domba sihir, yang menjadi rintangan sementara yang tak bisa',
      ],
    ],
    reason: '法杖说明直译不通',
  },
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfFlock.sheepInfo': {
    from: ['shattered', 'actors.mobs.npcs.sheep.desc'],
    edits: [
      [
        'adalah domba ajaib. Apa yang membuat mereka ajaib? Kamu tak bisa membunuhnya. Mereka akan diam di sana sampai menghilang secara ajaib dengan sendirinya, selagi mengunyah rumput',
        'domba sihir. Apa ajaibnya? Kamu tidak bisa membunuhnya. Ia akan berdiri di sana sampai lenyap secara ajaib, sambil terus memamah biak',
      ],
    ],
    reason: '法杖说明直译不通',
  },
  'WandOfLightning.name': {
    from: ['remixed', 'WandOfLightning_Name'],
    edits: [['tongkat petir', 'Tongkat Petir']],
    reason: '大小写、标点照英文',
  },
  'WandOfLightning.killed': {
    from: ['shattered', 'items.wands.wandoflightning.ondeath'],
    edits: [
      [
        'Kau bunuh diri dengan Tongkat Sihir Petir milikmu sendiri...',
        'Kamu membunuh dirimu sendiri dengan Tongkat Petir milikmu...',
      ],
    ],
    reason: '称呼统一成 kamu；法杖统一叫 tongkat',
  },
  'WandOfLightning.info': {
    from: ['remixed', 'WandOfLightning_Info'],
    edits: [
      [
        'yang mematikan, yang akan memberikan kerusakan pada beberapa makhluk yang berdiri berdekatan satu sama lain.',
        'mematikan yang melukai beberapa makhluk yang berdiri berdekatan.',
      ],
    ],
    reason: '法杖说明直译不通',
  },
  'WandOfMagicMissile.selectWand': {
    from: ['remixed', 'WandOfMagicMissile_SelectWand'],
    edits: [['pilih tongkat untuk di tingkatkan', 'Pilih tongkat untuk ditingkatkan']],
    reason: '大小写、标点照英文',
  },
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'Anda mengnonsihirkan Tongkat Sihir Rudal dan menggunakan esensinya untuk meningkatkan %s',
        'kamu melucuti sihir Tongkat Misil Sihir dan memakai sarinya untuk meningkatkan {item} milikmu',
      ],
    ],
    reason: '称呼统一成 kamu、aku；法杖统一叫 tongkat',
  },
  'WandOfMagicMissile.name': {
    from: ['shattered', 'items.wands.wandofmagicmissile.name'],
    edits: [['tongkat sihir misil magis', 'Tongkat Misil Sihir']],
    reason: '法杖统一叫 tongkat',
  },
  'WandOfMagicMissile.killed': {
    from: ['remixed', 'WandOfMagicMissile_Info1'],
    edits: [
      [
        'Anda membunuh diri sendiri dengan Rudal Tongkat Sihir Anda sendiri...',
        'Kamu membunuh dirimu sendiri dengan Tongkat Misil Sihir milikmu...',
      ],
    ],
    reason: '称呼统一成 kamu、aku；法杖统一叫 tongkat',
  },
  'WandOfMagicMissile.info': {
    from: ['remixed', 'WandOfMagicMissile_Info'],
    edits: [
      [
        'rudal energi magis murni, memberikan kerusakan sedang pada target.',
        'misil energi sihir murni yang menimbulkan kerusakan sedang pada sasaran.',
      ],
    ],
    reason: '法杖说明直译不通',
  },
  'WandOfPoison.name': ['remixed', 'WandOfPoison_Name'],
  'WandOfPoison.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfPoison.info': {
    from: ['remixed', 'WandOfPoison_Info'],
    edits: [
      [
        'Ledakan keji dari potongan kayu yang bengkok ini akan melapisi targetnya dengan racun yang mematikan. Makhluk yang diracuni akan mengalami kerusakan berkala sampai efeknya berakhir. Durasi efeknya meningkat seiring dengan',
        'Semburan keji dari sepotong kayu bengkok ini melumuri sasarannya dengan bisa mematikan. Makhluk yang keracunan akan terluka secara berkala sampai efeknya berakhir. Lama efeknya bertambah sesuai',
      ],
    ],
    reason: '法杖说明直译不通',
  },
  'WandOfReach.transported': {
    from: ['remixed', 'WandOfTelekinesis_YouNowHave'],
    edits: [
      [
        'Anda telah secara ajaib memindahkan %s ke dalam ransel Anda',
        'Secara ajaib kamu memindahkan {item} ke dalam tas punggungmu',
      ],
    ],
    reason: '称呼统一成 kamu、aku',
  },
  'WandOfReach.name': { own: '自译，未经母语者审校' },
  'WandOfReach.info': {
    from: ['remixed', 'WandOfTelekinesis_Info'],
    edits: [
      [
        'Gelombang kekuatan sihir dari tongkat ini akan mempengaruhi semua sel dalam perjalanannya memicu jebakan, menginjak-injak tumbuhan tinggi, membuka pintu tertutup dan menutup pintu terbuka. Mereka juga mendorong monster kembali.',
        'Tongkat serbaguna ini bisa dipakai untuk meraih benda dari jauh dan bertukar tempat dengan musuh. Gelombang daya sihirnya memengaruhi semua petak yang dilaluinya: memicu jebakan, menginjak rata tumbuhan tinggi, membuka pintu yang tertutup, dan menutup pintu yang terbuka.',
      ],
    ],
    reason: '英文词改成全书统一的印尼语叫法',
  },
  'WandOfRegrowth.name': {
    from: ['remixed', 'WandOfRegrowth_Name'],
    edits: [['Pertumbuhan Kembali', 'Pertumbuhan']],
    reason: '法杖说明直译不通',
  },
  'WandOfRegrowth.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    edits: [
      [
        '"Ketika kehidupan berhenti, kehidupan baru selalu mulai tumbuh ... Siklus abadi selalu tetap!"',
        '"Saat kehidupan berakhir, kehidupan baru selalu mulai tumbuh... Siklus abadi itu selalu bertahan!"',
      ],
    ],
    reason: '法杖说明直译不通',
  },
  'WandOfSlowness.name': {
    from: ['remixed', 'WandOfSlowness_Name'],
    edits: [['Kelambatan', 'Pelambat']],
    reason: '法杖说明直译不通',
  },
  'WandOfSlowness.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfSlowness.info': {
    from: ['remixed', 'WandOfSlowness_Info'],
    edits: [['akan menyebabkan', 'membuat']],
    reason: '法杖说明直译不通',
  },
  'WandOfTeleportation.name': {
    from: ['remixed', 'WandOfTeleportation_Name'],
    edits: [['tongkat teleportasi', 'Tongkat Teleportasi']],
    reason: '大小写、标点照英文',
  },
  'WandOfTeleportation.teleported': {
    from: ['remixed', 'WandOfTeleportation_Info1'],
    edits: [['%1$s teleportasi %2$s', '{name} memindahkan {target}']],
    reason: '法杖说明直译不通',
  },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfTeleportation.info': {
    from: ['remixed', 'WandOfTeleportation_Info'],
    edits: [
      [
        'Ledakan dari tongkat ini akan memindahkan makhluk di luar kehendaknya ke tempat acak pada level saat',
        'Semburan tongkat ini memindahkan makhluk, di luar kemauannya, ke tempat acak di lantai',
      ],
    ],
    reason: '地城层叫 lantai，角色和物品的等级叫 level',
  },
} satisfies TranslationSources<typeof en>;
