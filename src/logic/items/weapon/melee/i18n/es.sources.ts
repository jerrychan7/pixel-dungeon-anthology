// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'MeleeWeapon.intro.plain': {
    own: '由 remixed 的 MeleeWeapon_Info1a、MeleeWeapon_Info1b 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.intro.upgraded': {
    own: '由 remixed 的 MeleeWeapon_Info1a、MeleeWeapon_Info1c 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.intro.degraded': {
    own: '由 remixed 的 MeleeWeapon_Info1a、MeleeWeapon_Info1d 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.damage': {
    own: '取自 remixed:MeleeWeapon_Info2a，按安卓字符串的规则处理了引号、空白或占位',
  },
  'MeleeWeapon.typicalDamage': { own: '由 remixed 的 MeleeWeapon_Info2b 拼成整句；句末补一个空格' },
  'MeleeWeapon.tooHeavy': { own: '由 remixed 的 MeleeWeapon_Info2c 拼成整句；句末补一个空格' },
  'MeleeWeapon.balance.fast': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3b 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.balance.slow': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3c 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.balance.accurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3f 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.balance.inaccurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3g 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.balance.fastAccurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3b、MeleeWeapon_Info3d、MeleeWeapon_Info3f 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.balance.fastInaccurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3b、MeleeWeapon_Info3e、MeleeWeapon_Info3g 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.balance.slowAccurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3c、MeleeWeapon_Info3e、MeleeWeapon_Info3f 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.balance.slowInaccurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3c、MeleeWeapon_Info3d、MeleeWeapon_Info3g 拼成整句；句末补一个空格',
  },
  'MeleeWeapon.balancedSpeed': {
    own: '取自 remixed:MeleeWeapon_Info4a，按安卓字符串的规则处理了引号、空白或占位',
  },
  'MeleeWeapon.balancedAccuracy': {
    own: '取自 remixed:MeleeWeapon_Info4b，按安卓字符串的规则处理了引号、空白或占位',
  },
  'MeleeWeapon.enchanted': { own: '由 remixed 的 MeleeWeapon_Info5 拼成整句' },
  'MeleeWeapon.encumbered': { own: '由 remixed 的 MeleeWeapon_Info6a 拼成整句' },
  'MeleeWeapon.strong': { own: '由 remixed 的 MeleeWeapon_Info6b 拼成整句' },
  'MeleeWeapon.held': { own: '由 remixed 的 MeleeWeapon_Info7a 拼成整句' },
  'MeleeWeapon.heldCursed': {
    own: '由 remixed 的 MeleeWeapon_Info7a、MeleeWeapon_Info7b 拼成整句',
  },
  'MeleeWeapon.lurking': { own: '由 remixed 的 MeleeWeapon_Info7c 拼成整句' },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': ['remixed', 'BattleAxe_Info'],
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': ['remixed', 'Dagger_Info'],
  'Glaive.name': ['shattered', 'items.weapon.melee.glaive.name'],
  'Glaive.info': ['remixed', 'Glaive_Info'],
  'Knuckles.name': ['remixed', 'Knuckles_Name'],
  'Knuckles.info': ['remixed', 'Knuckles_Info'],
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': {
    own: '取自 remixed:Longsword_Info，按安卓字符串的规则处理了引号、空白或占位',
  },
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': ['remixed', 'Mace_Info'],
  'Quarterstaff.name': ['shattered', 'items.weapon.melee.quarterstaff.name'],
  'Quarterstaff.info': ['shattered', 'items.weapon.melee.quarterstaff.desc'],
  'ShortSword.selectWeapon': ['remixed', 'ShortSword_Select'],
  'ShortSword.reforged': ['remixed', 'ShortSword_Reforged'],
  'ShortSword.notBoomerang': ['remixed', 'ShortSword_NotBoomerang'],
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': ['remixed', 'ShortSword_Info'],
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': ['shattered', 'items.weapon.melee.spear.desc'],
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': {
    own: '取自 remixed:WarHammer_Info，按安卓字符串的规则处理了引号、空白或占位',
  },
} satisfies TranslationSources<typeof en>;
