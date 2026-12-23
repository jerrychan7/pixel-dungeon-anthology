// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'MeleeWeapon.damage': ['remixed', 'MeleeWeapon_Info2a', '\\s+'],
  'MeleeWeapon.typicalDamage': ['remixed', 'MeleeWeapon_Info2b'],
  'MeleeWeapon.tooHeavy': {
    from: ['remixed', 'MeleeWeapon_Info2c'],
    reason: '把 MeleeWeapon_Info2c 几段拼成整句',
  },
  'MeleeWeapon.balancedSpeed': ['remixed', 'MeleeWeapon_Info4a', '\\s+'],
  'MeleeWeapon.balancedAccuracy': ['remixed', 'MeleeWeapon_Info4b', '\\s+'],
  'MeleeWeapon.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['これは魔術がかかっている。', 'これはエンチャントされている。']],
    reason: '按术语表统一称呼和写法',
  },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    reason: '把 MeleeWeapon_Info6a 几段拼成整句',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [
      [
        'あなたの力が十分なので、この %s のダメージが増加する。',
        '\n\nあなたの力が有り余っているため、この {name} のダメージが増加する。',
      ],
    ],
    reason: '把 MeleeWeapon_Info6b 几段拼成整句；对着英文复读后改正，统一用字、标点和术语',
  },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    reason: '把 MeleeWeapon_Info7c 几段拼成整句',
  },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [
      ['バトルアックス', '戦斧'],
      ['この', 'この戦斧の'],
      ['の戦斧は', 'の頭部は'],
      ['、攻', '、一'],
      ['後のスキが大きく', '一撃に相当'],
      ['なる', 'な重みを加える'],
      ['だろう', ''],
    ],
    reason: '只差引号和空白；按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': {
    from: ['remixed', 'Dagger_Info'],
    edits: [['短剣', 'ダガー']],
    reason: '按术语表统一称呼和写法',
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
    from: ['remixed', 'WarHammer_Info'],
    edits: [
      ['鉛と', 'そびえ立つ鉛と'],
      ['がそびえ立つこ', 'による粉砕'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sword.info': {
    from: ['remixed', 'Sword_Info'],
    edits: [['いる', 'いる。']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'MeleeWeapon.intro.plain': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.upgraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.degraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.broken': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fast': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slow': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.accurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.inaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.fastInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowAccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.balance.slowInaccurate': { own: '自译，未经母语者审校' },
  'MeleeWeapon.held': { own: '自译，未经母语者审校' },
  'MeleeWeapon.heldCursed': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
