// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'בשר צלוי',
    info: 'זה נראה כמו סטייק לא רע.',
  },
  Food: {
    eaten: 'זה היה טעים מאוד!',
    name: 'מנת מזון',
    info: 'אין כאן שום דבר מפואר: בשר מיובש, כמה ביסקוויטים — דברים כאלה.',
  },
  FrozenCarpaccio: {
    name: "קרפצ'יו קפוא",
    invisible: 'הידיים שלך נעשות בלתי נראות לנגד עיניך!',
    harden: 'העור שלך מתקשה!',
    refresh: 'מרענן!',
    better: 'יש הקלה!',
    info: 'זוהי פיסת בשר נא קפוא. הדרך היחידה לאכול אותה היא לפרוס אותה לפרוסות דקות, וכך היא טעימה להפתיע.',
  },
  MysteryMeat: {
    name: 'בשר מסתורי',
    eaten: 'לאוכל הזה היה טעם... משונה.',
    hot: 'אוי, זה לוהט!',
    legs: 'אין תחושה ברגליים!',
    notWell: 'ההרגשה שלך לא טובה.',
    stuffed: 'הבטן שלך מלאה עד אפס מקום.',
    info: 'האכילה על אחריותך!',
  },
  OverpricedRation: {
    name: 'מנת מזון במחיר מופקע',
    eaten: 'לאוכל הזה היה טעם סביר.',
    info: 'זה נראה בדיוק כמו מנת מזון סטנדרטית, רק יותר קטנה.',
  },
  Pasty: {
    name: 'מאפה בשר',
    info: 'זהו מאפה בשר קורנישי אותנטי במילוי מסורתי של בקר ותפוחי אדמה.',
  },
} satisfies Translation<typeof en, 'he'>;
