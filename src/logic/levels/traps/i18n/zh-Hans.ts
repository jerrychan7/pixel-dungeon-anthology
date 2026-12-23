// 中文。取自 pd.ignore 下几个仓库的简体中文（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: { trigger: '陷阱产生的尖锐的警报声在地牢里回荡！' },
  LightningTrap: { name: '闪电陷阱', onDeath: '你被闪电陷阱的电击杀死了...' },
} satisfies Translation<typeof en, 'zh-Hans'>;
