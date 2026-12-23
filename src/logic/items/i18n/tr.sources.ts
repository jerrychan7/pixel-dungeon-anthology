// 每条Türkçe出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [['%s için çantan dolu', 'Çantan dolu, sığmıyor: {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Item.throwPrompt': {
    from: ['shattered', 'items.item.prompt'],
    edits: [['in', '']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Item.broken': { own: '自译，未经母语者审校' },
  'Item.goingToBreak': { own: '自译，未经母语者审校' },
  'Amulet.name': {
    from: ['shattered', 'items.amulet.name'],
    edits: [["yendor'un m", "Yendor'un M"]],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Amulet.info': { own: '自译，未经母语者审校' },
  'Ankh.name': ['shattered', 'items.ankh.name'],
  'Ankh.info': { own: '自译，未经母语者审校' },
  'ArmorKit.selectArmor': {
    from: ['remixed', 'ArmorKit_SelectArmor'],
    edits: [['mek için bir zırh seçin', 'ilecek bir zırh seç']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [
      [
        "%s'ini yükseltmek için zırh kitini uyguladınız",
        'zırh kitini kullanarak bir eşyanı yükselttin: {item}',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'ArmorKit.name': ['remixed', 'ArmorKit_Name'],
  'ArmorKit.info': { own: '自译，未经母语者审校' },
  'Bomb.name': ['shattered', 'items.bombs.bomb.name'],
  'Bomb.killed': { own: '自译，未经母语者审校' },
  'Bomb.info': { own: '自译，未经母语者审校' },
  'DewVial.autoDrink': {
    from: ['remixed', 'DewVial_AutoDrink'],
    edits: [['tüm çiy damlaları tüketildi', 'çiy şişesi boşaltıldı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'DewVial.collected': {
    from: ['remixed', 'DewVial_Collected'],
    edits: [['Şişede 1 adet', 'Çiy şişene bir']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'DewVial.full': {
    from: ['remixed', 'DewVial_Full'],
    edits: [['damlası şişesi', 'şişen']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'DewVial.empty': {
    from: ['remixed', 'DewVial_Empty'],
    edits: [['damlası şişesi', 'şişen']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'DewVial.name': ['remixed', 'DewVial_Name'],
  'DewVial.info': {
    from: ['remixed', 'DewVial_Info'],
    edits: [
      [
        'ği daha sonra içmek için bu küçük kapta saklayabilirsiniz. Şişe doluysa, ölümcül bir tehlike anında çiy otomatik olarak tüketilecekt',
        'yi sonra içmek için bu minik kapta saklayabilirsin. Şişe doluysa, ölümcül tehlike anında çiy kendiliğinden tüketil',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Dewdrop.name': ['shattered', 'items.dewdrop.name'],
  'Dewdrop.info': ['remixed', 'Dewdrop_Info'],
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [['%s öğesini çıkartamıyorsun', 'eşyayı çıkaramazsın: {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': {
    from: ['remixed', 'Gold_Collect'],
    edits: [
      ['Daha sonra dükkanda harcamak için altınları', 'Sonra bir dükkânda harcamak için altın'],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Gold.pile': { own: '自译，未经母语者审校' },
  'Gold.one': { own: '自译，未经母语者审校' },
  'Heap.mimic': {
    from: ['remixed', 'Heap_Mimic'],
    edits: [['M', 'm']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Honeypot.name': ['shattered', 'items.honeypot.name'],
  'Honeypot.info': { own: '自译，未经母语者审校' },
  'KindOfWeapon.equipCursed': {
    from: ['remixed', 'KindOfWeapon_EquipCursed'],
    edits: [
      [
        "Kavrayışınız istemsizce %s'inizin etrafında sıkılaşırken irkilirsiniz",
        'Elin istemsizce eşyanın etrafında kasılınca yüzünü buruşturuyorsun: {item}',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'LloydsBeacon.preventing': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
    edits: [["sel atmosfer lloyd'un feneri", " aurası Lloyd'un feneri'"]],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'LloydsBeacon.creatures': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
    edits: [
      [
        "Komşu yaratıkların ruhsal varlığı şu anda lloyd'un feneri",
        "Yakındaki yaratıkların psişik aurası şu anda Lloyd'un feneri'",
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'LloydsBeacon.set': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.return'],
    edits: [
      [
        'şu anki konumuna ayarlandı, artık buraya istediğin zaman',
        'bulunduğun yere ayarlandı; artık istediğin zaman buraya',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'LloydsBeacon.info': {
    from: ['remixed', 'LloidsBeacon_Info'],
    edits: [
      [
        'uz bir yere geri dönmenizi sağlayan karmaşık bir sihirli cihazd',
        ' bir yere dönmeni sağlayan karmaşık bir sihirli aygıtt',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    edits: [['%d. katında bir yere kurulmu', '{depth}. katında bir yere ayarlanmı']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'LloydsBeacon.name': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.name'],
    edits: [['l', 'L']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'TomeOfMastery.blinded': {
    from: ['remixed', 'TomeOfMastery_Blinded'],
    edits: [['r', 'r haldey']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'TomeOfMastery.mastery': {
    from: ['remixed', 'WndChooseWay_Message'],
    edits: [['takip edeceksiniz', 'izleyeceksin']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'TomeOfMastery.decideLater': ['shattered', 'windows.wndchooseability.cancel'],
  'TomeOfMastery.remastery': { own: '自译，未经母语者审校' },
  'TomeOfMastery.ok': { own: '自译，未经母语者审校' },
  'TomeOfMastery.maybeLater': { own: '自译，未经母语者审校' },
  'TomeOfMastery.remasteryName': { own: '自译，未经母语者审校' },
  'TomeOfMastery.name': ['remixed', 'TomeOfMastery_Name'],
  'TomeOfMastery.info': {
    from: ['remixed', 'TomeOfMastery_Info'],
    edits: [
      [
        'o kadar kalın değil, ama bir şekilde ondan çok şey toplayabileceğinizi hissediyorsunuz. Yine de bu kitabı okumanın biraz zaman gerektirebileceğini unutmayın',
        'pek kalın değil, ama ondan çok şey öğrenebileceğini seziyorsun. Yine de bu kitabı okumanın zaman alabileceğini unutma',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'TomeOfMastery.chosen': ['remixed', 'TomeOfMastery_Choose'],
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': {
    from: ['remixed', 'Torch_Info'],
    edits: [
      [
        "Zayıf ortam aydınlatmasıyla ünlü İblis Salonları'nda vazgeçilmez bir öğedi",
        "Ortam ışığının yetersizliğiyle ünlü İblis Salonları'nda vazgeçilmez bir eşyadı",
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weightstone.selectWeapon': {
    from: ['remixed', 'Weightstone_Select'],
    edits: [['mek için bir silah seçin', 'necek bir silah seç']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [['%s daha hızlı olması için ayarlandı', 'dengelendi, artık daha hızlı: {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [['%s daha kesin olması için ayarlandı', 'dengelendi, artık daha isabetli: {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weightstone.choice': {
    from: ['remixed', 'Weightstone_WndChoice'],
    edits: [['%s nasıl dengelemek istersiniz', '{item} nasıl dengelensin']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weightstone.forSpeed': {
    from: ['remixed', 'Weightstone_WndSpeed'],
    edits: [['z', 'z için']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weightstone.forAccuracy': {
    from: ['remixed', 'Weightstone_WndAccuracy'],
    edits: [['Kesinlik', 'İsabet için']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weightstone.cancel': {
    from: ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
    edits: [['Boşver', 'Vazgeç']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weightstone.name': {
    from: ['remixed', 'Weightstone_Name'],
    edits: [['ağırlık', 'denge']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    edits: [
      [
        'Bir ağırlık taşı kullanarak yakın dövüş silahınızı dengeleyebilir, hızını veya isabet oranını artırabilirsiniz',
        'Denge taşıyla yakın dövüş silahını dengeleyip hızını veya isabetini artırabilirsin',
      ],
    ],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Trade.sale': {
    from: ['remixed', 'WndTradeItem_Sale'],
    edits: [['%1$s - %2$dg', '{item} - {price} altın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Trade.buy': {
    from: ['shattered', 'windows.wndtradeitem.buy'],
    edits: [['%dg karşılığınd', '{price} altın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Trade.sell': {
    from: ['shattered', 'windows.wndtradeitem.sell'],
    edits: [['%dg karşılığınd', '{price} altın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Trade.sellOne': {
    from: ['shattered', 'windows.wndtradeitem.sell_1'],
    edits: [['%dg karşılığınd', '{price} altın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Trade.sellAll': {
    from: ['shattered', 'windows.wndtradeitem.sell_all'],
    edits: [['%dg karşılığınd', '{price} altın']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Trade.cancel': {
    from: ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
    edits: [['Boşver', 'Vazgeç']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Trade.sold': {
    from: ['remixed', 'WndTradeItem_Sold'],
    edits: [['%2$da karşılığında %1$s eşyanızı sattınız', '{price} altına sattın: {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Trade.bought': {
    from: ['remixed', 'WndTradeItem_Bought'],
    edits: [['%2$da ile %1$s aldınız', '{price} altına aldın: {item}']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
  'Trade.selectItem': {
    from: ['remixed', 'Shopkeeper_Sell'],
    edits: [['mak için', 'ılacak']],
    reason: '对照英文通读后改正术语、后缀接参数、人称和语法；未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
