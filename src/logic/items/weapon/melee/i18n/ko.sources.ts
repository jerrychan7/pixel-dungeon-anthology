// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'MeleeWeapon.intro.plain': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.upgraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.degraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.broken': { own: '自译，未经母语者审校' },
  'MeleeWeapon.damage': {
    from: ['remixed', 'MeleeWeapon_Info2a'],
    reason: '只差引号和空白；按术语表统一用词',
    edits: [['데미지는', '피해는']],
  },
  'MeleeWeapon.typicalDamage': { own: '自译，未经母语者审校' },
  'MeleeWeapon.tooHeavy': {
    from: ['remixed', 'MeleeWeapon_Info2c'],
    reason: '把 MeleeWeapon_Info2c 几段拼成整句',
  },
  'MeleeWeapon.balance.fast': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slow': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.accurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.inaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balancedSpeed': {
    from: ['remixed', 'MeleeWeapon_Info4a'],
    reason: '只差引号和空白',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    reason: '只差引号和空白',
  },
  'MeleeWeapon.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['인챈트 되어 있음.', '마법이 부여되어 있음.']],
    reason: '按术语表统一用词',
  },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    reason: '把 MeleeWeapon_Info6a 几段拼成整句',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    reason: '把 MeleeWeapon_Info6b 几段拼成整句',
  },
  'MeleeWeapon.held': { own: '自译，未经母语者审校' },
  'MeleeWeapon.heldCursed': { own: '自译，未经母语者审校' },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    reason: '把 MeleeWeapon_Info7c 几段拼成整句',
  },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': ['remixed', 'BattleAxe_Info'],
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': ['remixed', 'Dagger_Info'],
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
    edits: [['업그레이드할', '강화할']],
    reason: '按术语表统一用词',
  },
  'ShortSword.reforged': {
    from: ['remixed', 'ShortSword_Reforged'],
    edits: [['%s 를 숏소드로 업그레이드 합니다', '%s을(를) 숏 소드로 강화합니다']],
    reason: '按术语表统一用词',
  },
  'ShortSword.notBoomerang': {
    from: ['remixed', 'ShortSword_NotBoomerang'],
    edits: [['업그레이드 할', '강화할']],
    reason: '按术语表统一用词',
  },
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': ['remixed', 'ShortSword_Info'],
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': ['shattered', 'items.weapon.melee.spear.desc'],
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'Sword.info': { own: '自译，未经母语者审校' },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': ['remixed', 'WarHammer_Info'],
} satisfies TranslationSources<typeof en>;
