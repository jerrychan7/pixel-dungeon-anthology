// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Wand.wood': { own: '自译，未经母语者审校' },
  'Wand.damage': { own: '自译，未经母语者审校' },
  'Wand.weapon': { own: '自译，未经母语者审校' },
  'Wand.fizzles': {
    from: ['remixed', 'Wand_Fizzles'],
    edits: [
      [
        'השרביט שלך מפצפץ; כנראה נגמרו המטענים שלו עכשיו',
        'השרביט שלך מקרטע; כנראה שנגמרו לו הטעינות לעת עתה',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wand.selfTarget': {
    from: ['remixed', 'Wand_SelfTarget'],
    edits: [['לא ניתן לכוון לעצמך', 'אין אפשרות לכוון לעצמך']],
    reason: '改成不分性别、通顺的说法',
  },
  'Wand.identify': { own: '自译，未经母语者审校' },
  'Wand.merged': { own: '自译，未经母语者审校' },
  'Wand.selectToMerge': { own: '自译，未经母语者审校' },
  'Wand.prompt': {
    from: ['remixed', 'Wand_Prompt'],
    edits: [['בחר כיוון לירי', 'בחירת כיוון לירי']],
    reason: '改成不分性别、通顺的说法',
  },
  'Wand.broken': { own: '自译，未经母语者审校' },
  'Wand.unknownName': {
    from: ['remixed', 'Wand_Name'],
    edits: [['%s שרביט', 'שרביט {wood}']],
    reason: '对照英文通读后改正语法和用词',
  },
  'Wand.woods.holly': { own: '自译，未经母语者审校' },
  'Wand.woods.yew': { own: '自译，未经母语者审校' },
  'Wand.woods.ebony': { own: '自译，未经母语者审校' },
  'Wand.woods.cherry': { own: '自译，未经母语者审校' },
  'Wand.woods.teak': { own: '自译，未经母语者审校' },
  'Wand.woods.rowan': { own: '自译，未经母语者审校' },
  'Wand.woods.willow': { own: '自译，未经母语者审校' },
  'Wand.woods.mahogany': { own: '自译，未经母语者审校' },
  'Wand.woods.bamboo': { own: '自译，未经母语者审校' },
  'Wand.woods.purpleheart': { own: '自译，未经母语者审校' },
  'Wand.woods.oak': { own: '自译，未经母语者审校' },
  'Wand.woods.birch': {
    from: ['remixed', 'Wand_Wood_Types_11'],
    edits: [['לבנה', 'שדר']],
    reason: '术语统一',
  },
  'WandOfAmok.name': { own: '自译，未经母语者审校' },
  'WandOfAmok.nothing': { own: '自译，未经母语者审校' },
  'WandOfAmok.info': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.name': { own: '自译，未经母语者审校' },
  'WandOfAvalanche.killed': ['remixed', 'WandOfAvalanche_Info1'],
  'WandOfAvalanche.info': {
    from: ['remixed', 'WandOfAvalanche_Info'],
    edits: [
      [
        'כאשר פיצוץ של השרביט פוגע בקיר (או בכל מכשול מוצק אחר) הוא גורם למפולת אבנים, פוגע ומהלם את כל היצורים באזור הפגיעה.',
        'כשמטען של השרביט הזה פוגע בקיר (או בכל מכשול מוצק אחר), הוא גורם למפולת אבנים שפוגעת בכל היצורים באזור ומהממת אותם.',
      ],
    ],
    reason: '“מהלם”应为“מהמם”',
  },
  'WandOfBlink.name': ['remixed', 'WandOfBlink_Name'],
  'WandOfBlink.info': { own: '自译，未经母语者审校' },
  'WandOfDisintegration.name': ['remixed', 'WandOfDisintegration_Name'],
  'WandOfDisintegration.info': {
    from: ['remixed', 'WandOfDisintegration_Info'],
    edits: [
      [
        'מקל זה פולט אלומת אנרגיה הרסנית, החודרת את כל היצורים בדרכה. ככל שהיא פוגעת ביותר מטרות, כך היא גורמת נזק רב יותר לכל אחת מהן.',
        'השרביט הזה פולט אלומת אנרגיה הרסנית, שחודרת את כל היצורים בדרכה. ככל שהיא פוגעת ביותר מטרות, כך היא גורמת נזק רב יותר לכל אחת מהן.',
      ],
    ],
    reason: '术语统一',
  },
  'WandOfFirebolt.name': { own: '自译，未经母语者审校' },
  'WandOfFirebolt.killed': { own: '自译，未经母语者审校' },
  'WandOfFirebolt.info': { own: '自译，未经母语者审校' },
  'WandOfFlock.baa1': { own: '自译，未经母语者审校' },
  'WandOfFlock.baa2': { own: '自译，未经母语者审校' },
  'WandOfFlock.baa3': { own: '自译，未经母语者审校' },
  'WandOfFlock.baa4': { own: '自译，未经母语者审校' },
  'WandOfFlock.name': { own: '自译，未经母语者审校' },
  'WandOfFlock.info': {
    from: ['remixed', 'WandOfFlock_Info'],
    edits: [
      [
        'נפנוף קל בשרביט זה מזמן עדר של כבשים קסומות, ויוצר מכשול חסין זמני.',
        'נפנוף קל בשרביט הזה מזמן עדר של כבשים קסומות, ויוצר מכשול זמני בלתי עביר.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'WandOfFlock.sheep': ['remixed', 'Sheep_Name'],
  'WandOfFlock.sheepInfo': {
    from: ['remixed', 'Sheep_Desc'],
    edits: [
      [
        'זוהי כבשה קסומה. מה קסום בה? אינך יכול להרוג אותה. היא תעמוד במקום עד שתיעלם בקסם, בזמן שהיא לועסת גרה במבט ריק.',
        'זוהי כבשה קסומה. מה קסום בה? אין אפשרות להרוג אותה. היא תעמוד במקומה עד שתיעלם בדרך קסם, ובינתיים תעלה גרה במבט ריק.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'WandOfLightning.name': { own: '自译，未经母语者审校' },
  'WandOfLightning.killed': { own: '自译，未经母语者审校' },
  'WandOfLightning.info': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.selectWand': {
    from: ['remixed', 'WandOfMagicMissile_SelectWand'],
    edits: [['בחר שרביט לשדרוג', 'בחירת שרביט לשדרוג']],
    reason: '改成不分性别、通顺的说法',
  },
  'WandOfMagicMissile.disenchanted': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.name': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.killed': { own: '自译，未经母语者审校' },
  'WandOfMagicMissile.info': {
    from: ['remixed', 'WandOfMagicMissile_Info'],
    edits: [
      [
        'שרביט זה משגר טילים של אנרגיה קסומה טהורה, וגורם נזק בינוני למטרה.',
        'השרביט הזה משגר קליעים של אנרגיה קסומה טהורה, וגורם למטרה נזק בינוני.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'WandOfPoison.name': ['remixed', 'WandOfPoison_Name'],
  'WandOfPoison.nothing': { own: '自译，未经母语者审校' },
  'WandOfPoison.info': { own: '自译，未经母语者审校' },
  'WandOfReach.transported': { own: '自译，未经母语者审校' },
  'WandOfReach.name': { own: '自译，未经母语者审校' },
  'WandOfReach.info': { own: '自译，未经母语者审校' },
  'WandOfRegrowth.name': ['remixed', 'WandOfRegrowth_Name'],
  'WandOfRegrowth.nothing': { own: '自译，未经母语者审校' },
  'WandOfRegrowth.info': { own: '自译，未经母语者审校' },
  'WandOfSlowness.name': { own: '自译，未经母语者审校' },
  'WandOfSlowness.nothing': { own: '自译，未经母语者审校' },
  'WandOfSlowness.info': { own: '自译，未经母语者审校' },
  'WandOfTeleportation.name': { own: '自译，未经母语者审校' },
  'WandOfTeleportation.teleported': { own: '自译，未经母语者审校' },
  'WandOfTeleportation.nothing': { own: '自译，未经母语者审校' },
  'WandOfTeleportation.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
