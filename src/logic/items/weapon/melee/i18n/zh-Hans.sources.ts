// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'MeleeWeapon.intro.plain': {
    from: ['remixed', 'MeleeWeapon_Info1a'],
    edits: [
      ['是', '是一把 '],
      ['%3$d ', ''],
    ],
    reason: '把 MeleeWeapon_Info1a、MeleeWeapon_Info1b 几段拼成整句',
  },
  'MeleeWeapon.intro.upgraded': {
    from: ['remixed', 'MeleeWeapon_Info1a'],
    edits: [
      ['是', '是一把升级过的 '],
      ['%3$d ', ''],
    ],
    reason: '把 MeleeWeapon_Info1a、MeleeWeapon_Info1c 几段拼成整句',
  },
  'MeleeWeapon.intro.degraded': {
    from: ['remixed', 'MeleeWeapon_Info1a'],
    edits: [
      ['是', '是一把负等级的 '],
      ['%3$d ', ''],
    ],
    reason: '把 MeleeWeapon_Info1a、MeleeWeapon_Info1d 几段拼成整句',
  },
  'MeleeWeapon.intro.broken': { own: '自译：三家没有这句；空格和另外三种阶数句一致' },
  'MeleeWeapon.damage': ['remixed', 'MeleeWeapon_Info2a', '\\s+'],
  'MeleeWeapon.typicalDamage': ['remixed', 'MeleeWeapon_Info2b'],
  'MeleeWeapon.tooHeavy': { own: '自译：三家没有这句英文的现成译文' },
  'MeleeWeapon.balance.fast': {
    from: ['remixed', 'MeleeWeapon_Info3a'],
    edits: [['%s', '快速']],
    reason: '把 MeleeWeapon_Info3a、MeleeWeapon_Info3b 几段拼成整句',
  },
  'MeleeWeapon.balance.slow': {
    from: ['remixed', 'MeleeWeapon_Info3a'],
    edits: [['%s', '缓慢']],
    reason: '把 MeleeWeapon_Info3a、MeleeWeapon_Info3c 几段拼成整句',
  },
  'MeleeWeapon.balance.accurate': {
    from: ['remixed', 'MeleeWeapon_Info3a'],
    edits: [['%s', '精准']],
    reason: '把 MeleeWeapon_Info3a、MeleeWeapon_Info3f 几段拼成整句',
  },
  'MeleeWeapon.balance.inaccurate': { own: '自译：三家没有这句英文的现成译文' },
  'MeleeWeapon.balance.fastAccurate': {
    from: ['remixed', 'MeleeWeapon_Info3a'],
    edits: [['%s', '快速并且精准']],
    reason:
      '把 MeleeWeapon_Info3a、MeleeWeapon_Info3b、MeleeWeapon_Info3d、MeleeWeapon_Info3f 几段拼成整句',
  },
  'MeleeWeapon.balance.fastInaccurate': {
    from: ['remixed', 'MeleeWeapon_Info3a'],
    edits: [['%s', '快速但是不太精准']],
    reason:
      '把 MeleeWeapon_Info3a、MeleeWeapon_Info3b、MeleeWeapon_Info3e、MeleeWeapon_Info3g 几段拼成整句',
  },
  'MeleeWeapon.balance.slowAccurate': {
    from: ['remixed', 'MeleeWeapon_Info3a'],
    edits: [['%s', '缓慢但是精准']],
    reason:
      '把 MeleeWeapon_Info3a、MeleeWeapon_Info3c、MeleeWeapon_Info3e、MeleeWeapon_Info3f 几段拼成整句',
  },
  'MeleeWeapon.balance.slowInaccurate': {
    from: ['remixed', 'MeleeWeapon_Info3a'],
    edits: [['%s', '缓慢并且不太精准']],
    reason:
      '把 MeleeWeapon_Info3a、MeleeWeapon_Info3c、MeleeWeapon_Info3d、MeleeWeapon_Info3g 几段拼成整句',
  },
  'MeleeWeapon.balancedSpeed': ['remixed', 'MeleeWeapon_Info4a', '\\s+'],
  'MeleeWeapon.balancedAccuracy': ['remixed', 'MeleeWeapon_Info4b', '\\s+'],
  'MeleeWeapon.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    reason: '把 MeleeWeapon_Info5 几段拼成整句',
  },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    reason: '把 MeleeWeapon_Info6a 几段拼成整句',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    reason: '把 MeleeWeapon_Info6b 几段拼成整句',
  },
  'MeleeWeapon.held': {
    from: ['remixed', 'MeleeWeapon_Info7a'],
    edits: [['%2$s', '']],
    reason: '把 MeleeWeapon_Info7a 几段拼成整句',
  },
  'MeleeWeapon.heldCursed': {
    from: ['remixed', 'MeleeWeapon_Info7a'],
    edits: [['%2$s', '，并且因为它被诅咒了，你无法将其放下']],
    reason: '把 MeleeWeapon_Info7a、MeleeWeapon_Info7b 几段拼成整句',
  },
  'MeleeWeapon.lurking': { own: '自译：三家没有这句英文的现成译文' },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': ['espd', 'items.weapon.melee.battleaxe.desc'],
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': ['espd', 'items.weapon.melee.dagger.desc'],
  'Glaive.name': ['shattered', 'items.weapon.melee.glaive.name'],
  'Glaive.info': ['espd', 'items.weapon.melee.glaive.desc'],
  'Knuckles.name': ['espd', 'items.weapon.melee.knuckles.name'],
  'Knuckles.info': {
    from: ['espd', 'items.weapon.melee.knuckles.desc'],
    edits: [['基本上就是带有钢刃的指节套', '一块打造得刚好套在指节上的铁块']],
    reason: '原译多出原版没有的钢刃',
  },
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': ['espd', 'items.weapon.melee.longsword.desc'],
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': ['espd', 'items.weapon.melee.mace.desc'],
  'Quarterstaff.name': ['shattered', 'items.weapon.melee.quarterstaff.name'],
  'Quarterstaff.info': ['shattered', 'items.weapon.melee.quarterstaff.desc'],
  'ShortSword.selectWeapon': ['espd', 'items.weapon.melee.shortsword.title'],
  'ShortSword.reforged': ['espd', 'items.weapon.melee.shortsword.reforged'],
  'ShortSword.notBoomerang': {
    from: ['remixed', 'ShortSword_NotBoomerang'],
    edits: [['力', '旋']],
    reason: '改过字',
  },
  'ShortSword.name': ['espd', 'items.weapon.melee.shortsword.name'],
  'ShortSword.info': ['espd', 'items.weapon.melee.shortsword.desc'],
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': ['shattered', 'items.weapon.melee.spear.desc'],
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'Sword.info': ['espd', 'items.weapon.melee.sword.desc'],
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': ['espd', 'items.weapon.melee.warhammer.desc'],
} satisfies TranslationSources<typeof en>;
