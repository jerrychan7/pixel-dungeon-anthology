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
    reason: '只差引号和空白',
  },
  'MeleeWeapon.typicalDamage': {
    from: ['remixed', 'MeleeWeapon_Info2b'],
    reason: '把 MeleeWeapon_Info2b 几段拼成整句',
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
    edits: [
      [
        "bataille porte un choc meurtrier à l'adversaire à chaque foi",
        "guerre porte un choc meurtrier à l'adversaire à chaque fois",
      ],
    ],
    reason: '按术语对照表、统一称呼、填入名字用原形，订正原译文',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': ['remixed', 'Dagger_Info'],
  'Glaive.name': {
    from: ['remixed', 'Glaive_Name'],
    reason: '译名表取 remixed 的叫法',
  },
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
    edits: [
      [
        'vous reforgez votre épée courte pour améliorer votre %s',
        'Vous reforgez votre épée courte pour améliorer une arme : {item}.',
      ],
    ],
    reason:
      '按术语对照表、统一称呼、填入名字用原形，订正原译文；按评审意见订正拼写、标点、语法和误译',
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
        "Cette longue lame d'acier polie aiguisée comme un rasoir vous rassur",
        "La lame d'acier, tranchante comme un rasoir, brille de façon rassurant",
      ],
    ],
    reason: '订正原译文的错误，按术语对照表统一',
  },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': {
    from: ['remixed', 'WarHammer_Info'],
    edits: [[' e', ' é']],
    reason: '按评审意见订正拼写、标点、语法和误译',
  },
} satisfies TranslationSources<typeof en>;
