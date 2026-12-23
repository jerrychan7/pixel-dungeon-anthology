// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: 'De val laat een doordringend geluid klinken dat door de hele kerker galmt!',
  },
  LightningTrap: {
    name: 'bliksemval',
    onDeath: 'Je bent gedood door een ontlading van een bliksemval...',
  },
} satisfies Translation<typeof en, 'nl'>;
