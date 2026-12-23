// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: 'La trappola emette un suono penetrante che echeggia attraverso il dungeon!',
  },
  LightningTrap: {
    name: 'trappola fulminante',
    onDeath: 'La scarica di una trappola fulminante ti ha ucciso...',
  },
} satisfies Translation<typeof en, 'it'>;
