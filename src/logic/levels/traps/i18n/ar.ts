// العربية。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 ar.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: 'يُصدر الفخ صوتًا حادًا يتردد صداه في كل الزنزانة!',
  },
  LightningTrap: {
    name: 'فخ البرق',
    onDeath: 'لقيت حتفك بشحنة من فخ البرق...',
  },
} satisfies Translation<typeof en, 'ar'>;
