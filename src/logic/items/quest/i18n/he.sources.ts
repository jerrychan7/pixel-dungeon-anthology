// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'CorpseDust.name': { own: '自译，未经母语者审校' },
  'CorpseDust.info': {
    from: ['remixed', 'CorpseDust_Info'],
    edits: [
      [
        'כדור אבק הגופות לא נראה שונה מכדור אבק רגיל. עם זאת, אתה יודע איכשהו שעדיף להיפטר ממנו בהקדם האפשרי.',
        'כדור אבק הגופות אינו נראה שונה מכדור אבק רגיל. עם זאת, משהו אומר לך שעדיף להיפטר ממנו בהקדם.',
      ],
    ],
    reason: '改成不分性别、通顺的说法',
  },
  'DarkGold.name': ['remixed', 'DarkGold_Name'],
  'DarkGold.info': { own: '自译，未经母语者审校' },
  'DriedRose.name': ['remixed', 'DriedRose_Name'],
  'DriedRose.info': {
    from: ['remixed', 'DriedRose_Info'],
    edits: [
      [
        'הוורד הזה התייבש לפני זמן רב, אבל איכשהו שמר על כל עלי הכותרת שלו.',
        'הוורד התייבש לפני זמן רב, אבל איכשהו שמר על כל עלי הכותרת שלו.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'DwarfToken.name': { own: '自译，未经母语者审校' },
  'DwarfToken.info': {
    from: ['remixed', 'DwarfToken_Info'],
    edits: [
      [
        'גמדים רבים וכמה מהיצירות הגדולות יותר שלהם נושאים את חתיכות המתכת הקטנות האלה של מטרה לא ידועה. אולי הן תכשיטים או איזשהו תעודת זהות. גמדים הם אנשים מוזרים.',
        'גמדים רבים, וכמה מיצירותיהם הגדולות יותר, נושאים את פיסות המתכת הקטנות האלה שמטרתן לא ידועה. אולי אלה תכשיטים ואולי איזו תעודה מזהה. הגמדים הם עם מוזר.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'PhantomFish.name': { own: '自译，未经母语者审校' },
  'PhantomFish.invisible': { own: '自译，未经母语者审校' },
  'PhantomFish.info': { own: '自译，未经母语者审校' },
  'Pickaxe.noVein': { own: '自译，未经母语者审校' },
  'Pickaxe.name': { own: '自译，未经母语者审校' },
  'Pickaxe.info': { own: '自译，未经母语者审校' },
  'RatSkull.name': { own: '自译，未经母语者审校' },
  'RatSkull.info': { own: '自译，未经母语者审校' },
} satisfies TranslationSources<typeof en>;
