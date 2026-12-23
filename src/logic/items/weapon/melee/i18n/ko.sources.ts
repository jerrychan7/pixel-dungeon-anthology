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
    edits: [['맞췄다.', '맞췄습니다.']],
    reason: '只差引号和空白；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MeleeWeapon.balancedAccuracy': {
    from: ['remixed', 'MeleeWeapon_Info4b'],
    edits: [['맞췄다.', '맞췄습니다.']],
    reason: '只差引号和空白；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MeleeWeapon.enchanted': {
    from: ['remixed', 'MeleeWeapon_Info5'],
    edits: [['인챈트 되어 있음.', '마법이 부여되어 있습니다.']],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MeleeWeapon_Info6a'],
    edits: [['%s 의', '%s의']],
    reason: '把 MeleeWeapon_Info6a 几段拼成整句；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [['%s 의', '%s의']],
    reason: '把 MeleeWeapon_Info6b 几段拼成整句；对照英文复查后修改（术语、语体、人称或错误）',
  },
  'MeleeWeapon.held': { own: '自译，未经母语者审校' },
  'MeleeWeapon.heldCursed': { own: '自译，未经母语者审校' },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    reason: '把 MeleeWeapon_Info7c 几段拼成整句',
  },
  'BattleAxe.name': ['shattered', 'items.weapon.melee.battleaxe.name'],
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [
      [
        '이 전투 도끼의 엄청난 스틸 헤드는 각각의 스트로크 뒤에 상당한 영향력을',
        '거대한 강철 전투 도끼날이 휘두를 때마다 묵직한 힘을 실어',
      ],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': ['remixed', 'Dagger_Info'],
  'Glaive.name': ['shattered', 'items.weapon.melee.glaive.name'],
  'Glaive.info': {
    from: ['remixed', 'Glaive_Info'],
    edits: [['구조 입니다.', '구조입니다.']],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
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
    edits: [
      [
        '다시 제련해서 당신의 %s 를 숏소드로 업그레이드 합니다.',
        '숏 소드를 재련해 당신의 %s을(를) 강화했습니다.',
      ],
    ],
    reason: '按术语表统一用词；对照英文复查后修改（术语、语体、人称或错误）',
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
  'WarHammer.info': {
    from: ['remixed', 'WarHammer_Info'],
    edits: [
      ['몇몇 생물들은 ', ''],
      ['철로 우뚝솓아있는 무게감있는 타격을 버틸 ', '강철로 된 거대한 망치의 강타를 견딜 '],
      ['있겠지만, ', '있는 생물은 거의 없지만, 가장 '],
      ['모험가는 이걸', '모험가만이 이것을'],
      ['있다.', '있습니다.'],
    ],
    reason: '对照英文复查后修改（术语、语体、人称或错误）',
  },
} satisfies TranslationSources<typeof en>;
