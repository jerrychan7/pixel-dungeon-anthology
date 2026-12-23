// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'טבעת מפתחות',
    info: 'זוהי טבעת מפתחות מנחושת, שמאפשרת לשמור את כל המפתחות בנפרד משאר החפצים.',
  },
  ScrollHolder: {
    name: 'נרתיק מגילות',
    info: 'במכל הגלילי הזה אפשר לאחסן מגילות ללא הגבלה. הוא חוסך מקום בתרמיל שלך ומגן על המגילות מפני אש.',
  },
  SeedPouch: {
    name: 'כיס זרעים',
    info: 'הכיס הקטן הזה מקטיפה מאפשר לאחסן בו זרעים ללא הגבלה. נוח מאוד.',
  },
  WandHolster: {
    name: 'נרתיק שרביטים',
    info: 'מחזיק דק זה עשוי מעור של חיה אקזוטית. הוא מאפשר לשאת שרביטים בצורה קומפקטית. קיבולת: {size}.',
  },
} satisfies Translation<typeof en, 'he'>;
