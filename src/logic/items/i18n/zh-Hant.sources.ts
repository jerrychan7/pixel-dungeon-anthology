// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [['您的背包滿了，沒法裝下%s', '你的背包滿了，沒法裝下{item}']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
  'Amulet.name': ['shattered', 'items.amulet.name'],
  'Ankh.name': ['shattered', 'items.ankh.name'],
  'ArmorKit.selectArmor': ['remixed', 'ArmorKit_SelectArmor'],
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [
      ['您將護甲升級包用以提升您的%s', '您將護甲改造包用以提升您的{item}'],
      ['用以提升您的', '用以升級您的'],
      ['您將', '你將'],
      ['級您', '級你'],
    ],
    reason:
      '按术语表统一称呼和写法；按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'ArmorKit.name': ['remixed', 'ArmorKit_Name'],
  'Bomb.name': ['shattered', 'items.bombs.bomb.name'],
  'DewVial.autoDrink': { own: '逐条改：原译意思反了（自译），未经母语者审校' },
  'DewVial.collected': {
    from: ['remixed', 'DewVial_Collected'],
    edits: [['您將露水收集到了露水瓶裏。', '你將一滴露珠收進了露珠瓶。']],
    reason: '按术语表统一称呼和写法',
  },
  'DewVial.full': {
    from: ['remixed', 'DewVial_Full'],
    edits: [['您的', '你的']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'DewVial.empty': {
    from: ['remixed', 'DewVial_Empty'],
    edits: [['您的', '你的']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'DewVial.name': ['remixed', 'DewVial_Name'],
  'DewVial.info': {
    from: ['remixed', 'DewVial_Info'],
    edits: [
      [
        '您可以將額外的露水裝入瓶中以供之後飲用。如果露水瓶滿了，它會在您瀕死時消耗露珠救活您。',
        '你可以把多餘的露珠存進這個小容器，留待以後飲用。露珠瓶裝滿時，在你瀕死之際會自動飲用露珠。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Dewdrop.name': ['shattered', 'items.dewdrop.name'],
  'Dewdrop.info': ['remixed', 'Dewdrop_Info'],
  'EquipableItem.unequipCursed': {
    from: ['remixed', 'EquipableItem_Unequip'],
    edits: [['您不能取下被詛咒的%s！', '你不能取下被詛咒的{item}！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': {
    from: ['remixed', 'Gold_Collect'],
    edits: [['店裏', '店裡']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Heap.mimic': {
    from: ['remixed', 'Heap_Mimic'],
    edits: [['擬型怪', '寶箱怪']],
    reason: '按术语表统一称呼和写法',
  },
  'Honeypot.name': ['shattered', 'items.honeypot.name'],
  'KindOfWeapon.equipCursed': {
    from: ['remixed', 'KindOfWeapon_EquipCursed'],
    edits: [['您不由自主地握緊了您的%s', '你的手不由自主地握緊了{item}，讓你一陣瑟縮。']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'LloydsBeacon.preventing': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
    edits: [['標!', '標！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'LloydsBeacon.creatures': ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
  'LloydsBeacon.set': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.return'],
    edits: [['設置', '設定']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'LloydsBeacon.info': {
    from: ['remixed', 'LloidsBeacon_Info'],
    edits: [
      [
        '萊德傳送信標是一個複雜的魔法裝置，可以讓您返回到過往遊經之處。',
        '時空道標是一種精巧的魔法裝置，能讓你返回曾經到過的地方。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    edits: [
      ['信標被設置在了像素地城第%d層的某處。', '\n\n信標被設置在了像素地牢第{depth}層的某處。'],
      ['設置', '設定'],
    ],
    reason: '只差引号和空白；按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'LloydsBeacon.name': ['shattered', 'items.artifacts.lloydsbeacon.name'],
  'TomeOfMastery.blinded': ['remixed', 'TomeOfMastery_Blinded'],
  'TomeOfMastery.mastery': {
    from: ['remixed', 'WndChooseWay_Message'],
    edits: [['您選', '你選']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'TomeOfMastery.decideLater': ['shattered', 'windows.wndchooseability.cancel'],
  'TomeOfMastery.name': ['remixed', 'TomeOfMastery_Name'],
  'TomeOfMastery.info': {
    from: ['remixed', 'TomeOfMastery_Info'],
    edits: [
      [', ', '，'],
      ['但您', '但你'],
      ['。 ', '。'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'TomeOfMastery.chosen': {
    from: ['remixed', 'TomeOfMastery_Choose'],
    edits: [['您選擇了%s的道路！', '你選擇了{way}的道路！']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': {
    from: ['remixed', 'Torch_Info'],
    edits: [['廳裏', '廳裡']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Weightstone.selectWeapon': ['remixed', 'Weightstone_Select'],
  'Weightstone.fast': {
    from: ['remixed', 'Weightstone_Fast'],
    edits: [['經過強化後，您的%s變得更加輕盈', '經過強化後，你的{item}變得更加輕盈']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Weightstone.accurate': {
    from: ['remixed', 'Weightstone_Accurate'],
    edits: [['經過強化後，您的%s變得更加順手', '你調整了{item}的平衡，使它的命中更高。']],
    reason: '按术语表统一称呼和写法',
  },
  'Weightstone.choice': {
    from: ['remixed', 'Weightstone_WndChoice'],
    edits: [['您希望怎樣強化這件%s?', '你希望怎樣強化這件{item}？']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': ['remixed', 'Weightstone_WndCancel'],
  'Weightstone.name': ['remixed', 'Weightstone_Name'],
  'Weightstone.info': {
    from: ['remixed', 'Weightstone_Info'],
    edits: [['令您', '令你']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Trade.buy': ['shattered', 'windows.wndtradeitem.buy'],
  'Trade.sell': ['shattered', 'windows.wndtradeitem.sell'],
  'Trade.sellOne': ['shattered', 'windows.wndtradeitem.sell_1'],
  'Trade.sellAll': ['shattered', 'windows.wndtradeitem.sell_all'],
  'Trade.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Trade.sold': {
    from: ['remixed', 'WndTradeItem_Sold'],
    edits: [['您賣出了你的%1$s，並獲得 %2$d金幣', '你賣出了你的{item}，並獲得 {price}金幣']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Trade.bought': {
    from: ['remixed', 'WndTradeItem_Bought'],
    edits: [['您購買了%1$s花費%2$d金幣', '你購買了{item}花費{price}金幣']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Trade.selectItem': ['remixed', 'Shopkeeper_Sell'],
  'Item.broken': { own: '自译，未经母语者审校' },
  'Item.goingToBreak': { own: '自译，未经母语者审校' },
  'Amulet.info': { own: '自译，未经母语者审校' },
  'Ankh.info': { own: '自译，未经母语者审校' },
  'ArmorKit.info': {
    from: ['remixed', 'ArmorKit_Info'],
    edits: [
      [' "', '「'],
      ['甲"', '甲」'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Bomb.killed': { own: '自译，未经母语者审校' },
  'Bomb.info': { own: '自译，未经母语者审校' },
  'Gold.pile': { own: '自译，未经母语者审校' },
  'Gold.one': { own: '自译，未经母语者审校' },
  'Honeypot.info': { own: '自译，未经母语者审校' },
  'TomeOfMastery.remastery': { own: '自译，未经母语者审校' },
  'TomeOfMastery.ok': { own: '自译，未经母语者审校' },
  'TomeOfMastery.maybeLater': { own: '自译，未经母语者审校' },
  'TomeOfMastery.remasteryName': { own: '自译，未经母语者审校' },
  'Trade.sale': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
