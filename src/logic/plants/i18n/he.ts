// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: 'להטיל את הזרע הזה במקום שבו רוצים להצמיח {plant}.\n\n{desc}',
    seedOf: 'זרע של {plant}',
  },
  Dreamweed: {
    name: 'עשב חלומות',
    desc: 'במגע עם עשב חלומות הוא מפריש ענן נוצץ של גז מבלבל.',
  },
  Earthroot: {
    name: 'שורש אדמה',
    desc: 'כשיצור נוגע בשורש אדמה, שורשיו יוצרים סביבו מעין שריון טבעי.',
  },
  EarthrootArmor: {
    name: 'שריון צמחים',
  },
  Fadeleaf: {
    name: 'עלה נודד',
    desc: 'מגע בעלה נודד מעביר בטלפורט כל יצור למקום אקראי בקומה הנוכחית.',
  },
  Firebloom: {
    name: 'פרח אש',
    desc: 'כשמשהו נוגע בפרח אש, הוא מתלקח בלהבות.',
  },
  Icecap: {
    name: 'כיפת קרח',
    desc: 'במגע עם כיפת קרח היא מפרישה אבקה שמקפיאה כל דבר בסביבתה.',
  },
  Rotberry: {
    name: 'ענב ריקבון',
    desc: 'טעמם של ענבי השיח הזה כמוות מתוק, מתוק.',
    roar: 'הזרע משמיע שאגה המהדהדת בכל המבוך!',
  },
  Sorrowmoss: {
    name: 'אזוב צער',
    desc: 'אזוב צער הוא פרח (לא אזוב) עם עלי כותרת חדים כתער, המצופים בארס קטלני.',
  },
  Sungrass: {
    name: 'עשב שמש',
    desc: 'עשב השמש ידוע בסגולות הריפוי של שרפו.',
  },
  SungrassHealth: {
    name: 'ריפוי צמחים',
  },
} satisfies Translation<typeof en, 'he'>;
