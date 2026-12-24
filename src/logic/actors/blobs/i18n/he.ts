// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'ענן של גז בלבול מסתחרר כאן.',
  },
  Fire: {
    tileDesc: 'אש בוערת כאן.',
  },
  Foliage: {
    tileDesc: 'קרני אור חודרות את אפלוליות הגן התת־קרקעי.',
  },
  ParalyticGas: {
    tileDesc: 'ענן של גז משתק מסתחרר כאן.',
  },
  SacrificialFire: {
    worthy: '"הקורבן שלך ראוי..." ',
    unworthy: '"הקורבן שלך אינו ראוי..." ',
    reward: '"הקורבן שלך ראוי, וראויה גם נשמתך!" ',
    tileDesc: 'אש הקורבן בוערת כאן. כל יצור שנוגע באש הזו מסומן כמנחה לרוחות המבוך.',
  },
  Marked: {
    name: 'סימון לקורבן',
  },
  ToxicGas: {
    tileDesc: 'ענן ירקרק של גז רעיל מסתחרר כאן.',
    died: 'מתת מגז רעיל..',
  },
  WaterOfAwareness: {
    procced:
      'עם הלגימה, הידע זורם אל תודעתך. עכשיו ידוע לך הכול על הציוד שעליך. כמו כן נחשפים לחושיך כל הפריטים בקומה וכל סודותיה.',
    tileDesc: 'כוח הידע קורן ממי הבאר הזו. לגימה ממנה תחשוף את כל סודות הציוד שעליך.',
  },
  WaterOfHealth: {
    procced: 'עם הלגימה, פצעיך נרפאים לחלוטין.',
    tileDesc: 'כוח הבריאות קורן ממי הבאר הזו. לגימה ממנה תרפא את פצעיך ותשביע את רעבונך.',
  },
  WaterOfTransmutation: {
    procced: 'עם הלגימה, משהו משתנה בך.',
    tileDesc: 'כוח השינוי קורן ממי הבאר הזו. השלכת פריט לבאר תהפוך אותו למשהו אחר.',
  },
  Web: {
    tileDesc: 'הכול כאן מכוסה בקורים עבים.',
  },
} satisfies Translation<typeof en, 'he'>;
