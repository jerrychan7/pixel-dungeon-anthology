// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'MeleeWeapon.intro.plain': {
    own: '由 remixed 的 MeleeWeapon_Info1a、MeleeWeapon_Info1b 拼成整句',
  },
  'MeleeWeapon.intro.upgraded': {
    own: '由 remixed 的 MeleeWeapon_Info1a、MeleeWeapon_Info1c 拼成整句',
  },
  'MeleeWeapon.intro.degraded': {
    own: '由 remixed 的 MeleeWeapon_Info1a、MeleeWeapon_Info1d 拼成整句',
  },
  'MeleeWeapon.intro.broken': { own: '自译：三家没有这句英文的现成译文' },
  'MeleeWeapon.damage': ['remixed', 'MeleeWeapon_Info2a', '\\s+'],
  'MeleeWeapon.typicalDamage': ['remixed', 'MeleeWeapon_Info2b'],
  'MeleeWeapon.tooHeavy': { own: '自译：三家没有这句英文的现成译文' },
  'MeleeWeapon.balance.fast': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3b 拼成整句',
  },
  'MeleeWeapon.balance.slow': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3c 拼成整句',
  },
  'MeleeWeapon.balance.accurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3f 拼成整句',
  },
  'MeleeWeapon.balance.inaccurate': { own: '自译：三家没有这句英文的现成译文' },
  'MeleeWeapon.balance.fastAccurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3b、MeleeWeapon_Info3d、MeleeWeapon_Info3f 拼成整句',
  },
  'MeleeWeapon.balance.fastInaccurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3b、MeleeWeapon_Info3e、MeleeWeapon_Info3g 拼成整句',
  },
  'MeleeWeapon.balance.slowAccurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3c、MeleeWeapon_Info3e、MeleeWeapon_Info3f 拼成整句',
  },
  'MeleeWeapon.balance.slowInaccurate': {
    own: '由 remixed 的 MeleeWeapon_Info3a、MeleeWeapon_Info3c、MeleeWeapon_Info3d、MeleeWeapon_Info3g 拼成整句',
  },
  'MeleeWeapon.balancedSpeed': ['remixed', 'MeleeWeapon_Info4a', '\\s+'],
  'MeleeWeapon.balancedAccuracy': ['remixed', 'MeleeWeapon_Info4b', '\\s+'],
  'MeleeWeapon.enchanted': { own: '由 remixed 的 MeleeWeapon_Info5 拼成整句' },
  'MeleeWeapon.encumbered': { own: '由 remixed 的 MeleeWeapon_Info6a 拼成整句' },
  'MeleeWeapon.strong': { own: '由 remixed 的 MeleeWeapon_Info6b 拼成整句' },
  'MeleeWeapon.held': { own: '由 remixed 的 MeleeWeapon_Info7a 拼成整句' },
  'MeleeWeapon.heldCursed': {
    own: '由 remixed 的 MeleeWeapon_Info7a、MeleeWeapon_Info7b 拼成整句',
  },
  'MeleeWeapon.lurking': { own: '自译：三家没有这句英文的现成译文' },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': ['espd', 'items.weapon.melee.battleaxe.desc'],
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': ['espd', 'items.weapon.melee.dagger.desc'],
  'Glaive.name': ['shattered', 'items.weapon.melee.glaive.name'],
  'Glaive.info': ['espd', 'items.weapon.melee.glaive.desc'],
  'Knuckles.name': ['espd', 'items.weapon.melee.knuckles.name'],
  'Knuckles.info': ['espd', 'items.weapon.melee.knuckles.desc'],
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': ['espd', 'items.weapon.melee.longsword.desc'],
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': ['espd', 'items.weapon.melee.mace.desc'],
  'Quarterstaff.name': ['shattered', 'items.weapon.melee.quarterstaff.name'],
  'Quarterstaff.info': ['shattered', 'items.weapon.melee.quarterstaff.desc'],
  'ShortSword.selectWeapon': ['espd', 'items.weapon.melee.shortsword.title'],
  'ShortSword.reforged': ['espd', 'items.weapon.melee.shortsword.reforged'],
  'ShortSword.notBoomerang': {
    own: '取自 remixed:ShortSword_NotBoomerang，按安卓字符串的规则处理了引号、空白或占位',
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
