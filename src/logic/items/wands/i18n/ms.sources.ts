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
    reason: '对照英文订正并统一术语',
  },
  'Wand.damage': {
    from: ['remixed', 'Wand_Damage'],
    edits: [
      [
        'Ketika tongkat sakti ini digunakan sebagai senjata melee, kerosakan puratanya ialah %d mata per',
        'Apabila tongkat sakti ini digunakan sebagai senjata jarak dekat, purata kecederaannya ialah {damage} mata bagi setiap',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wand.weapon': {
    from: ['remixed', 'Wand_Weapon'],
    edits: [
      [
        'gunakan tongkat sakti ini sebagai senjata melee.',
        'menggunakan tongkat sakti ini sebagai senjata jarak dekat.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wand.fizzles': {
    from: ['remixed', 'Wand_Fizzles'],
    edits: [
      [
        'berdesis; berkemungkinan ia kehabisan casnya.',
        'hanya berdesis; mungkin casnya sudah habis',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'Wand.selfTarget': {
    from: ['remixed', 'Wand_SelfTarget'],
    edits: [['sasar diri anda', 'menyasarkan diri']],
    reason: '对照英文订正并统一术语',
  },
  'Wand.identify': { own: '自译，未经母语者审校' },
  'Wand.prompt': {
    from: ['remixed', 'Wand_Prompt'],
    edits: [['untuk dizapkan', 'tembakan']],
    reason: '对照英文订正并统一术语',
  },
  'Wand.broken': { own: '自译，未经母语者审校' },
  'Wand.unknownName': {
    from: ['remixed', 'Wand_Name'],
    edits: [['%sTongkat sakti', 'tongkat sakti {wood}']],
    reason: '对照英文订正并统一术语',
  },
  'Wand.woods.holly': ['remixed', 'Wand_Wood_Types_0'],
  'Wand.woods.yew': { own: '自译，未经母语者审校' },
  'Wand.woods.ebony': { own: '自译，未经母语者审校' },
  'Wand.woods.cherry': ['remixed', 'Wand_Wood_Types_3'],
  'Wand.woods.teak': ['remixed', 'Wand_Wood_Types_4'],
  'Wand.woods.rowan': ['remixed', 'Wand_Wood_Types_5'],
  'Wand.woods.willow': { own: '自译，未经母语者审校' },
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
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'WandOfAvalanche.info': {
    from: ['remixed', 'WandOfAvalanche_Info'],
    edits: [
      [
        'Ketika nyahcas dari tongkat ini mengena dinding (atau lain-lain halangan pepejal) ia menyebabkan runtuhan batu, dapat memberi kecederaan dan memegunkan semua makhluk disekitarnya.',
        'Apabila tembakan tongkat sakti ini mengena dinding (atau halangan pepejal lain), ia menyebabkan runtuhan batu yang mencederakan dan memegunkan semua makhluk dalam kawasan terjejas.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'WandOfFirebolt.info': {
    from: ['remixed', 'WandOfFirebolt_Info'],
    edits: [
      [
        'melepasakan ledakan api magik. Ia akan membakar, dan merosakkan makhluk yang terkena tembakannya.',
        'melepaskan semburan api ajaib. Ia akan menyalakan rupa bumi yang mudah terbakar, serta mencederakan dan membakar makhluk yang terkena.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WandOfFlock.baa1': { own: '自译，未经母语者审校' },
  'WandOfFlock.baa2': { own: '自译，未经母语者审校' },
  'WandOfFlock.baa3': { own: '自译，未经母语者审校' },
  'WandOfFlock.baa4': { own: '自译，未经母语者审校' },
  'WandOfFlock.name': ['remixed', 'WandOfFlock_Name'],
  'WandOfFlock.info': {
    from: ['remixed', 'WandOfFlock_Info'],
    edits: [
      [
        'Satu petikan tongkat sakti ini akan memanggil sekumpulan kambing biri-biri, yang dapat',
        'Sekali libasan tongkat sakti ini memanggil sekawan biri-biri ajaib, yang',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WandOfFlock.sheep': {
    from: ['remixed', 'Sheep_Name'],
    edits: [['kambing biri-biri', 'biri-biri']],
    reason: '对照英文订正并统一术语',
  },
  'WandOfFlock.sheepInfo': {
    from: ['remixed', 'Sheep_Desc'],
    edits: [
      [
        'adalah kambing biri-biri magik. Magik ke? Anda tidak boleh membunuhnya. Ia kekal berada di sana sehinggalah kuasa magiknya hilang, sementara itu hanya tengok sajalah.',
        'biri-biri ajaib. Apa yang ajaib sangat? Anda tidak boleh membunuhnya. Ia akan berdiri di situ sehingga lenyap secara ajaib, sambil asyik memamah biak dengan pandangan kosong.',
      ],
    ],
    reason: '对照英文订正并统一术语',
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
    reason: '对照英文订正并统一术语',
  },
  'WandOfLightning.info': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.selectWand': {
    from: ['remixed', 'WandOfMagicMissile_SelectWand'],
    edits: [['ditatarkan', 'dinaik taraf']],
    reason: '对照英文订正并统一术语',
  },
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'mengeluarkan kuasa sihir Tongkat Sakti Misil Magik dan gunakan kuasa tersebut untuk menatar %s',
        'menyahsihir Tongkat Sakti Misil Ajaib dan menggunakan patinya untuk menaik taraf {item}',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WandOfMagicMissile.name': {
    from: ['remixed', 'WandOfMagicMissile_Name'],
    edits: [['Magik', 'Ajaib']],
    reason: '对照英文订正并统一术语',
  },
  'WandOfMagicMissile.killed': {
    from: ['remixed', 'WandOfMagicMissile_Info1'],
    edits: [
      [
        'anda sendiri dengan Tongkat Sakti Misi Magik...',
        'sendiri dengan Tongkat Sakti Misil Ajaib milik anda...',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WandOfMagicMissile.info': {
    from: ['remixed', 'WandOfMagicMissile_Info'],
    edits: [
      [
        'tenaga magik asli, dapat memberikan kerosakan sederhana kepada makhluk',
        'misil tenaga sihir tulen yang memberikan kecederaan sederhana kepada',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WandOfPoison.name': {
    from: ['remixed', 'WandOfPoison_Name'],
    edits: [['Beracun', 'Racun']],
    reason: '对照英文订正并统一术语',
  },
  'WandOfPoison.nothing': ['remixed', 'WandOfPoison_Info1'],
  'WandOfPoison.info': {
    from: ['remixed', 'WandOfPoison_Info'],
    edits: [
      [
        'Tembakan berbisa dari batang kayu terpiuh ini akan membenamkan bisa yang membawa maut kepada sasarannya. Makhluk yang terkena bisa ini akan merana kesakitan dalam tempoh yang lama sehingga kesannya hilang. Tempoh keberkesanannya meningkat jika tahap tongkat sakti ini meningkat.',
        'Letusan keji daripada sebatang kayu terpiuh ini menyaluti sasarannya dengan bisa yang membawa maut. Makhluk yang keracunan akan cedera secara berkala sehingga kesannya tamat. Tempoh kesannya bertambah mengikut tahap tongkat sakti ini.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WandOfReach.transported': ['remixed', 'WandOfTelekinesis_YouNowHave'],
  'WandOfReach.name': { own: '自译，未经母语者审校' },
  'WandOfReach.info': { own: '自译，未经母语者审校' },
  'WandOfRegrowth.name': {
    from: ['remixed', 'WandOfRegrowth_Name'],
    edits: [['Hiudp Semula', 'Pertumbuhan']],
    reason: '对照英文订正并统一术语',
  },
  'WandOfRegrowth.nothing': ['remixed', 'WandOfRegrowth_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    edits: [
      [
        '"Bila hayat sampai ke penghujungnya, kehidupan baharu akan bermula... kitaran abadi akan senantiasa keka selamanya!"',
        '"Apabila kehidupan berakhir, kehidupan baharu sentiasa mula tumbuh... Kitaran abadi itu sentiasa kekal!"',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WandOfSlowness.name': {
    from: ['remixed', 'WandOfSlowness_Name'],
    edits: [['Kelembapan', 'Kelambatan']],
    reason: '对照英文订正并统一术语',
  },
  'WandOfSlowness.nothing': ['remixed', 'WandOfSlowness_Info1'],
  'WandOfSlowness.info': {
    from: ['remixed', 'WandOfSlowness_Info'],
    edits: [
      [
        'yang terkena menjadi lembap pergerakannya dan kerosakan serangannya menjadi separuh dari asal sehinggalah kesannya hilang.',
        'bergerak dan menyerang pada separuh kelajuan biasanya sehingga kesannya tamat',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
  'WandOfTeleportation.name': ['remixed', 'WandOfTeleportation_Name'],
  'WandOfTeleportation.teleported': { own: '自译，未经母语者审校' },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfTeleportation_Info2'],
  'WandOfTeleportation.info': {
    from: ['remixed', 'WandOfTeleportation_Info'],
    edits: [
      [
        'dari tongkat sakti ini akan mengalih makhluk secara paksa ke lokasi lain secara rawak tetapi masih dalam aras yang sama.',
        'tongkat sakti ini akan memindahkan makhluk, di luar kehendaknya, ke lokasi rawak di aras semasa.',
      ],
    ],
    reason: '对照英文订正并统一术语',
  },
} satisfies TranslationSources<typeof en>;
