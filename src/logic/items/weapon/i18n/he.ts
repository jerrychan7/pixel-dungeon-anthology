// עברית。取用次序：remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 he.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify: 'כעת ההיכרות שלך עם {item} מספיקה לזיהוי. מדובר ב: {result}.',
    incompatible: 'המפגש בין סוגי קסם שונים ביטל את הכישוף שעל הנשק הזה!',
    broken: '{item} (במצב שבור) ⁦:{str}⁩',
  },
} satisfies Translation<typeof en, 'he'>;
