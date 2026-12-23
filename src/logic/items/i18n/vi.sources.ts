// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Item.packFull': {
    from: ['remixed', 'Item_PackFull'],
    edits: [['Balo của bạn quá đầy để chứa %s', 'Túi của bạn quá đầy, không nhét được {item}']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Item.throwPrompt': ['shattered', 'items.item.prompt'],
  'Item.broken': { own: '自译，未经母语者审校' },
  'Item.goingToBreak': { own: '自译，未经母语者审校' },
  'Amulet.name': {
    from: ['shattered', 'items.amulet.name'],
    edits: [['tấm bùa yendor', 'Bùa Yendor']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Amulet.info': { own: '自译，未经母语者审校' },
  'Ankh.name': {
    from: ['shattered', 'items.ankh.name'],
    edits: [['ankh', 'Ankh']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Ankh.info': { own: '自译，未经母语者审校' },
  'ArmorKit.selectArmor': { own: '自译，未经母语者审校' },
  'ArmorKit.upgraded': {
    from: ['remixed', 'ArmorKit_Upgraded'],
    edits: [
      [
        'Bạn đã áp dụng bộ nâng cấp giáp để nâng cấp %s của mình',
        'bạn đã dùng bộ đồ nghề làm giáp để nâng cấp {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ArmorKit.name': {
    from: ['remixed', 'ArmorKit_Name'],
    edits: [['bộ nâng cấp giáp', 'bộ đồ nghề làm giáp']],
    reason: '对照英文改正，未经母语者审校',
  },
  'ArmorKit.info': { own: '自译，未经母语者审校' },
  'Bomb.name': ['shattered', 'items.bombs.bomb.name'],
  'Bomb.killed': { own: '自译，未经母语者审校' },
  'Bomb.info': { own: '自译，未经母语者审校' },
  'DewVial.autoDrink': ['remixed', 'DewVial_AutoDrink'],
  'DewVial.collected': ['remixed', 'DewVial_Collected'],
  'DewVial.full': {
    from: ['remixed', 'DewVial_Full'],
    edits: [['Lọ hơi sương đã đầy!', 'Lọ sương của bạn đã đầy!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'DewVial.empty': { own: '自译，未经母语者审校' },
  'DewVial.name': ['remixed', 'DewVial_Name'],
  'DewVial.info': { own: '自译，未经母语者审校' },
  'Dewdrop.name': ['shattered', 'items.dewdrop.name'],
  'Dewdrop.info': ['remixed', 'Dewdrop_Info'],
  'EquipableItem.unequipCursed': ['remixed', 'EquipableItem_Unequip'],
  'Gold.name': ['shattered', 'items.gold.name'],
  'Gold.collect': ['remixed', 'Gold_Collect'],
  'Gold.pile': { own: '自译，未经母语者审校' },
  'Gold.one': { own: '自译，未经母语者审校' },
  'Heap.mimic': {
    from: ['remixed', 'Heap_Mimic'],
    edits: [['Đây là một kẻ giả dạng!', 'Đây là quái giả dạng!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Honeypot.name': {
    from: ['shattered', 'items.honeypot.name'],
    edits: [['tổ ong', 'hũ mật ong']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Honeypot.info': { own: '自译，未经母语者审校' },
  'KindOfWeapon.equipCursed': {
    from: ['remixed', 'KindOfWeapon_EquipCursed'],
    edits: [
      [
        'bạn nhăn mặt khi nắm chặt vô thức %s của mình',
        'bạn nhăn mặt khi tay tự siết chặt lấy {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LloydsBeacon.preventing': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.preventing'],
    edits: [
      [
        'Trường phép thuật mạnh mẽ của nơi này ngăn bạn sử dụng chiếc đèn hiệu của lloyd!',
        'Luồng phép mạnh mẽ của nơi này ngăn bạn dùng đèn hiệu Lloyd!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LloydsBeacon.creatures': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.creatures'],
    edits: [
      [
        'Ý chí tỏa ra của sinh vật quanh đây không cho phép bạn dùng đèn hiệu của Iloyd vào lúc này.',
        'Hào quang tâm linh của các sinh vật quanh đây không cho phép bạn dùng đèn hiệu Lloyd lúc này.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LloydsBeacon.set': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.return'],
    edits: [
      [
        'Đèn hiệu của Iloyd được bố trí hoàn tất ở vị trí hiện tại của bạn, giờ bạn có thể quay lại đây bất cứ lúc nào.',
        'Đã đặt đèn hiệu Lloyd tại vị trí hiện tại, giờ bạn có thể quay lại đây bất cứ lúc nào.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LloydsBeacon.info': {
    from: ['remixed', 'LloidsBeacon_Info'],
    edits: [
      [
        'Đèn hiệu của Lloyd là một thiết bị phép thuật phức tạp, cho phép bạn quay lại nơi mà bạn đã từng đến.',
        'Đèn hiệu Lloyd là một thiết bị phép thuật tinh vi, cho phép bạn quay lại nơi mình từng đến.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LloydsBeacon.setAt': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.desc_set'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'LloydsBeacon.name': {
    from: ['shattered', 'items.artifacts.lloydsbeacon.name'],
    edits: [['đèn hiệu của lloyd', 'đèn hiệu Lloyd']],
    reason: '对照英文改正，未经母语者审校',
  },
  'TomeOfMastery.blinded': ['remixed', 'TomeOfMastery_Blinded'],
  'TomeOfMastery.mastery': { own: '自译，未经母语者审校' },
  'TomeOfMastery.decideLater': ['shattered', 'windows.wndchooseability.cancel'],
  'TomeOfMastery.remastery': { own: '自译，未经母语者审校' },
  'TomeOfMastery.ok': { own: '自译，未经母语者审校' },
  'TomeOfMastery.maybeLater': { own: '自译，未经母语者审校' },
  'TomeOfMastery.remasteryName': { own: '自译，未经母语者审校' },
  'TomeOfMastery.name': {
    from: ['remixed', 'TomeOfMastery_Name'],
    edits: [['Cuốn sách thành thạo', 'Sách Tinh thông']],
    reason: '对照英文改正，未经母语者审校',
  },
  'TomeOfMastery.info': ['remixed', 'TomeOfMastery_Info'],
  'TomeOfMastery.chosen': { own: '自译，未经母语者审校' },
  'Torch.name': ['shattered', 'items.torch.name'],
  'Torch.info': {
    from: ['remixed', 'Torch_Info'],
    edits: [
      [
        'Đây là một vật phẩm không thể thiếu trong Các Điện Thần Quỷ, những nơi nổi tiếng với ánh sáng môi trường kém.',
        'Vật không thể thiếu ở Điện Quỷ, nơi nổi tiếng vì ánh sáng tù mù.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Weightstone.selectWeapon': ['remixed', 'Weightstone_Select'],
  'Weightstone.fast': ['remixed', 'Weightstone_Fast'],
  'Weightstone.accurate': ['remixed', 'Weightstone_Accurate'],
  'Weightstone.choice': {
    from: ['remixed', 'Weightstone_WndChoice'],
    edits: [['Bạn muốn cân bằng %s như thế nào?', 'Bạn muốn cân chỉnh {item} thế nào?']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Weightstone.forSpeed': ['remixed', 'Weightstone_WndSpeed'],
  'Weightstone.forAccuracy': ['remixed', 'Weightstone_WndAccuracy'],
  'Weightstone.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Weightstone.name': ['remixed', 'Weightstone_Name'],
  'Weightstone.info': ['remixed', 'Weightstone_Info'],
  'Trade.sale': {
    from: ['remixed', 'WndTradeItem_Sale'],
    edits: [['BÁN: %1$s - %2$dg', 'BÁN: {item} - {price} vàng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Trade.buy': {
    from: ['shattered', 'windows.wndtradeitem.buy'],
    edits: [['Mua với giá %dv', 'Mua với giá {price} vàng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Trade.sell': {
    from: ['shattered', 'windows.wndtradeitem.sell'],
    edits: [['Bán với giá %dv', 'Bán với giá {price} vàng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Trade.sellOne': {
    from: ['shattered', 'windows.wndtradeitem.sell_1'],
    edits: [['Bán 1 cái với giá %dv', 'Bán 1 cái: {price} vàng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Trade.sellAll': {
    from: ['shattered', 'windows.wndtradeitem.sell_all'],
    edits: [['Bán tất cả với giá %dv', 'Bán hết: {price} vàng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Trade.cancel': ['shattered', 'items.stones.stoneofaugmentation$wndaugment.cancel'],
  'Trade.sold': { own: '自译，未经母语者审校' },
  'Trade.bought': {
    from: ['remixed', 'WndTradeItem_Bought'],
    edits: [['Bạn đã mua %1$s với %2$dg', 'Bạn đã mua {item} với giá {price} vàng']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Trade.selectItem': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
