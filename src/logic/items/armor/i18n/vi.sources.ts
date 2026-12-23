// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Armor.equipCursed': {
    from: ['remixed', 'Armor_EquipCursed'],
    edits: [
      [
        'chiếc %s của bạn siết chặt quanh cơ thể bạn gây đau đớn',
        '{item} của bạn siết chặt quanh người, đau điếng',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.identify': { own: '自译，未经母语者审校' },
  'Armor.broken': { own: '自译，未经母语者审校' },
  'Armor.incompatible': {
    from: ['shattered', 'items.armor.armor.incompatible'],
    edits: [
      [
        'Sự tương tác của các loại phép thuật khác nhau đã xoá ký tự trên áo giáp này!',
        'Sự tương tác giữa các loại phép khác nhau đã xóa mất khắc ấn trên áo giáp này!',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'Armor.absorb': { own: '自译，未经母语者审校' },
  'Armor.encumberedWorn': {
    from: ['remixed', 'Armor_Info2'],
    edits: [
      [
        'Do sức mạnh không đủ, tốc độ di chuyển và kỹ năng phòng thủ của bạn bị giảm.',
        '\n\nDo không đủ sức mạnh, tốc độ di chuyển và khả năng phòng thủ của bạn bị giảm. ',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.encumberedUnworn': {
    from: ['remixed', 'Armor_Info3'],
    edits: [
      [
        'Do sức mạnh không đủ, mặc chiếc giáp này sẽ giảm tốc độ di chuyển và kỹ năng phòng thủ của bạn.',
        '\n\nDo không đủ sức mạnh, mặc bộ giáp này sẽ làm giảm tốc độ di chuyển và khả năng phòng thủ của bạn. ',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.typical': { own: '自译，未经母语者审校' },
  'Armor.tooHeavy': {
    from: ['shattered', 'items.armor.armor.probably_too_heavy'],
    edits: [['Có lẽ áo giáp này quá nặng với bạn.', 'Có lẽ bộ giáp này quá nặng đối với bạn. ']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Armor.wearing': { own: '自译，未经母语者审校' },
  'Armor.wearingCursed': { own: '自译，未经母语者审校' },
  'Armor.lurking': {
    from: ['remixed', 'Armor_Info8'],
    edits: [
      [
        'Bạn có thể cảm thấy một phép thuật ác độc tàng hình trong %s.',
        '\n\nBạn cảm thấy một thứ ma thuật hiểm ác đang ẩn trong {name}.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ClassArmor.lowHealth': ['remixed', 'ClassArmor_LowHealt'],
  'ClassArmor.notEquipped': ['shattered', 'items.armor.classarmor.not_equipped'],
  'ClassArmor.info': ['remixed', 'ClassArmor_Desc'],
  'ClothArmor.name': ['shattered', 'items.armor.clotharmor.name'],
  'ClothArmor.info': ['shattered', 'items.armor.clotharmor.desc'],
  'HuntressArmor.noEnemies': ['shattered', 'items.armor.huntressarmor.no_enemies'],
  'HuntressArmor.notHuntress': {
    from: ['remixed', 'HuntressArmor_NotHuntress'],
    edits: [
      ['Chỉ thợ săn mới có thể sử dụng giáp này!', 'Chỉ nữ thợ săn mới dùng được bộ giáp này!'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'HuntressArmor.name': {
    from: ['remixed', 'HuntressArmor_Name'],
    edits: [['áo choàng nữ săn bắn', 'áo choàng nữ thợ săn']],
    reason: '对照英文改正，未经母语者审校',
  },
  'HuntressArmor.info': {
    from: ['remixed', 'HuntressArmor_Desc'],
    edits: [
      [
        'Một thợ săn trong chiếc áo choàng này có thể tạo ra một quạt các lưỡi kiếm linh hồn. Mỗi lưỡi kiếm sẽ nhắm vào một kẻ thù duy nhất trong tầm nhìn của thợ săn, gây sát thương tùy thuộc vào vũ khí cận chiến hiện tại của cô ấy.',
        'Mặc áo choàng này, nữ thợ săn có thể tạo ra một loạt dao ma xòe hình quạt. Mỗi con dao nhắm vào một kẻ địch trong tầm nhìn, gây sát thương tùy theo vũ khí cận chiến đang trang bị.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'LeatherArmor.name': ['shattered', 'items.armor.leatherarmor.name'],
  'LeatherArmor.info': {
    from: ['shattered', 'items.armor.leatherarmor.desc'],
    edits: [
      [
        'Áo giáp được làm từ da quái vật phơi khô. Không nhẹ như áo giáp vải nhưng cung cấp sự bảo vệ tốt hơn.',
        'Áo giáp được làm từ da quái vật đã thuộc. Không nhẹ như áo giáp vải nhưng cung cấp sự bảo vệ tốt hơn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MageArmor.notMage': {
    from: ['remixed', 'MageArmor_NotMage'],
    edits: [
      ['Chỉ phù thủy mới có thể dùng áo giáp này!', 'Chỉ pháp sư mới dùng được bộ giáp này!'],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MageArmor.name': { own: '自译，未经母语者审校' },
  'MageArmor.info': { own: '自译，未经母语者审校' },
  'MailArmor.name': ['shattered', 'items.armor.mailarmor.name'],
  'MailArmor.info': ['shattered', 'items.armor.mailarmor.desc'],
  'PlateArmor.name': ['shattered', 'items.armor.platearmor.name'],
  'PlateArmor.info': ['shattered', 'items.armor.platearmor.desc'],
  'RogueArmor.fov': ['shattered', 'actors.hero.abilities.rogue.smokebomb.fov'],
  'RogueArmor.notRogue': {
    from: ['remixed', 'RogueArmor_NotRogue'],
    edits: [['Chỉ trộm mới có thể dùng giáp này!', 'Chỉ kẻ cướp mới dùng được bộ giáp này!']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RogueArmor.name': {
    from: ['remixed', 'RogueArmor_Name'],
    edits: [['trang phục trộm', 'trang phục kẻ cướp']],
    reason: '对照英文改正，未经母语者审校',
  },
  'RogueArmor.prompt': ['shattered', 'actors.hero.abilities.rogue.smokebomb.prompt'],
  'RogueArmor.info': { own: '自译，未经母语者审校' },
  'ScaleArmor.name': ['shattered', 'items.armor.scalearmor.name'],
  'ScaleArmor.info': ['shattered', 'items.armor.scalearmor.desc'],
  'WarriorArmor.notWarrior': ['remixed', 'WarriorArmor_NotWarrior'],
  'WarriorArmor.name': ['remixed', 'WarriorArmor_Name'],
  'WarriorArmor.prompt': ['shattered', 'actors.hero.abilities.warrior.heroicleap.prompt'],
  'WarriorArmor.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
