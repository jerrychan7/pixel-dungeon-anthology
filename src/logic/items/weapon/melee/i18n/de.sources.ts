// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'MeleeWeapon.intro.plain': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.intro.upgraded': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.intro.degraded': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.intro.broken': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.damage': {
    from: ['remixed', 'MeleeWeapon_Info2a'],
    edits: [
      [
        'typische Schaden dieser Waffe sind %d Punkte pro Treffer.',
        'durchschnittliche Schaden beträgt {damage} Punkte pro Treffer. ',
      ],
    ],
    reason: '只差引号和空白；按评审意见订正拼写、标点、语法和误译',
  },
  'MeleeWeapon.typicalDamage': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.tooHeavy': {
    from: ['remixed', 'MeleeWeapon_Info2c'],
    reason: '把 MeleeWeapon_Info2c 几段拼成整句',
  },
  'MeleeWeapon.balance.fast': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.balance.slow': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.balance.accurate': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.balance.inaccurate': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.balance.fastAccurate': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.balance.fastInaccurate': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.balance.slowAccurate': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.balance.slowInaccurate': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.balancedSpeed': {
    from: ['remixed', 'MeleeWeapon_Info4a'],
    edits: [
      [
        'Es wurde ausbalanciert um es schneller zu machen.',
        'Die Waffe wurde ausbalanciert, um schneller zu sein. ',
      ],
    ],
    reason: '只差引号和空白；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    edits: [
      [
        'Es wurde ausbalanciert um es genauer zu machen.',
        'Die Waffe wurde ausbalanciert, um genauer zu sein. ',
      ],
    ],
    reason: '只差引号和空白；按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'MeleeWeapon.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'MeleeWeapon.encumbered': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.strong': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.held': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.heldCursed': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.lurking': {
    own: '自译，未经母语者审校',
  },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [['A', 'Streita']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': {
    from: ['remixed', 'Dagger_Info'],
    edits: [['se', 'ser']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'Glaive.name': ['shattered', 'items.weapon.melee.glaive.name'],
  'Glaive.info': ['remixed', 'Glaive_Info'],
  'Knuckles.name': ['remixed', 'Knuckles_Name'],
  'Knuckles.info': ['remixed', 'Knuckles_Info'],
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': ['remixed', 'Longsword_Info'],
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': ['remixed', 'Mace_Info'],
  'Quarterstaff.name': ['shattered', 'items.weapon.melee.quarterstaff.name'],
  'Quarterstaff.info': ['shattered', 'items.weapon.melee.quarterstaff.desc'],
  'ShortSword.selectWeapon': {
    from: ['remixed', 'ShortSword_Select'],
    edits: [['fe', 'fe,']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
  'ShortSword.reforged': {
    from: ['remixed', 'ShortSword_Reforged'],
    edits: [[' um dein %s zu verbessern', ', um eine Waffe zu verbessern: {item}']],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'ShortSword.notBoomerang': ['remixed', 'ShortSword_NotBoomerang'],
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': ['remixed', 'ShortSword_Info'],
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': ['shattered', 'items.weapon.melee.spear.desc'],
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'Sword.info': {
    from: ['remixed', 'Sword_Info'],
    edits: [
      [
        'se rasiermesserscharfe Stahlklinge glänzt auf beruhigende Weise',
        ' rasiermesserscharfe Stahlklinge glänzt beruhigend',
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': ['remixed', 'WarHammer_Info'],
} satisfies TranslationSources<typeof en>;
