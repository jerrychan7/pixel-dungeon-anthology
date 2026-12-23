// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Sign.deadEnd': { own: '自译，未经母语者审校' },
  'Sign.tip1': { own: '自译，未经母语者审校' },
  'Sign.tip2': { own: '自译，未经母语者审校' },
  'Sign.tip3': {
    from: ['remixed', 'Dungeon_Tips_2'],
    edits: [
      [
        'זכור שהגברת כוחך אינה הדרך היחידה לגשת לציוד טוב יותר, אתה יכול ללכת בדרך ההפוכה על ידי הפחתת דרישת הכוח שלו באמצעות מגילות שדרוג.',
        'כדאי לזכור שהגדלת הכוח אינה הדרך היחידה להשתמש בציוד טוב יותר. אפשר ללכת בדרך ההפוכה ולהוריד את דרישת הכוח שלו בעזרת מגילות שדרוג.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Sign.tip4': { own: '自译，未经母语者审校' },
  'Sign.tip5': { own: '自译，未经母语者审校' },
  'Sign.tip6': {
    from: ['remixed', 'Dungeon_Tips_5'],
    edits: [
      ['פיקסל-מארט - כל מה שאתה צריך להרפתקה מוצלחת!', 'פיקסל־מארט - כל מה שנדרש להרפתקה מוצלחת!'],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Sign.tip7': { own: '自译，未经母语者审校' },
  'Sign.tip8': {
    from: ['remixed', 'Dungeon_Tips_7'],
    edits: [['רעב לא כואב, אבל רעב חמור כואב.', 'רעב רגיל לא מזיק, אבל גוויעה ברעב כן מזיקה.']],
    reason: '两处都译成 רעב，“肚子饿”和“挨饿”没分开，句子不通',
  },
  'Sign.tip9': { own: '自译，未经母语者审校' },
  'Sign.tip10': { own: '自译，未经母语者审校' },
  'Sign.tip11': { own: '自译，未经母语者审校' },
  'Sign.tip12': { own: '自译，未经母语者审校' },
  'Sign.tip13': { own: '自译，未经母语者审校' },
  'Sign.tip14': {
    from: ['remixed', 'Dungeon_Tips_13'],
    edits: [
      [
        'אין טעם להחזיק יותר מאנק אחד בו זמנית, כי תאבדו אותם בתחיית המתים.',
        "אין טעם להחזיק יותר מענח' אחד בו־זמנית, כי הם אובדים בעת התחייה.",
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Sign.tip15': {
    from: ['remixed', 'Dungeon_Tips_14'],
    edits: [
      [
        'סכנה! מכונות כבדות עלולות לגרום לפציעה, אובדן גפיים או מוות!',
        'סכנה! מכונות כבדות עלולות לגרום לפציעה, לאובדן גפיים או למוות!',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Sign.tip16': { own: '自译，未经母语者审校' },
  'Sign.tip17': {
    from: ['remixed', 'Dungeon_Tips_16'],
    edits: [
      [
        'כשאתה משדרג כלי נשק מקסום, יש סיכוי שהקסם יהרס.',
        'בשדרוג נשק מכושף יש סיכוי שהכישוף ייהרס.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'Sign.tip18': { own: '自译，未经母语者审校' },
  'Sign.tip19': { own: '自译，未经母语者审校' },
  'Sign.tip20': { own: '自译，未经母语者审校' },
  'Sign.tip21': {
    from: ['remixed', 'Dungeon_Tips_20'],
    edits: [['פיקסל-מארט. מחירים מיוחדים לציידי שדים!', 'פיקסל־מארט. מחירים מיוחדים לציידי שדים!']],
    reason: '对照英文改正拼写、标点和写法',
  },
  'Sign.burn': { own: '自译，未经母语者审校' },
  'Chasm.title': ['remixed', 'Chasm_Chasm'],
  'Chasm.yes': { own: '自译，未经母语者审校' },
  'Chasm.no': ['remixed', 'InventoryScroll_No'],
  'Chasm.jump': {
    from: ['remixed', 'Chasm_Jump'],
    edits: [
      ['האם אתה באמת רוצה לקפוץ לתהום? אתה עלול למות.', 'באמת לקפוץ לתהום? זה עלול להיגמר במוות.'],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'Chasm.onDeath': {
    from: ['remixed', 'Chasm_Info'],
    edits: [['נפלת אל מותך...', 'מתת מנפילה...']],
    reason: '改成不分性别、通顺的说法',
  },
  'AlchemyPot.selectSeed': {
    from: ['remixed', 'AlchemyPot_SelectSeed'],
    edits: [['בחר זרע לזריקה', 'בחירת זרע לזריקה']],
    reason: '改成不分性别、通顺的说法',
  },
} satisfies TranslationSources<typeof en>;
