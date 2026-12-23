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
      ['"convencer" a fazê-lo.', '"convencê-lo" a fazer isso.'],
    ],
    reason: '按术语表、上下文和原版意思改过；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Ankh.name': ['shattered', 'items.ankh.name'],
  'Ankh.info': ['remixed', 'Ankh_Info'],
  'ArmorKit.selectArmor': {
    from: ['remixed', 'ArmorKit_SelectArmor'],
    edits: [['atualizar', 'aprimorar']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [
      [
        'aplicou o kit armadura para atualizar seu %s',
        'usou o kit armadura para aprimorar este item: {item}',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [['%s amaldiçoado!', 'um item amaldiçoado: {item}!']],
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
  'Heap.mimic': {
    from: ['remixed', 'Heap_Mimic'],
    edits: [['uma imitação!', 'um mímico!']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Honeypot.name': ['shattered', 'items.honeypot.name'],
  'Honeypot.info': {
    own: '自译，未经母语者审校',
  },
  'KindOfWeapon.equipCursed': {
    from: ['remixed', 'KindOfWeapon_EquipCursed'],
    edits: [
      [
        'com a aderencia involuntária reforçando seu %s',
        'quando sua mão se fecha involuntariamente em torno deste item: {item}',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'LloydsBeacon.preventing': ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
  'LloydsBeacon.creatures': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
    edits: [['impedem', 'impede']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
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
    edits: [['%d andar da masmorra.', 'andar {depth} de Pixel Dungeon.']],
    reason: '只差引号和空白；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'LloydsBeacon.name': ['shattered', 'items.artifacts.lloydsbeacon.name'],
  'TomeOfMastery.blinded': {
    from: ['remixed', 'TomeOfMastery_Blinded'],
    edits: [['enquanto estiver cego', 'às cegas']],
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
  'TomeOfMastery.info': {
    from: ['remixed', 'TomeOfMastery_Info'],
    edits: [
      [
        'é muito grosso, mas você se sente de alguma forma, que você pode descobrir muito, lendo ele. Lembre-se',
        'não é tão grosso, mas de alguma forma você sente que pode aprender muito com ele. Lembre-se de',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'TomeOfMastery.chosen': {
    from: ['remixed', 'TomeOfMastery_Choose'],
    edits: [['o caminho do %s!', 'este caminho: {way}!']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': {
    from: ['remixed', 'Torch_Info'],
    edits: [
      [
        'no The Demon Halls, que são notórios por sua falta de iluminação ambiente.',
        'nos Salões Demoníacos, conhecidos pela péssima iluminação.',
      ],
    ],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Weightstone.selectWeapon': ['remixed', 'Weightstone_Select'],
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [['%s para torná-la mais rápida', 'este item para torná-lo mais rápido: {item}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [['%s para torná-la mais precisa', 'este item para torná-lo mais preciso: {item}']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Weightstone.choice': {
    from: ['remixed', 'Weightstone_WndChoice'],
    edits: [['gostaria de balancear a %s?', 'quer balancear este item: {item}?']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': { own: '原译文不能直接用；自译，未经母语者审校' },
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
  'Trade.cancel': { own: '原译文不能直接用；自译，未经母语者审校' },
  'Trade.sold': {
    from: ['remixed', 'WndTradeItem_Sold'],
    edits: [['seu %1$s por %2$dg', '{item} por {price}g']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Trade.bought': ['remixed', 'WndTradeItem_Bought'],
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
} satisfies TranslationSources<typeof en>;
