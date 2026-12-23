// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Item.packFull': {
    own: '自译，未经母语者审校',
  },
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
  'Item.broken': {
    own: '自译，未经母语者审校',
  },
  'Item.goingToBreak': {
    own: '自译，未经母语者审校',
  },
  'Amulet.name': {
    own: '自译，未经母语者审校',
  },
  'Amulet.info': {
    own: '自译，未经母语者审校',
  },
  'Ankh.name': ['shattered', 'items.ankh.name'],
  'Ankh.info': {
    own: '自译，未经母语者审校',
  },
  'ArmorKit.selectArmor': ['remixed', 'ArmorKit_SelectArmor'],
  'ArmorKit.upgraded': {
    own: '自译，未经母语者审校',
  },
  'ArmorKit.name': ['remixed', 'ArmorKit_Name'],
  'ArmorKit.info': {
    own: '自译，未经母语者审校',
  },
  'Bomb.name': ['shattered', 'items.bombs.bomb.name'],
  'Bomb.killed': {
    own: '自译，未经母语者审校',
  },
  'Bomb.info': {
    own: '自译，未经母语者审校',
  },
  'DewVial.autoDrink': {
    own: '自译，未经母语者审校',
  },
  'DewVial.collected': {
    own: '自译，未经母语者审校',
  },
  'DewVial.full': {
    own: '自译，未经母语者审校',
  },
  'DewVial.empty': {
    own: '自译，未经母语者审校',
  },
  'DewVial.name': {
    own: '自译，未经母语者审校',
  },
  'DewVial.info': {
    own: '自译，未经母语者审校',
  },
  'Dewdrop.name': ['shattered', 'items.dewdrop.name'],
  'Dewdrop.info': {
    from: ['remixed', 'Dewdrop_Info'],
    edits: [['rosa', 'kropla rosy.']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'EquipableItem.unequipCursed': {
    own: '自译，未经母语者审校',
  },
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': {
    from: ['remixed', 'Gold_Collect'],
    edits: [
      ['złoto ', 'złote monety, '],
      ['potem móc ', 'później '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Gold.pile': {
    own: '自译，未经母语者审校',
  },
  'Gold.one': {
    own: '自译，未经母语者审校',
  },
  'Heap.mimic': ['remixed', 'Heap_Mimic'],
  'Honeypot.name': ['shattered', 'items.honeypot.name'],
  'Honeypot.info': {
    own: '自译，未经母语者审校',
  },
  'KindOfWeapon.equipCursed': {
    own: '自译，未经母语者审校',
  },
  'LloydsBeacon.preventing': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
    edits: [
      ['uniemożliwia ci użycie ', 'nie pozwala użyć '],
      ['lloyda!', 'Lloyda!'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'LloydsBeacon.creatures': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
    edits: [
      ['sąsiadujących ', 'pobliskich '],
      ['ci ', 'teraz '],
      ['latarnii lloyda.', 'latarni Lloyda.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'LloydsBeacon.set': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.return'],
    edits: [
      ['pomyślnie naznaczyła ', 'wskazuje teraz '],
      [', teraz ', ', '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'LloydsBeacon.info': {
    own: '自译，未经母语者审校',
  },
  'LloydsBeacon.setAt': {
    own: '自译，未经母语者审校',
  },
  'LloydsBeacon.name': ['shattered', 'items.artifacts.lloydsbeacon.name'],
  'TomeOfMastery.blinded': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.mastery': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.decideLater': ['shattered', 'windows.wndchooseability.cancel'],
  'TomeOfMastery.remastery': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.ok': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.maybeLater': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.remasteryName': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.name': {
    from: ['remixed', 'TomeOfMastery_Name'],
    edits: [['Książka ', 'Księga ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'TomeOfMastery.info': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.chosen': {
    own: '自译，未经母语者审校',
  },
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.selectWeapon': {
    from: ['remixed', 'Weightstone_Select'],
    edits: [['zbalansowania', 'wyważenia']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Weightstone.fast': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.accurate': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.choice': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.forSpeed': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.forAccuracy': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Weightstone.name': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.info': {
    own: '自译，未经母语者审校',
  },
  'Trade.sale': {
    own: '自译，未经母语者审校',
  },
  'Trade.buy': ['shattered', 'windows.wndtradeitem.buy'],
  'Trade.sell': ['shattered', 'windows.wndtradeitem.sell'],
  'Trade.sellOne': ['shattered', 'windows.wndtradeitem.sell_1'],
  'Trade.sellAll': {
    from: ['shattered', 'windows.wndtradeitem.sell_all'],
    edits: [
      ['stos ', 'całość '],
      ['%d ', '{price} '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Trade.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Trade.sold': {
    own: '自译，未经母语者审校',
  },
  'Trade.bought': {
    own: '自译，未经母语者审校',
  },
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
} satisfies TranslationSources<typeof en>;
