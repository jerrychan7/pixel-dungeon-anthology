// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'תיבת בדולח',
    inside: 'אפשר לראות בפנים: {item}. אך כדי לפתוח את התיבה דרוש מפתח זהב.',
    unknown: 'לא ידוע מה יש שם.',
    nothing: 'אין כאן כלום.',
    sale: 'למכירה: {item}, {price} זהב',
    chest: 'תיבה',
    lockedChest: 'תיבה נעולה',
    tomb: 'קבר',
    skeleton: 'שרידי שלד',
    wontKnow: 'אין לדעת מה יש בפנים עד שפותחים!',
    owner: 'קבר עתיק זה עשוי להכיל משהו שימושי, אבל בעליו בוודאי יתנגד לבדיקה.',
    remains: 'זה כל מה שנותר מאחד מקודמיך. אולי כדאי לבדוק אם יש שם חפצי ערך.',
    needKey: 'אין לדעת מה יש בפנים עד שפותחים! אך כדי לפתוח דרוש מפתח זהב.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '{className}, רמה {level}',
  },
} satisfies Translation<typeof en, 'he'>;
