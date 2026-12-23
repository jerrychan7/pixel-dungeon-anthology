// 每条越南语译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'MeleeWeapon.intro.plain': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.upgraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.degraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.broken': { own: '自译，未经母语者审校' },
  'MeleeWeapon.damage': {
    from: ['remixed', 'MeleeWeapon_Info2a'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.typicalDamage': { own: '自译，未经母语者审校' },
  'MeleeWeapon.tooHeavy': {
    from: ['shattered', 'items.weapon.melee.meleeweapon.probably_too_heavy'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balance.fast': {
    from: ['shattered', 'items.weapon.melee.scimitar.stats_desc'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balance.slow': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.accurate': {
    from: ['shattered', 'items.weapon.melee.battleaxe.stats_desc'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balance.inaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balancedSpeed': {
    from: ['remixed', 'MeleeWeapon_Info4a'],
    edits: [['Nó đã được cân bằng để nhanh hơn.', 'Nó đã được cân chỉnh để nhanh hơn. ']],
    reason: '对照英文改正，未经母语者审校',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    edits: [
      ['Nó đã được cân bằng để tăng độ chính xác.', 'Nó đã được cân chỉnh để chính xác hơn. '],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MeleeWeapon.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MissileWeapon_Info2'],
    edits: [
      [
        'Vì thể lực không đủ, độ chính xác và tốc độ tấn công của bạn với %1$s này bị giảm.',
        '\n\nVì sức mạnh không đủ, độ chính xác và tốc độ tấn công của bạn với {name} này bị giảm.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.held': ['remixed', 'MissileWeapon_Info4'],
  'MeleeWeapon.heldCursed': { own: '自译，未经母语者审校' },
  'MeleeWeapon.lurking': { own: '自译，未经母语者审校' },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [
      [
        'Đầu rìu thép khổng lồ của chiếc rìu chiến này mang lại trọng lượng đáng kể cho mỗi cú gảy.',
        'Lưỡi rìu thép khổng lồ của chiếc rìu chiến này dồn sức nặng đáng kể vào mỗi cú bổ.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': {
    from: ['remixed', 'Dagger_Info'],
    edits: [
      [
        'Một cây khăn sắt đơn giản với tay cầm gỗ mòn.',
        'Một con dao găm sắt đơn giản với cán gỗ đã mòn nhẵn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Glaive.name': { own: '自译，未经母语者审校' },
  'Glaive.info': {
    from: ['remixed', 'Glaive_Info'],
    edits: [
      [
        'Một thanh định gồm lưỡi kiếm gắn ở cuối một thanh dài.',
        'Một món binh khí cán dài có lưỡi kiếm gắn ở đầu cán.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Knuckles.name': {
    from: ['remixed', 'Knuckles_Name'],
    edits: [['cặp đấm', 'tay gấu sắt']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Knuckles.info': {
    from: ['remixed', 'Knuckles_Info'],
    edits: [
      [
        'Một mảnh sắt được uốn cong để vừa khít quanh các ngón tay.',
        'Một miếng sắt được uốn cho vừa khít quanh các khớp ngón tay.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': {
    from: ['remixed', 'Longsword_Info'],
    edits: [
      [
        'Chiếc thanh kiếm cao vút này gây sát thương nặng nề bằng cách dồn toàn bộ trọng lượng vào mỗi nhát cắt.',
        'Lưỡi kiếm đồ sộ này gây sát thương nặng nề bằng cách dồn hết sức nặng vào mỗi nhát chém.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': ['remixed', 'Mace_Info'],
  'Quarterstaff.name': ['shattered', 'items.weapon.melee.quarterstaff.name'],
  'Quarterstaff.info': ['shattered', 'items.weapon.melee.quarterstaff.desc'],
  'ShortSword.selectWeapon': ['remixed', 'ShortSword_Select'],
  'ShortSword.reforged': {
    from: ['remixed', 'ShortSword_Reforged'],
    edits: [
      [
        'bạn đã rèn lại thanh kiếm ngắn để nâng cấp %s của bạn',
        'bạn đã rèn lại thanh kiếm ngắn để nâng cấp {item}',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'ShortSword.notBoomerang': ['remixed', 'ShortSword_NotBoomerang'],
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': {
    from: ['remixed', 'ShortSword_Info'],
    edits: [
      [
        'Nó quả thật khá ngắn, chỉ dài hơn con dao găm vài inch.',
        'Nó quả thật khá ngắn, chỉ dài hơn dao găm vài inch.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': {
    from: ['shattered', 'items.weapon.melee.spear.desc'],
    edits: [
      [
        'Một cây gậy gỗ mỏng với sắt được mài gắn vào đỉnh.',
        'Một cán gỗ mảnh có đầu bịt sắt nhọn.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sword.name': {
    from: ['shattered', 'items.weapon.melee.sword.name'],
    edits: [['thanh kiếm', 'kiếm']],
    reason: '对照英文改正，未经母语者审校',
  },
  'Sword.info': { own: '自译，未经母语者审校' },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': {
    from: ['remixed', 'WarHammer_Info'],
    edits: [
      [
        'Rất ít sinh vật có thể chịu đựng đòn đánh đập tan tành của khối chì và thép khổng lồ này, nhưng chỉ những nhà phiêu lưu mạnh nhất mới có thể sử dụng nó hiệu quả.',
        'Ít sinh vật nào chịu nổi đòn giáng nghiền nát của khối chì và thép đồ sộ này, nhưng chỉ những nhà thám hiểm mạnh nhất mới dùng nó hiệu quả được.',
      ],
    ],
    reason: '对照英文改正，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
