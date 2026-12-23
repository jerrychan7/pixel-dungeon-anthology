// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'מפתח זהב',
    info: 'החריצים במפתח הזהב הזה זעירים ומורכבים. אולי הוא פותח מנעול של תיבה?',
  },
  IronKey: {
    fromDepth: 'מפתח ברזל מקומה {depth}',
    name: 'מפתח ברזל',
    info: 'החריצים במפתח הברזל העתיק הזה שחוקים, ורצועת העור שלו בלתה עם השנים. איזו דלת הוא עשוי לפתוח?',
  },
  SkeletonKey: {
    name: 'מפתח שלד',
    info: 'המפתח הזה נראה רציני: ראשו בצורת גולגולת. כנראה שהוא יכול לפתוח דלת רצינית.',
  },
} satisfies Translation<typeof en, 'he'>;
