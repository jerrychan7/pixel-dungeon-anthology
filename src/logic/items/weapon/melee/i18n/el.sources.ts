// 每条Ελληνικά出自哪个仓库的哪一条，测试按它逐条核对。新写的。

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
  'MeleeWeapon.typicalDamage': {
    from: ['remixed', 'MeleeWeapon_Info2b'],
    edits: [],
    reason: '首尾空白照英文',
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
  'MeleeWeapon.balance.slow': { own: '自译，未经母语者审校' },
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
  'MeleeWeapon.balance.fastAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balancedSpeed': {
    from: ['remixed', 'MeleeWeapon_Info4a'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        ' αιτίας της ανεπαρκούς σου δύναμης, η ακρίβεια και η ταχύτητα επίθεσης με αυτό το όπλο (%s',
        'αιτίας της ανεπαρκούς σου δύναμης, η ακρίβεια και η ταχύτητα επίθεσης με αυτό το όπλο ({name}',
      ],
    ],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [],
    reason: '首尾空白照英文',
  },
  'MeleeWeapon.held': ['remixed', 'MissileWeapon_Info4'],
  'MeleeWeapon.heldCursed': { own: '自译，未经母语者审校' },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    edits: [],
    reason: '首尾空白照英文',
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
  'ShortSword.selectWeapon': ['remixed', 'ShortSword_Select'],
  'ShortSword.reforged': {
    from: ['remixed', 'ShortSword_Reforged'],
    edits: [['ισες το ξίφος σου και αναβάθμισες: %s', 'ησες το ξίφος σου και αναβάθμισες: {item}']],
    reason: '对照英文通读后改正术语、人称、冠词和格接参数、语法；未经母语者审校',
  },
  'ShortSword.notBoomerang': ['remixed', 'ShortSword_NotBoomerang'],
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': ['remixed', 'ShortSword_Info'],
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': ['shattered', 'items.weapon.melee.spear.desc'],
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'Sword.info': { own: '自译，未经母语者审校' },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': ['remixed', 'WarHammer_Info'],
} satisfies TranslationSources<typeof en>;
