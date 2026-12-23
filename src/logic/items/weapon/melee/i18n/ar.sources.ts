// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'MeleeWeapon.intro.plain': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.upgraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.degraded': { own: '自译，未经母语者审校' },
  'MeleeWeapon.intro.broken': { own: '自译，未经母语者审校' },
  'MeleeWeapon.damage': {
    from: ['remixed', 'MeleeWeapon_Info2a'],
    edits: [['متوسط ضرره %d نقطة لكل ضربة.', 'متوسط ضرره في كل ضربة: {damage}. ']],
    reason: '对照英文通读后改正语法和用词',
  },
  'MeleeWeapon.typicalDamage': {
    from: ['remixed', 'MeleeWeapon_Info2b'],
    edits: [
      [
        'متوسط ضرره المعتاد هو %1$d نقطة لكل ضربة وعادة ما يتطلب %2$d نقطة قوة.',
        'متوسط ضرره المعتاد في كل ضربة: {damage}، ويتطلب عادةً {str} من نقاط القوة. ',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'MeleeWeapon.tooHeavy': {
    from: ['shattered', 'items.weapon.melee.meleeweapon.probably_too_heavy'],
    edits: [['ربما يكون هذا السلاح ثقيلاً جداً بالنسبة لك.', 'ربما يكون هذا السلاح أثقل مما تحتمل. ']],
    reason: '对照英文改正拼写、标点和写法',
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
  'MeleeWeapon.balancedAccuracy': { own: '自译，未经母语者审校' },
  'MeleeWeapon.enchanted': { own: '自译，未经母语者审校' },
  'MeleeWeapon.encumbered': {
    from: ['remixed', 'MissileWeapon_Info2'],
    edits: [
      [
        'بسبب قوتك غير الكافية، تتناقص دقة وسرعة هجومك بهذا %s.',
        '\n\nتقل دقة هجومك وسرعته بهذا السلاح ({name}) لأن قوتك غير كافية.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'MeleeWeapon.strong': {
    from: ['remixed', 'MeleeWeapon_Info6b'],
    edits: [
      [
        'بسبب قوتك الزائدة، تم زيادة ضرر هجومك بهذا %s.',
        '\n\nيزداد ضرر هجومك بهذا السلاح ({name}) بفضل فائض قوتك.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'MeleeWeapon.held': { own: '自译，未经母语者审校' },
  'MeleeWeapon.heldCursed': { own: '自译，未经母语者审校' },
  'MeleeWeapon.lurking': {
    from: ['remixed', 'MeleeWeapon_Info7c'],
    edits: [['يمكنك الشعور بسحر شرير يكمن داخل %s.', '\n\nتشعر بسحر خبيث كامن داخل {name}.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'BattleAxe.name': {
    from: ['shattered', 'items.weapon.melee.battleaxe.name'],
    edits: [['فاس المعركه', 'فأس المعركة']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'BattleAxe.info': {
    from: ['remixed', 'BattleAxe_Info'],
    edits: [
      [
        'رأس هذه الفأس الحربية الفولاذي الضخم يمنح قوة كبيرة لكل ضربة.',
        'رأس هذه الفأس الفولاذي الهائل يمنح كل ضربة ثقلًا كبيرًا.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Dagger.name': ['shattered', 'items.weapon.melee.dagger.name'],
  'Dagger.info': { own: '自译，未经母语者审校' },
  'Glaive.name': ['shattered', 'items.weapon.melee.glaive.name'],
  'Glaive.info': { own: '自译，未经母语者审校' },
  'Knuckles.name': { own: '自译，未经母语者审校' },
  'Knuckles.info': { own: '自译，未经母语者审校' },
  'Longsword.name': ['shattered', 'items.weapon.melee.longsword.name'],
  'Longsword.info': { own: '自译，未经母语者审校' },
  'Mace.name': ['shattered', 'items.weapon.melee.mace.name'],
  'Mace.info': {
    from: ['remixed', 'Mace_Info'],
    edits: [['رأس هذا السلاح الحديدي يلحق أضراراً جسيمة.', 'رأس هذا السلاح الحديدي يلحق ضررًا كبيرًا.']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Quarterstaff.name': ['shattered', 'items.weapon.melee.quarterstaff.name'],
  'Quarterstaff.info': {
    from: ['shattered', 'items.weapon.melee.quarterstaff.desc'],
    edits: [
      ['عصا من الخشب الصلب, مزودة بأطراف حديدية.', 'عصا من الخشب الصلب طرفاها مكسوّان بالحديد.'],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'ShortSword.selectWeapon': { own: '自译，未经母语者审校' },
  'ShortSword.reforged': { own: '自译，未经母语者审校' },
  'ShortSword.notBoomerang': {
    from: ['remixed', 'ShortSword_NotBoomerang'],
    edits: [['لا يمكنك ترقية البوميرانغ بهذه الطريقة', 'لا يمكنك ترقية البوميرانج بهذه الطريقة']],
    reason: '对照英文通读后改正语法和用词',
  },
  'ShortSword.name': ['remixed', 'ShortSword_Name'],
  'ShortSword.info': { own: '自译，未经母语者审校' },
  'Spear.name': ['shattered', 'items.weapon.melee.spear.name'],
  'Spear.info': {
    from: ['shattered', 'items.weapon.melee.spear.desc'],
    edits: [['عصا خشبية طويلة ذات طرف معدني حاد.', 'قضيب خشبي نحيل رأسه من حديد مشحوذ.']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Sword.name': ['shattered', 'items.weapon.melee.sword.name'],
  'Sword.info': { own: '自译，未经母语者审校' },
  'WarHammer.name': ['shattered', 'items.weapon.melee.warhammer.name'],
  'WarHammer.info': {
    from: ['remixed', 'WarHammer_Info'],
    edits: [
      [
        'قليلة هي المخلوقات التي تصمد أمام الضربة الساحقة لهذه الكتلة الشاهقة من الرصاص والفولاذ، لكن أقوى المغامرين فقط يمكنهم استخدامه بفعالية.',
        'قليلة هي المخلوقات التي تصمد أمام الضربة الساحقة لهذه الكتلة الضخمة من الرصاص والفولاذ، لكن لا يستطيع استخدامها بفعالية إلا أقوى المغامرين.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
