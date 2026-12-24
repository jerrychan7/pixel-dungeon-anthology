// 每条马来语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      [
        '%s yang nipis ini berasa hangat jika disentuh. Siapa tahu apakah kuasa disebalik kehangatan ini',
        '{wood} yang nipis ini terasa hangat apabila disentuh. Siapa tahu apa jadinya',
      ],
    ],
    reason: '介词 di 应分写',
  },
  'Wand.damage': {
    from: ['remixed', 'Wand_Damage'],
    edits: [
      [
        'Ketika tongkat sakti ini digunakan sebagai senjata melee, kerosakan puratanya ialah %d mata per',
        'Apabila tongkat sakti ini digunakan sebagai senjata jarak dekat, purata kecederaannya ialah {damage} mata bagi setiap',
      ],
    ],
    reason: 'melee 没有翻译',
  },
  'Wand.weapon': {
    from: ['remixed', 'Wand_Weapon'],
    edits: [
      [
        'gunakan tongkat sakti ini sebagai senjata melee.',
        'menggunakan tongkat sakti ini sebagai senjata jarak dekat.',
      ],
    ],
    reason: 'melee 没有翻译',
  },
  'Wand.fizzles': {
    from: ['remixed', 'Wand_Fizzles'],
    edits: [
      [
        'berdesis; berkemungkinan ia kehabisan casnya.',
        'hanya berdesis; mungkin casnya sudah habis',
      ],
    ],
    reason: '改顺',
  },
  'Wand.selfTarget': ['remixed', 'Wand_SelfTarget'],
  'Wand.identify': { own: '自译，未经母语者审校' },
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': {
    from: ['remixed', 'Wand_Prompt'],
    edits: [['untuk dizapkan', 'tembakan']],
    reason: 'dizapkan 是生造词',
  },
  'Wand.broken': { own: '自译，未经母语者审校' },
  'Wand.unknownName': {
    from: ['remixed', 'Wand_Name'],
    edits: [['%sTongkat sakti', 'tongkat sakti {wood}']],
    reason: '占位符和名词语序错',
  },
  'Wand.woods.holly': ['remixed', 'Wand_Wood_Types_0'],
  'Wand.woods.yew': ['remixed', 'Wand_Wood_Types_1'],
  'Wand.woods.ebony': ['remixed', 'Wand_Wood_Types_2'],
  'Wand.woods.cherry': ['remixed', 'Wand_Wood_Types_3'],
  'Wand.woods.teak': ['remixed', 'Wand_Wood_Types_4'],
  'Wand.woods.rowan': ['remixed', 'Wand_Wood_Types_5'],
  'Wand.woods.willow': ['remixed', 'Wand_Wood_Types_6'],
  'Wand.woods.mahogany': ['remixed', 'Wand_Wood_Types_7'],
  'Wand.woods.bamboo': ['remixed', 'Wand_Wood_Types_8'],
  'Wand.woods.purpleheart': ['remixed', 'Wand_Wood_Types_9'],
  'Wand.woods.oak': ['remixed', 'Wand_Wood_Types_10'],
  'Wand.woods.birch': ['remixed', 'Wand_Wood_Types_11'],
  'WandOfAmok.name': ['remixed', 'WandOfAmok_Name'],
  'WandOfAmok.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfAmok.info': {
    from: ['remixed', 'WandOfAmok_Info'],
    edits: [
      [
        'yang terpancar dari tongkat sakti ini akan menjadikan sasaran mengamuk dan menyerak makhluk lain secara rawak.',
        'daripada tongkat sakti ini akan membuat sasaran mengamuk dan menyerang makhluk rawak di sekitarnya.',
      ],
    ],
    reason: 'menyerak 是撒开，应为 menyerang',
  },
  'WandOfAvalanche.name': ['remixed', 'WandOfAvalanche_Name'],
  'WandOfAvalanche.killed': {
    from: ['remixed', 'WandOfAvalanche_Info1'],
    edits: [
      [
        'anda sendiri dengan Tongkat Sakti Runtuhan...',
        'sendiri dengan Tongkat Sakti Runtuhan milik anda...',
      ],
    ],
    reason: 'diri anda sendiri 重复；815 来源还写成冰弹法杖',
  },
  'WandOfAvalanche.info': {
    from: ['remixed', 'WandOfAvalanche_Info'],
    edits: [
      [
        'Ketika nyahcas dari tongkat ini mengena dinding (atau lain-lain halangan pepejal) ia menyebabkan runtuhan batu, dapat memberi kecederaan dan memegunkan semua makhluk disekitarnya.',
        'Apabila tembakan tongkat sakti ini mengena dinding (atau halangan pepejal lain), ia menyebabkan runtuhan batu yang mencederakan dan memegunkan semua makhluk dalam kawasan terjejas.',
      ],
    ],
    reason: '介词 di 应分写',
  },
  'WandOfBlink.name': ['remixed', 'WandOfBlink_Name'],
  'WandOfBlink.info': {
    from: ['remixed', 'WandOfBlink_Info'],
    edits: [
      [
        'dipindahkan ke arah pilihan serta-merta. Makhluk dan halangan kaku juga akan menghalang teleportasi ini.',
        'berteleport ke arah yang dipilih. Makhluk dan halangan tidak bernyawa akan menyekat teleportasi itu.',
      ],
    ],
    reason: '来源漏词或 melepasakan 之类错字',
  },
  'WandOfDisintegration.name': ['remixed', 'WandOfDisintegration_Name'],
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [
      [
        'tenaga pemusnahan, yang menembusi semua makhluk di laluinya. Lebih banyak sasaran kena, lebih kuat kerosakan yang dikenakan kepada mereka.',
        'sinar tenaga pemusnah yang menembusi semua makhluk di laluannya. Semakin banyak sasaran yang kena, semakin besar kecederaan pada setiap satunya.',
      ],
    ],
    reason: '来源漏词或 melepasakan 之类错字',
  },
  'WandOfFirebolt.name': ['remixed', 'WandOfFirebolt_Name'],
  'WandOfFirebolt.killed': {
    from: ['remixed', 'WandOfFirebolt_Info1'],
    edits: [
      [
        'anda sendiri dengan Tongkat Sakti Bebola Api...',
        'sendiri dengan Tongkat Sakti Bebola Api milik anda...',
      ],
    ],
    reason: 'diri anda sendiri 重复；815 来源还写成冰弹法杖',
  },
  'WandOfFirebolt.info': {
    from: ['remixed', 'WandOfFirebolt_Info'],
    edits: [
      [
        'melepasakan ledakan api magik. Ia akan membakar, dan merosakkan makhluk yang terkena tembakannya.',
        'melepaskan semburan api ajaib. Ia akan menyalakan rupa bumi yang mudah terbakar, serta mencederakan dan membakar makhluk yang terkena.',
      ],
    ],
    reason: '来源漏词或 melepasakan 之类错字',
  },
  'WandOfFlock.baa1': ['remixed', 'WandOfFlock_SheepBaa_0'],
  'WandOfFlock.baa2': ['remixed', 'WandOfFlock_SheepBaa_1'],
  'WandOfFlock.baa3': ['remixed', 'WandOfFlock_SheepBaa_2'],
  'WandOfFlock.baa4': ['remixed', 'WandOfFlock_SheepBaa_3'],
  'WandOfFlock.name': ['remixed', 'WandOfFlock_Name'],
  'WandOfFlock.info': {
    from: ['remixed', 'WandOfFlock_Info'],
    edits: [
      [
        'Satu petikan tongkat sakti ini akan memanggil sekumpulan kambing biri-biri, yang dapat',
        'Sekali libasan tongkat sakti ini memanggil sekawan kambing biri-biri ajaib, yang',
      ],
    ],
    reason: '来源漏了“魔法”“茫然反刍”',
  },
  'WandOfFlock.sheep': ['remixed', 'Sheep_Name'],
  'WandOfFlock.sheepInfo': {
    from: ['remixed', 'Sheep_Desc'],
    edits: [
      [
        'adalah kambing biri-biri magik. Magik ke? Anda tidak boleh membunuhnya. Ia kekal berada di sana sehinggalah kuasa magiknya hilang, sementara itu hanya tengok sajalah.',
        'kambing biri-biri ajaib. Apa yang ajaib sangat? Anda tidak boleh membunuhnya. Ia akan berdiri di situ sehingga lenyap secara ajaib, sambil asyik memamah biak dengan pandangan kosong.',
      ],
    ],
    reason: '来源漏了“魔法”“茫然反刍”',
  },
  'WandOfLightning.name': ['remixed', 'WandOfLightning_Name'],
  'WandOfLightning.killed': {
    from: ['remixed', 'WandOfIcebolt_Info1'],
    edits: [
      [
        'anda sendiri dengan Tongkat Sakti Bebola Ais...',
        'sendiri dengan Tongkat Sakti Kilat milik anda...',
      ],
    ],
    reason: 'diri anda sendiri 重复；815 来源还写成冰弹法杖',
  },
  'WandOfLightning.info': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.selectWand': {
    from: ['remixed', 'WandOfMagicMissile_SelectWand'],
    edits: [['ditatarkan', 'dinaik taraf']],
    reason: '升级统一叫 naik taraf',
  },
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'mengeluarkan kuasa sihir Tongkat Sakti Misil Magik dan gunakan kuasa tersebut untuk menatar %s',
        'menyahsihir Tongkat Sakti Misil Magik dan menggunakan patinya untuk menaik taraf {item}',
      ],
    ],
    reason: '来源的 magik 和改顺',
  },
  'WandOfMagicMissile.name': ['remixed', 'WandOfMagicMissile_Name'],
  'WandOfMagicMissile.killed': {
    from: ['remixed', 'WandOfMagicMissile_Info1'],
    edits: [
      [
        'anda sendiri dengan Tongkat Sakti Misi Magik...',
        'sendiri dengan Tongkat Sakti Misil Magik milik anda...',
      ],
    ],
    reason: 'diri anda sendiri 重复；815 来源还写成冰弹法杖',
  },
  'WandOfMagicMissile.info': {
    from: ['remixed', 'WandOfMagicMissile_Info'],
    edits: [
      [
        'tenaga magik asli, dapat memberikan kerosakan sederhana kepada makhluk',
        'misil tenaga sihir tulen yang memberikan kecederaan sederhana kepada',
      ],
    ],
    reason: '来源句子不通顺',
  },
  'WandOfPoison.name': ['remixed', 'WandOfPoison_Name'],
  'WandOfPoison.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfPoison.info': {
    from: ['remixed', 'WandOfPoison_Info'],
    edits: [
      [
        'Tembakan berbisa dari batang kayu terpiuh ini akan membenamkan bisa yang membawa maut kepada sasarannya. Makhluk yang terkena bisa ini akan merana kesakitan dalam tempoh yang lama sehingga kesannya hilang. Tempoh keberkesanannya meningkat jika tahap tongkat sakti ini meningkat.',
        'Letusan keji daripada sebatang kayu terpiuh ini menyaluti sasarannya dengan bisa yang membawa maut. Makhluk yang keracunan akan cedera secara berkala sehingga kesannya tamat. Tempoh kesannya bertambah mengikut tahap tongkat sakti ini.',
      ],
    ],
    reason: '来源句子不通顺',
  },
  'WandOfReach.transported': ['remixed', 'WandOfTelekinesis_YouNowHave'],
  'WandOfReach.name': { own: '自译，未经母语者审校' },
  'WandOfReach.info': { own: '自译，未经母语者审校' },
  'WandOfRegrowth.name': {
    from: ['remixed', 'WandOfRegrowth_Name'],
    edits: [['Hiudp', 'Pertumbuhan']],
    reason: '来源的 Hidup Semula 是复活，这里是重新生长',
  },
  'WandOfRegrowth.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    edits: [
      [
        '"Bila hayat sampai ke penghujungnya, kehidupan baharu akan bermula... kitaran abadi akan senantiasa keka selamanya!"',
        '"Apabila kehidupan berakhir, kehidupan baharu sentiasa mula tumbuh... Kitaran abadi itu sentiasa kekal!"',
      ],
    ],
    reason: 'keka 拼错',
  },
  'WandOfSlowness.name': ['remixed', 'WandOfSlowness_Name'],
  'WandOfSlowness.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfSlowness.info': {
    from: ['remixed', 'WandOfSlowness_Info'],
    edits: [
      [
        'yang terkena menjadi lembap pergerakannya dan kerosakan serangannya menjadi separuh dari asal sehinggalah kesannya hilang.',
        'bergerak dan menyerang pada separuh kelajuan biasanya sehingga kesannya tamat',
      ],
    ],
    reason: '攻击速度减半被译成伤害减半',
  },
  'WandOfTeleportation.name': ['remixed', 'WandOfTeleportation_Name'],
  'WandOfTeleportation.teleported': {
    from: ['remixed', 'WandOfTeleportation_Info1'],
    edits: [
      [
        '%1$s telah mengalih %2$s ke tempat lain',
        '{name} telah memindahkan {target} ke suatu tempat',
      ],
    ],
    reason: '来源句子有病句、错译或漏了意思，用自己的译文',
  },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfAmok_Info1'],
  'WandOfTeleportation.info': {
    from: ['remixed', 'WandOfTeleportation_Info'],
    edits: [
      [
        'dari tongkat sakti ini akan mengalih makhluk secara paksa ke lokasi lain secara rawak tetapi masih dalam aras yang sama.',
        'tongkat sakti ini akan memindahkan makhluk, di luar kehendaknya, ke lokasi rawak di aras semasa.',
      ],
    ],
    reason: '改顺',
  },
} satisfies TranslationSources<typeof en>;
