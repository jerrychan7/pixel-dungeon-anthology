// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'MeleeWeapon.intro.plain': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.intro.upgraded': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.intro.degraded': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.intro.broken': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.damage': ['remixed', 'MeleeWeapon_Info2a', '\\s+'],
  'MeleeWeapon.typicalDamage': ['remixed', 'MeleeWeapon_Info2b'],
  'MeleeWeapon.tooHeavy': {
    from: ['remixed', 'MeleeWeapon_Info2c'],
    reason: '把 MeleeWeapon_Info2c 几段拼成整句',
  },
  'MeleeWeapon.balance.fast': {
    from: ['shattered', 'items.weapon.melee.scimitar.stats_desc'],
    edits: [['快的', '快速的']],
    reason: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.balance.slow': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.balance.accurate': {
    from: ['shattered', 'items.weapon.melee.battleaxe.stats_desc'],
    reason: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.balance.inaccurate': {
    from: ['shattered', 'items.weapon.melee.sickle.stats_desc'],
    reason: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.balance.fastAccurate': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.balance.fastInaccurate': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.balance.slowAccurate': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.balance.slowInaccurate': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.balancedSpeed': ['remixed', 'MeleeWeapon_Info4a', '\\s+'],
  'MeleeWeapon.balancedAccuracy': ['remixed', 'MeleeWeapon_Info4b', '\\s+'],
  'MeleeWeapon.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    reason: '把 MeleeWeapon_Info6a 几段拼成整句',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    reason: '把 MeleeWeapon_Info6b 几段拼成整句',
  },
  'MeleeWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['您已經握著這件%s', '你正握著這把{name}']],
    reason: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.heldCursed': { own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符' },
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
  'Longsword.info': {
    from: ['remixed', 'Longsword_Info'],
    edits: [
      [
        '擎天巨刃，擊擊鏗鏘，削鐵如泥。',
        '這把高聳的利刃將自身的重量灌注於每一次揮砍，造成沉重的傷害。',
      ],
    ],
    reason: '按术语表统一称呼和写法',
  },
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': {
    from: ['remixed', 'Mace_Info'],
    edits: [['鐵頭在上，腦袋開花。', '這件武器的鐵製頭部能造成可觀的傷害。']],
    reason: '按术语表统一称呼和写法',
  },
  'Quarterstaff.name': ['shattered', 'items.weapon.melee.quarterstaff.name'],
  'Quarterstaff.info': ['shattered', 'items.weapon.melee.quarterstaff.desc'],
  'ShortSword.selectWeapon': {
    from: ['remixed', 'ShortSword_Select'],
    edits: [['強化', '升級']],
    reason: '按术语表统一称呼和写法',
  },
  'ShortSword.reforged': ['remixed', 'ShortSword_Reforged'],
  'ShortSword.notBoomerang': {
    from: ['remixed', 'ShortSword_NotBoomerang'],
    edits: [['您不能以這個方式為回力鏢升級', '你不能用這種方式升級迴力鏢']],
    reason: '按术语表统一称呼和写法',
  },
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': ['remixed', 'ShortSword_Info'],
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': ['shattered', 'items.weapon.melee.spear.desc'],
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': ['remixed', 'WarHammer_Info'],
  'Sword.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
