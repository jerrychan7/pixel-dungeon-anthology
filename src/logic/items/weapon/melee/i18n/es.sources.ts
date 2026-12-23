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
    edits: [['%d puntos por golpe', '{damage} puntos por golpe.']],
    reason: '只差引号和空白；按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'MeleeWeapon.typicalDamage': {
    from: ['remixed', 'MeleeWeapon_Info2b'],
    reason: '把 MeleeWeapon_Info2b 几段拼成整句',
  },
  'MeleeWeapon.tooHeavy': {
    from: ['remixed', 'MeleeWeapon_Info2c'],
    edits: [['este', 'esta']],
    reason:
      '把 MeleeWeapon_Info2c 几段拼成整句；按术语对照表、对照英文核对意思，改错译、错字和语法',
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
    reason: '只差引号和空白',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    reason: '只差引号和空白',
  },
  'MeleeWeapon.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'MeleeWeapon.encumbered': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [['con %s ha aumentado.', 'aumenta con esta arma: {name}.']],
    reason:
      '把 MeleeWeapon_Info6b 几段拼成整句；按术语对照表、对照英文核对意思，改错译、错字和语法',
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
    edits: [
      [
        'metal de este hacha de batalla añade fuerza considerable en',
        'acero de esta hacha de combate añade una fuerza considerable a',
      ],
    ],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': ['remixed', 'Dagger_Info'],
  'Glaive.name': ['shattered', 'items.weapon.melee.glaive.name'],
  'Glaive.info': ['remixed', 'Glaive_Info'],
  'Knuckles.name': ['remixed', 'Knuckles_Name'],
  'Knuckles.info': ['remixed', 'Knuckles_Info'],
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': {
    from: ['remixed', 'Longsword_Info'],
    reason: '只差引号和空白',
  },
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': {
    from: ['remixed', 'Mace_Info'],
    edits: [['este', 'esta']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Quarterstaff.name': {
    from: ['shattered', 'items.weapon.melee.quarterstaff.name'],
    edits: [['lanza larga', 'bastón']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'Quarterstaff.info': {
    from: ['shattered', 'items.weapon.melee.quarterstaff.desc'],
    edits: [['reforzadas', 'reforzados']],
    reason: '按术语对照表、对照英文核对意思，改错译、错字和语法',
  },
  'ShortSword.selectWeapon': ['remixed', 'ShortSword_Select'],
  'ShortSword.reforged': ['remixed', 'ShortSword_Reforged'],
  'ShortSword.notBoomerang': {
    from: ['remixed', 'ShortSword_NotBoomerang'],
    edits: [['boomerang', 'búmeran']],
    reason: '按术语对照表统一，顺带改错字和语法',
  },
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': ['remixed', 'ShortSword_Info'],
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': ['shattered', 'items.weapon.melee.spear.desc'],
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'Sword.info': {
    from: ['remixed', 'Sword_Info'],
    edits: [],
    reason: '只整理了引号和首尾空格',
  },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': {
    from: ['remixed', 'WarHammer_Info'],
    reason: '只差引号和空白',
  },
} satisfies TranslationSources<typeof en>;
