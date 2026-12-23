// 每条译文出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

// 第三项是取用时去掉的后缀。own 是没照抄的原因。
export default {
  'MeleeWeapon.intro.plain': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'MeleeWeapon.intro.upgraded': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'MeleeWeapon.intro.degraded': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'MeleeWeapon.intro.broken': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'MeleeWeapon.damage': ['remixed', 'MeleeWeapon_Info2a', '\\s+'],
  'MeleeWeapon.typicalDamage': ['remixed', 'MeleeWeapon_Info2b'],
  'MeleeWeapon.tooHeavy': {
    from: ['remixed', 'MeleeWeapon_Info2c'],
    edits: [['對您', '對你']],
    reason: '把 MeleeWeapon_Info2c 几段拼成整句；对着英文复读后改正，统一用字、标点和术语',
  },
  'MeleeWeapon.balance.fast': {
    from: ['shattered', 'items.weapon.melee.scimitar.stats_desc'],
    edits: [['快的', '快速的']],
    reason: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.balance.slow': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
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
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'MeleeWeapon.balance.fastInaccurate': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'MeleeWeapon.balance.slowAccurate': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'MeleeWeapon.balance.slowInaccurate': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'MeleeWeapon.balancedSpeed': ['remixed', 'MeleeWeapon_Info4a', '\\s+'],
  'MeleeWeapon.balancedAccuracy': ['remixed', 'MeleeWeapon_Info4b', '\\s+'],
  'MeleeWeapon.enchanted': ['remixed', 'MeleeWeapon_Info5'],
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [
      [
        '因為你的力量不足，您在使用這把%s攻擊時，精準度和攻速因而下降。',
        '\n\n因為你的力量不足，你在使用這把{name}攻擊時，精準度和攻速因而下降。',
      ],
    ],
    reason: '把 MeleeWeapon_Info6a 几段拼成整句；对着英文复读后改正，统一用字、标点和术语',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [
      [
        '因為您的力量已遠遠高過武器所需，您在使用這把%s攻擊時傷害會增加。',
        '\n\n因為你的力量已遠遠高過武器所需，你在使用這把{name}攻擊時傷害會增加。',
      ],
    ],
    reason: '把 MeleeWeapon_Info6b 几段拼成整句；对着英文复读后改正，统一用字、标点和术语',
  },
  'MeleeWeapon.held': {
    from: ['remixed', 'MissileWeapon_Info4'],
    edits: [['您已經握著這件%s', '你正握著這把{name}']],
    reason: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符',
  },
  'MeleeWeapon.heldCursed': {
    own: '照简体对应句写：来源由几段拼成的句子不通顺，或意思和原版不符，未经母语者审校',
  },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    edits: [
      ['您能感受到%s中潛伏著一股惡意的魔力。', '\n\n你能感受到{name}中潛伏著一股惡意的魔力。'],
    ],
    reason: '把 MeleeWeapon_Info7c 几段拼成整句；对着英文复读后改正，统一用字、标点和术语',
  },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [
      ['把有', '把戰斧有'],
      ['大鋼', '大的鋼'],
      ['製頭', '製斧頭'],
      ['部的戰斧', '，'],
      ['將龐大的力量傾註在', '為'],
      ['之中', '增添相當的重量'],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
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
    edits: [
      [
        '擎天巨刃，擊擊鏗鏘，削鐵如泥。',
        '這把高聳的利刃將自身的重量灌注於每一次揮砍，造成沉重的傷害。',
      ],
      ['高聳', '巨大'],
      ['的利', '的長'],
      ['身的', '身'],
      ['重的', '重'],
    ],
    reason: '按术语表统一称呼和写法；对着英文复读后改正，统一用字、标点和术语',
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
  'ShortSword.reforged': {
    from: ['remixed', 'ShortSword_Reforged'],
    edits: [['您將您的短劍重鑄以升級你的%s', '你將你的短劍重鑄以升級你的{item}']],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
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
  'WarHammer.info': {
    from: ['remixed', 'WarHammer_Info'],
    edits: [
      [
        '沒有多少生物可以承受這種武器的碾壓，但只有少數強者才可以精通它。',
        '很少有生物能承受這座鉛與鋼的巨塊的粉碎一擊，但只有最強壯的冒險家才能有效運用它。',
      ],
    ],
    reason: '对着英文复读后改正，统一用字、标点和术语',
  },
  'Sword.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
