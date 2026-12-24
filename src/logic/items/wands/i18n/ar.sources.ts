// 每条العربية出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Wand.wood': {
    from: ['remixed', 'Wand_Wood'],
    edits: [
      [
        'هذه العصا %s الرفيعة دافئة عند لمسها. من يدري ماذا ستفعل عند استخدامها؟',
        'هذه العصا الرفيعة من خشب {wood} دافئة الملمس. من يعلم ماذا ستفعل عند استخدامها؟',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wand.damage': { own: '自译，未经母语者审校' },
  'Wand.weapon': { own: '自译，未经母语者审校' },
  'Wand.fizzles': { own: '自译，未经母语者审校' },
  'Wand.selfTarget': {
    from: ['shattered', 'items.wands.wand.self_target'],
    edits: [['لا يمكنك استهداف نفسك!', 'لا يمكنك استهداف نفسك']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Wand.identify': { own: '自译，未经母语者审校' },
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': {
    from: ['remixed', 'Wand_Prompt'],
    edits: [['اختر اتجاهًا للإطلاق', 'اختر اتجاه الإطلاق']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wand.broken': { own: '自译，未经母语者审校' },
  'Wand.unknownName': {
    from: ['remixed', 'Wand_Name'],
    edits: [['عصا %s', 'عصا من خشب {wood}']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wand.woods.holly': { own: '自译，未经母语者审校' },
  'Wand.woods.yew': { own: '自译，未经母语者审校' },
  'Wand.woods.ebony': {
    from: ['remixed', 'Wand_Wood_Types_2'],
    edits: [['أبنوس', 'الأبنوس']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wand.woods.cherry': {
    from: ['remixed', 'Wand_Wood_Types_3'],
    edits: [['كرز', 'الكرز']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wand.woods.teak': {
    from: ['remixed', 'Wand_Wood_Types_4'],
    edits: [['ساج', 'الساج']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wand.woods.rowan': { own: '自译，未经母语者审校' },
  'Wand.woods.willow': { own: '自译，未经母语者审校' },
  'Wand.woods.mahogany': {
    from: ['remixed', 'Wand_Wood_Types_7'],
    edits: [['ماهوغاني', 'الماهوجني']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wand.woods.bamboo': { own: '自译，未经母语者审校' },
  'Wand.woods.purpleheart': {
    from: ['remixed', 'Wand_Wood_Types_9'],
    edits: [['خشب القلب الأرجواني', 'القلب الأرجواني']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wand.woods.oak': { own: '自译，未经母语者审校' },
  'Wand.woods.birch': {
    from: ['remixed', 'Wand_Wood_Types_11'],
    edits: [['بتولا', 'البتولا']],
    reason: '对照英文通读后改正语法和用词',
  },
  'WandOfAmok.name': { own: '自译，未经母语者审校' },
  'WandOfAmok.nothing': ['remixed', 'WandOfPoison_Info1'],
  'WandOfAmok.info': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.name': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.killed': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.info': { own: '自译，未经母语者审校' },
  'WandOfBlink.name': ['remixed', 'WandOfBlink_Name'],
  'WandOfBlink.info': { own: '自译，未经母语者审校' },
  'WandOfDisintegration.name': ['shattered', 'items.wands.wandofdisintegration.name'],
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [
      [
        'تُصدر هذه العصا شعاعاً من الطاقة المدمرة، يخترق جميع الكائنات في طريقه. كلما أصاب أهدافاً أكثر، زاد الضرر الذي يلحقه بكل منها.',
        'تطلق هذه العصا شعاعًا من الطاقة المدمرة يخترق كل المخلوقات في طريقه. وكلما أصاب أهدافًا أكثر زاد الضرر الذي يلحقه بكل منها.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'WandOfFirebolt.name': { own: '自译，未经母语者审校' },
  'WandOfFirebolt.killed': { own: '自译，未经母语者审校' },
  'WandOfFirebolt.info': {
    from: ['remixed', 'WandOfFirebolt_Info'],
    edits: [
      [
        'هذه العصا تطلق موجات من النار السحرية. ستشعل التضاريس القابلة للاشتعال، وستلحق الضرر وتحرق الكائن الذي تصيبه.',
        'تطلق هذه العصا دفقات من النار السحرية. فتشعل الأرض القابلة للاشتعال، وتلحق الضرر والحرق بالمخلوق الذي تصيبه.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'WandOfFlock.baa1': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa!'],
    edits: [['با', 'ماع!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'WandOfFlock.baa2': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa?'],
    edits: [['با?', 'ماع؟']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'WandOfFlock.baa3': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa.'],
    edits: [['باا', 'ماع.']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'WandOfFlock.baa4': {
    from: ['shattered', 'actors.mobs.npcs.sheep.baa...'],
    edits: [['بلابلاا', 'ماع...']],
    reason: '来源把第四声羊叫写成“بلابلا”（废话）',
  },
  'WandOfFlock.name': { own: '自译，未经母语者审校' },
  'WandOfFlock.info': { own: '自译，未经母语者审校' },
  'WandOfFlock.sheep': ['shattered', 'actors.mobs.npcs.sheep.name'],
  'WandOfFlock.sheepInfo': { own: '自译，未经母语者审校' },
  'WandOfLightning.name': ['shattered', 'items.wands.wandoflightning.name'],
  'WandOfLightning.killed': {
    from: ['shattered', 'items.wands.wandoflightning.ondeath'],
    edits: [['لقد قتلت نفسك بعصا البرق الخاصة بك...', 'قتلت نفسك بعصا البرق الخاصة بك...']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'WandOfLightning.info': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.selectWand': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.disenchanted': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.name': ['shattered', 'items.wands.wandofmagicmissile.name'],
  'WandOfMagicMissile.killed': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.info': { own: '自译，未经母语者审校' },
  'WandOfPoison.name': { own: '自译，未经母语者审校' },
  'WandOfPoison.nothing': ['remixed', 'WandOfPoison_Info1'],
  'WandOfPoison.info': { own: '自译，未经母语者审校' },
  'WandOfReach.transported': { own: '自译，未经母语者审校' },
  'WandOfReach.name': { own: '自译，未经母语者审校' },
  'WandOfReach.info': { own: '自译，未经母语者审校' },
  'WandOfRegrowth.name': ['shattered', 'items.wands.wandofregrowth.name'],
  'WandOfRegrowth.nothing': ['remixed', 'WandOfRegrowth_Info1'],
  'WandOfRegrowth.info': {
    from: ['remixed', 'WandOfRegrowth_Info'],
    edits: [
      [
        'عندما تنتهي حياة ما، تبدأ حياة جديدة بالنمو... الدورة الأبدية لا تنتهي!',
        '«حين تنقطع حياة تبدأ حياة جديدة بالنمو دائمًا... الدورة الأبدية تبقى أبدًا!»',
      ],
    ],
    reason: '对照英文改正拼写、标点和写法',
  },
  'WandOfSlowness.name': { own: '自译，未经母语者审校' },
  'WandOfSlowness.nothing': ['remixed', 'WandOfPoison_Info1'],
  'WandOfSlowness.info': {
    from: ['remixed', 'WandOfSlowness_Info'],
    edits: [
      [
        'تجعل هذه العصا الكائن المستهدف يتحرك ويهاجم بنصف سرعته المعتادة حتى ينتهي التأثير.',
        'تجعل هذه العصا المخلوق يتحرك ويهاجم بنصف سرعته المعتادة حتى ينتهي الأثر',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'WandOfTeleportation.name': { own: '自译，未经母语者审校' },
  'WandOfTeleportation.teleported': { own: '自译，未经母语者审校' },
  'WandOfTeleportation.nothing': ['remixed', 'WandOfTeleportation_Info2'],
  'WandOfTeleportation.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
