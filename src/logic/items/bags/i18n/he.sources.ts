// 每条עברית出自哪个仓库的哪一条，测试按它逐条核对。新写的。

import type { TranslationSources } from '@shared/i18n';
import type { en } from './en';

export default {
  'Keyring.name': { own: '自译，未经母语者审校' },
  'Keyring.info': { own: '自译，未经母语者审校' },
  'ScrollHolder.name': { own: '自译，未经母语者审校' },
  'ScrollHolder.info': {
    from: ['remixed', 'ScrollHolder_Info'],
    edits: [
      [
        'במכל הגלילי הזה ניתן לאחסן מספר בלתי מוגבל של מגילות. הוא חוסך מקום בתרמיל שלך ומגן על המגילות מפני אש.',
        'במכל הגלילי הזה אפשר לאחסן מגילות ללא הגבלה. הוא חוסך מקום בתרמיל שלך ומגן על המגילות מפני אש.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
  'SeedPouch.name': ['remixed', 'SeedPouch_Name'],
  'SeedPouch.info': { own: '自译，未经母语者审校' },
  'WandHolster.name': ['remixed', 'WandHolster_Name'],
  'WandHolster.info': {
    from: ['remixed', 'WandHolster_Info'],
    edits: [
      [
        'מחזיק דק זה עשוי מעור של חיה אקזוטית. הוא מאפשר לשאת באופן קומפקטי עד %d שרביטים.',
        'מחזיק דק זה עשוי מעור של חיה אקזוטית. הוא מאפשר לשאת שרביטים בצורה קומפקטית. קיבולת: {size}.',
      ],
    ],
    reason: '对照英文通读后改正语法和用词',
  },
} satisfies TranslationSources<typeof en>;
