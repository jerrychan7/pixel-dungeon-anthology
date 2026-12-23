// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [['esta demasiado llena para %s', 'está demasiado llena para {item}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
  'Item.broken': {
    own: '自译，未经母语者审校',
  },
  'Item.goingToBreak': {
    own: '自译，未经母语者审校',
  },
  'Amulet.name': ['shattered', 'items.amulet.name'],
  'Amulet.info': ['remixed', 'Amulet_Info'],
  'Ankh.name': ['shattered', 'items.ankh.name'],
  'Ankh.info': {
    from: ['remixed', 'Ankh_Info'],
    edits: [['artículos', 'objetos']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'ArmorKit.selectArmor': ['remixed', 'ArmorKit_SelectArmor'],
  'ArmorKit.upgraded': ['remixed', 'ArmorKit_Upgraded'],
  'ArmorKit.name': ['remixed', 'ArmorKit_Name'],
  'ArmorKit.info': {
    from: ['remixed', 'ArmorKit_Info'],
    edits: [['del héroe', 'del portador']],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Bomb.name': ['shattered', 'items.bombs.bomb.name'],
  'Bomb.killed': {
    own: '自译，未经母语者审校',
  },
  'Bomb.info': {
    own: '自译，未经母语者审校',
  },
  'DewVial.autoDrink': ['remixed', 'DewVial_AutoDrink'],
  'DewVial.collected': {
    from: ['remixed', 'DewVial_Collected'],
    edits: [['frasco.', 'frasco de rocío.']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'DewVial.full': ['remixed', 'DewVial_Full'],
  'DewVial.empty': ['remixed', 'DewVial_Empty'],
  'DewVial.name': ['remixed', 'DewVial_Name'],
  'DewVial.info': {
    from: ['remixed', 'DewVial_Info'],
    edits: [['automaticamente.', 'automáticamente.']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Dewdrop.name': ['shattered', 'items.dewdrop.name'],
  'Dewdrop.info': ['remixed', 'Dewdrop_Info'],
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [['%s maldito!', 'un objeto maldito: {item}!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': ['remixed', 'Gold_Collect'],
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
  'KindOfWeapon.equipCursed': ['remixed', 'KindOfWeapon_EquipCursed'],
  'LloydsBeacon.preventing': ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
  'LloydsBeacon.creatures': ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
  'LloydsBeacon.set': ['shattered', 'items.artifacts.lloydsbeacon.return'],
  'LloydsBeacon.info': ['remixed', 'LloidsBeacon_Info'],
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    edits: [['del nivel', 'del piso']],
    reason: '只差引号和空白',
  },
  'LloydsBeacon.name': ['shattered', 'items.artifacts.lloydsbeacon.name'],
  'TomeOfMastery.blinded': {
    from: ['remixed', 'TomeOfMastery_Blinded'],
    edits: [['mientras estás cegado.', 'a ciegas.']],
    reason: '按核对意见订正：不写死主角性别，订正误译、漏句和用词',
  },
  'TomeOfMastery.mastery': ['remixed', 'WndChooseWay_Message'],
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
  'TomeOfMastery.name': ['remixed', 'TomeOfMastery_Name'],
  'TomeOfMastery.info': ['remixed', 'TomeOfMastery_Info'],
  'TomeOfMastery.chosen': {
    from: ['remixed', 'TomeOfMastery_Choose'],
    edits: [['el camino del %s!', 'este camino: {way}!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': ['remixed', 'Torch_Info'],
  'Weightstone.selectWeapon': ['remixed', 'Weightstone_Select'],
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [
      ['%s para hacerla mas', '{item} para hacerla más'],
      ['hacerla más rápida', 'ganar velocidad'],
    ],
    reason:
      '按术语对照表、对照英文核对意思，改错译、错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [
      ['%s para hacerla mas', '{item} para hacerla más'],
      ['hacerla más certera', 'ganar puntería'],
    ],
    reason:
      '按术语对照表、对照英文核对意思，改错译、错字和语法；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Weightstone.choice': ['remixed', 'Weightstone_WndChoice'],
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': ['remixed', 'Weightstone_WndCancel'],
  'Weightstone.name': ['remixed', 'Weightstone_Name'],
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    reason: '只差引号和空白',
  },
  'Trade.sale': {
    own: '自译，未经母语者审校',
  },
  'Trade.buy': ['shattered', 'windows.wndtradeitem.buy'],
  'Trade.sell': ['shattered', 'windows.wndtradeitem.sell'],
  'Trade.sellOne': ['shattered', 'windows.wndtradeitem.sell_1'],
  'Trade.sellAll': ['shattered', 'windows.wndtradeitem.sell_all'],
  'Trade.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Trade.sold': ['remixed', 'WndTradeItem_Sold'],
  'Trade.bought': ['remixed', 'WndTradeItem_Bought'],
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
} satisfies TranslationSources<typeof en>;
