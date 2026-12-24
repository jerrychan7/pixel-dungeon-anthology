// 每条土耳其语出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      [
        '%s asası eline sıcak bir his veriyor. Kullanıldığında ne etkisi olabileciğini kim bile',
        '{wood} asa dokununca sıcak. Kullanılınca ne yapacağını kim ',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wand.damage': {
    from: ['remixed', 'Wand_Damage'],
    edits: [
      [
        'mesafede kullanıldığında, ortalama hasarı vuruş başı %d puandı',
        'dövüş silahı olarak kullanılınca vuruş başına ortalama {damage} puan hasar veri',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wand.weapon': {
    from: ['remixed', 'Wand_Weapon'],
    edits: [['mesafede de', 'dövüş silahı olarak']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wand.fizzles': {
    from: ['remixed', 'Wand_Fizzles'],
    edits: [['dan vızıltılar geliyor;', ' cızırdayıp sönüyor; şu an']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wand.selfTarget': {
    from: ['shattered', 'items.wands.wand.self_target'],
    edits: [['!', '']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wand.identify': { own: '自译，未经母语者审校' },
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': {
    from: ['remixed', 'Wand_Prompt'],
    edits: [['Vurulacak yönü seçin', 'Ateşlenecek yönü seç']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wand.broken': { own: '自译，未经母语者审校' },
  'Wand.unknownName': {
    from: ['remixed', 'Wand_Name'],
    edits: [['%s', '{wood}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wand.woods.holly': {
    from: ['remixed', 'Wand_Wood_Types_0'],
    edits: [['ll', 'l']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Wand.woods.yew': ['remixed', 'Wand_Wood_Types_1'],
  'Wand.woods.ebony': ['remixed', 'Wand_Wood_Types_2'],
  'Wand.woods.cherry': ['remixed', 'Wand_Wood_Types_3'],
  'Wand.woods.teak': ['remixed', 'Wand_Wood_Types_4'],
  'Wand.woods.rowan': ['remixed', 'Wand_Wood_Types_5'],
  'Wand.woods.willow': ['remixed', 'Wand_Wood_Types_6'],
  'Wand.woods.mahogany': ['remixed', 'Wand_Wood_Types_7'],
  'Wand.woods.bamboo': ['remixed', 'Wand_Wood_Types_8'],
  'Wand.woods.purpleheart': { own: '自译，未经母语者审校' },
  'Wand.woods.oak': ['remixed', 'Wand_Wood_Types_10'],
  'Wand.woods.birch': ['remixed', 'Wand_Wood_Types_11'],
  'WandOfAmok.name': {
    from: ['remixed', 'WandOfAmok_Name'],
    edits: [['Dehş', 'Cinn']],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'WandOfAmok.nothing': {
    from: ['remixed', 'WandOfAmok_Info1'],
    edits: [['Hiçbir şey olmadı.', 'hiçbir şey olmadı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfAmok.info': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.name': ['remixed', 'WandOfAvalanche_Name'],
  'WandOfAvalanche.killed': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.info': {
    from: ['remixed', 'WandOfAvalanche_Info'],
    edits: [
      [
        'bir deşarjı bir duvara (veya başka bir katı engele) çarptığında, etkilenen alandaki tüm yaratıklara zarar veren ve sersemleten bir taş çığına neden olu',
        'atışı bir duvara (veya başka bir katı engele) çarptığında taş çığı başlatır ve etkilenen alandaki tüm yaratıklara hasar verip onları felç ede',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfBlink.name': {
    from: ['remixed', 'WandOfBlink_Name'],
    edits: [['Işınlan', 'Sıçra']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfBlink.info': {
    from: ['remixed', 'WandOfBlink_Info'],
    edits: [
      [
        'ilen yöne ışınlanmanızı sağlayacaktır. Yaratıklar ve cansız engeller ışınlanmayı engelleyecekti',
        'tiğin yöne ışınlanmanı sağlar. Yaratıklar ve cansız engeller ışınlanmayı durduru',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfDisintegration.name': {
    from: ['shattered', 'items.wands.wandofdisintegration.name'],
    edits: [['parçalayıcı değnek', 'Parçalama Asası']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [
      [
        'kedici bir enerji ışını yayar. Bu enerji yolu üzerindeki tüm yaratıklara işler, ne kadar çok yaratık varsa verdiği hasar da o kadar arta',
        'luna çıkan tüm yaratıkları delip geçen yıkıcı bir enerji ışını yayar. Ne kadar çok hedefe değerse her birine o kadar çok hasar veri',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfFirebolt.name': {
    from: ['remixed', 'WandOfFirebolt_Name'],
    edits: [['şt', 'ş T']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfFirebolt.killed': { own: '自译，未经母语者审校' },
  'WandOfFirebolt.info': {
    from: ['remixed', 'WandOfFirebolt_Info'],
    edits: [
      [
        'yakıcı sihirli bir ateş patlatır. Yanabilir arazide yangın çıkartır ve dokunduğu yaratığı yakar ve hasar veri',
        'sihirli ateş püskürtür. Yanıcı zemini tutuşturur, vurduğu yaratığa hasar verip onu yaka',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfFlock.baa1': ['shattered', 'actors.mobs.npcs.sheep.baa!'],
  'WandOfFlock.baa2': ['shattered', 'actors.mobs.npcs.sheep.baa?'],
  'WandOfFlock.baa3': ['shattered', 'actors.mobs.npcs.sheep.baa.'],
  'WandOfFlock.baa4': ['shattered', 'actors.mobs.npcs.sheep.baa...'],
  'WandOfFlock.name': ['remixed', 'WandOfFlock_Name'],
  'WandOfFlock.info': { own: '自译，未经母语者审校' },
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfFlock.sheepInfo': { own: '自译，未经母语者审校' },
  'WandOfLightning.name': {
    from: ['shattered', 'items.wands.wandoflightning.name'],
    edits: [['yıldırım değneği', 'Yıldırım Asası']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfLightning.killed': {
    from: ['shattered', 'items.wands.wandoflightning.ondeath'],
    edits: [['ni kendi Yıldırım Değneğin ile öldür', ' Yıldırım Asan yüzünden öl']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfLightning.info': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.selectWand': {
    from: ['remixed', 'WandOfMagicMissile_SelectWand'],
    edits: [['mek için bir asa seçin', 'ilecek bir asa seç']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfMagicMissile.disenchanted': {
    from: ['remixed', 'WandOfMagicMissile_Desinchanted'],
    edits: [
      [
        'Büyülü Füze Asasının büyüsünü bozdun ve özünü kendi %s eşyanı yükseltmek için kullandın',
        "Sihirli Mermi Asası'nın büyüsünü bozdun ve özüyle bir eşyanı yükselttin: {item}",
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfMagicMissile.name': {
    from: ['shattered', 'items.wands.wandofmagicmissile.name'],
    edits: [['büyülü mermi değneği', 'Sihirli Mermi Asası']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfMagicMissile.killed': {
    from: ['remixed', 'WandOfMagicMissile_Info1'],
    edits: [['Füze Asanla kendini öldürdün', 'Mermi Asan yüzünden öldün..']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfMagicMissile.info': { own: '自译，未经母语者审校' },
  'WandOfPoison.name': ['remixed', 'WandOfPoison_Name'],
  'WandOfPoison.nothing': ['remixed', 'WandOfPoison_Info1'],
  'WandOfPoison.info': { own: '自译，未经母语者审校' },
  'WandOfReach.transported': {
    from: ['remixed', 'WandOfTelekinesis_YouNowHave'],
    edits: [
      [
        '%s nesnesini sihirli bir yolla çantan ışınladın',
        'Sihirle sırt çantana getirdiğin eşya: {item}',
      ],
    ],
    reason: '原译文意思错、漏译或占位接错，对照英文改正；未经母语者审校',
  },
  'WandOfReach.name': { own: '自译，未经母语者审校' },
  'WandOfReach.info': { own: '自译，未经母语者审校' },
  'WandOfRegrowth.name': {
    from: ['shattered', 'items.wands.wandofregrowth.name'],
    edits: [['yeniden büyüme değneği', 'Yeniden Büyüme Asası']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfRegrowth.nothing': ['remixed', 'WandOfRegrowth_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    edits: [
      [
        'yeni yaşam her zaman büyümeye başlar... Sonsuz döngü her zaman devam ed',
        'hep yeni bir yaşam filizlenir... Sonsuz döngü her zaman sür',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfSlowness.name': ['remixed', 'WandOfSlowness_Name'],
  'WandOfSlowness.nothing': ['remixed', 'WandOfSlowness_Info1'],
  'WandOfSlowness.info': {
    from: ['remixed', 'WandOfSlowness_Info'],
    edits: [
      [
        ' etki süresi boyunca hedeflenen yaratığın hızını yarıya indirir',
        ', etki bitene kadar bir yaratığın normal hızının yarısıyla hareket edip saldırmasına neden olur.',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfTeleportation.name': {
    from: ['remixed', 'WandOfTeleportation_Name'],
    edits: [['an', 'a']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfTeleportation.teleported': {
    from: ['remixed', 'WandOfTeleportation_Info1'],
    edits: [
      [
        '%2$s, %1$s tarafından bir yere ışınlandı',
        '{target} bir yere ışınlandı (ışınlayan: {name})',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfTeleportation_Info2'],
  'WandOfTeleportation.info': {
    from: ['remixed', 'WandOfTeleportation_Info'],
    edits: [['dan çıkan ışın hedefin', 'nın patlaması bir yaratığı istemese de bu kattak']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
