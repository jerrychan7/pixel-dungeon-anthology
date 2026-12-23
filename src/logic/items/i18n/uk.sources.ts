// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Item.packFull': {
    own: '自译，未经母语者审校',
  },
  'Item.throwPrompt': {
    own: '自译，未经母语者审校',
  },
  'Item.broken': {
    own: '自译，未经母语者审校',
  },
  'Item.goingToBreak': {
    own: '自译，未经母语者审校',
  },
  'Amulet.name': ['shattered', 'items.amulet.name'],
  'Amulet.info': {
    own: '自译，未经母语者审校',
  },
  'Ankh.name': {
    own: '自译，未经母语者审校',
  },
  'Ankh.info': {
    own: '自译，未经母语者审校',
  },
  'ArmorKit.selectArmor': {
    from: ['remixed', 'ArmorKit_SelectArmor'],
    edits: [['Оберіть броню ', 'Обери обладунок ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ArmorKit.upgraded': {
    own: '自译，未经母语者审校',
  },
  'ArmorKit.name': {
    own: '自译，未经母语者审校',
  },
  'ArmorKit.info': {
    own: '自译，未经母语者审校',
  },
  'Bomb.name': {
    own: '自译，未经母语者审校',
  },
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
    from: ['remixed', 'DewVial_Name'],
    edits: [['фіал ', 'флакон ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'DewVial.info': {
    own: '自译，未经母语者审校',
  },
  'Dewdrop.name': {
    own: '自译，未经母语者审校',
  },
  'Dewdrop.info': {
    from: ['remixed', 'Dewdrop_Info'],
    edits: [['роси', 'роси.']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'EquipableItem.unequipCursed': {
    own: '自译，未经母语者审校',
  },
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': {
    from: ['remixed', 'Gold_Collect'],
    edits: [
      ['аби пізніше ', 'щоб згодом '],
      ['в торговця.', 'у крамниці.'],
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
    own: '自译，未经母语者审校',
  },
  'LloydsBeacon.creatures': {
    own: '自译，未经母语者审校',
  },
  'LloydsBeacon.set': {
    own: '自译，未经母语者审校',
  },
  'LloydsBeacon.info': {
    own: '自译，未经母语者审校',
  },
  'LloydsBeacon.setAt': {
    own: '自译，未经母语者审校',
  },
  'LloydsBeacon.name': {
    own: '自译，未经母语者审校',
  },
  'TomeOfMastery.blinded': {
    own: '自译，未经母语者审校',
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
  'TomeOfMastery.info': {
    from: ['remixed', 'TomeOfMastery_Info'],
    edits: [
      ['чому ', 'чого '],
      ["пам'ятай, на те, ", "пам'ятай: "],
      ['її ', 'її, '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'TomeOfMastery.chosen': {
    own: '自译，未经母语者审校',
  },
  'Torch.name': {
    own: '自译，未经母语者审校',
  },
  'Torch.info': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.selectWeapon': ['remixed', 'Weightstone_Select'],
  'Weightstone.fast': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.accurate': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.choice': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.name': {
    own: '自译，未经母语者审校',
  },
  'Weightstone.info': {
    own: '自译，未经母语者审校',
  },
  'Trade.sale': {
    from: ['remixed', 'WndTradeItem_Sale'],
    edits: [
      ['%1$s ', '{item} '],
      ['%2$dз', '{price} зол.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Trade.buy': {
    from: ['shattered', 'windows.wndtradeitem.buy'],
    edits: [['%d золотих', '{price} зол.']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Trade.sell': {
    from: ['shattered', 'windows.wndtradeitem.sell'],
    edits: [['%d золотих', '{price} зол.']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Trade.sellOne': {
    from: ['shattered', 'windows.wndtradeitem.sell_1'],
    edits: [['%d золотих', '{price} зол.']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Trade.sellAll': {
    own: '自译，未经母语者审校',
  },
  'Trade.cancel': {
    own: '自译，未经母语者审校',
  },
  'Trade.sold': {
    own: '自译，未经母语者审校',
  },
  'Trade.bought': {
    own: '自译，未经母语者审校',
  },
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
} satisfies TranslationSources<typeof en>;
