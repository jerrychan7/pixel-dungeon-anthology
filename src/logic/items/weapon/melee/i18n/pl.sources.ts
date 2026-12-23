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
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.typicalDamage': {
    own: '自译，未经母语者审校',
  },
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
  'MeleeWeapon.balance.slow': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.balance.accurate': {
    from: ['shattered', 'items.weapon.melee.battleaxe.stats_desc'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balance.inaccurate': {
    from: ['shattered', 'items.weapon.melee.sickle.stats_desc'],
    edits: [],
    reason: '首尾空白照英文',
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
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.balancedAccuracy': {
    own: '自译，未经母语者审校',
  },
  'MeleeWeapon.enchanted': {
    own: '自译，未经母语者审校',
  },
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
    own: '自译，未经母语者审校',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': {
    from: ['remixed', 'Dagger_Info'],
    edits: [['poręczną, ', 'wytartą ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Glaive.name': ['shattered', 'items.weapon.melee.glaive.name'],
  'Glaive.info': {
    own: '自译，未经母语者审校',
  },
  'Knuckles.name': ['remixed', 'Knuckles_Name'],
  'Knuckles.info': {
    own: '自译，未经母语者审校',
  },
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': {
    own: '自译，未经母语者审校',
  },
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': {
    from: ['remixed', 'Mace_Info'],
    edits: [
      ['Stalowa ', 'Żelazna '],
      ['przyzwoite ', 'znaczne '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Quarterstaff.name': ['shattered', 'items.weapon.melee.quarterstaff.name'],
  'Quarterstaff.info': ['shattered', 'items.weapon.melee.quarterstaff.desc'],
  'ShortSword.selectWeapon': {
    from: ['remixed', 'ShortSword_Select'],
    edits: [['wybierz ', 'Wybierz ']],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ShortSword.reforged': {
    own: '自译，未经母语者审校',
  },
  'ShortSword.notBoomerang': {
    own: '自译，未经母语者审校',
  },
  'ShortSword.name': {
    from: ['remixed', 'ShortSword_Name'],
    edits: [
      ['miecz ', ''],
      ['i', 'i miecz'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'ShortSword.info': {
    from: ['remixed', 'ShortSword_Info'],
    edits: [
      ['W rzeczy samej jest ', 'Rzeczywiście dość '],
      ['ponieważ jest o ', 'ledwie '],
    ],
    reason: '对照英文复查后修改（术语、语体、人称、语法或错误）',
  },
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': {
    own: '自译，未经母语者审校',
  },
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'Sword.info': {
    own: '自译，未经母语者审校',
  },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': {
    own: '自译，未经母语者审校',
  },
} satisfies TranslationSources<typeof en>;
