// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Item.packFull': ['remixed', 'Item_PackFull'],
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
  'Item.broken': {
    own: '自译，未经母语者审校',
  },
  'Item.goingToBreak': {
    own: '自译，未经母语者审校',
  },
  'Amulet.name': ['shattered', 'items.amulet.name'],
  'Amulet.info': {
    from: ['remixed', 'Amulet_Info'],
    edits: [
      ['é o mais poderoso artefato conhecido', 'é o artefato mais poderoso conhecido'],
      ['é forte o suficiente', 'for forte o suficiente'],
    ],
    reason: '按术语表、上下文和原版意思改过',
  },
  'Ankh.name': ['shattered', 'items.ankh.name'],
  'Ankh.info': ['remixed', 'Ankh_Info'],
  'ArmorKit.selectArmor': ['remixed', 'ArmorKit_SelectArmor'],
  'ArmorKit.upgraded': ['remixed', 'ArmorKit_Upgraded'],
  'ArmorKit.name': ['remixed', 'ArmorKit_Name'],
  'ArmorKit.info': {
    from: ['remixed', 'ArmorKit_Info'],
    edits: [
      ['seu portador', 'ao seu portador'],
      ['de ferreiro são necessárias', 'de ferraria é necessária'],
    ],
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
  'DewVial.collected': ['remixed', 'DewVial_Collected'],
  'DewVial.full': ['remixed', 'DewVial_Full'],
  'DewVial.empty': ['remixed', 'DewVial_Empty'],
  'DewVial.name': ['remixed', 'DewVial_Name'],
  'DewVial.info': ['remixed', 'DewVial_Info'],
  'Dewdrop.name': ['shattered', 'items.dewdrop.name'],
  'Dewdrop.info': {
    from: ['remixed', 'Dewdrop_Info'],
    edits: [['cristalina.', 'de orvalho cristalina.']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'EquipableItem.unequipCursed': ['remixed', 'EquipableItem_Unequip'],
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': ['remixed', 'Gold_Collect'],
  'Gold.pile': {
    own: '自译，未经母语者审校',
  },
  'Gold.one': {
    own: '自译，未经母语者审校',
  },
  'Heap.mimic': {
    from: ['remixed', 'Heap_Mimic'],
    edits: [['uma imitação!', 'um mímico!']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Honeypot.name': ['shattered', 'items.honeypot.name'],
  'Honeypot.info': {
    own: '自译，未经母语者审校',
  },
  'KindOfWeapon.equipCursed': ['remixed', 'KindOfWeapon_EquipCursed'],
  'LloydsBeacon.preventing': ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
  'LloydsBeacon.creatures': ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
  'LloydsBeacon.set': ['shattered', 'items.artifacts.lloydsbeacon.return'],
  'LloydsBeacon.info': {
    from: ['remixed', 'LloidsBeacon_Info'],
    edits: [
      [
        'Farol Lloyd é um dispositivo mágico complicado, que lhe permite voltar a um lugar',
        'Transmissor de Lloyd é um dispositivo mágico complicado, que lhe permite voltar a um lugar em',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    reason: '只差引号和空白',
  },
  'LloydsBeacon.name': ['shattered', 'items.artifacts.lloydsbeacon.name'],
  'TomeOfMastery.blinded': ['remixed', 'TomeOfMastery_Blinded'],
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
  'TomeOfMastery.chosen': ['remixed', 'TomeOfMastery_Choose'],
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': ['remixed', 'Torch_Info'],
  'Weightstone.selectWeapon': ['remixed', 'Weightstone_Select'],
  'Weightstone.fast': ['remixed', 'Weightstone_Fast'],
  'Weightstone.accurate': ['remixed', 'Weightstone_Accurate'],
  'Weightstone.choice': ['remixed', 'Weightstone_WndChoice'],
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': {
    from: ['remixed', 'Weightstone_WndCancel'],
    reason: '更高次序仓库里同一句英文用在别的东西上，不套用',
  },
  'Weightstone.name': ['remixed', 'Weightstone_Name'],
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    edits: [['peso,', 'amolar,']],
    reason: '按术语对照表统一，顺带改错字和语法',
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
