// 繁体中文。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: '陷阱產生的尖銳的警報聲在地牢裡迴盪!',
  },
  LightningTrap: {
    name: '閃電陷阱',
    onDeath: '你被閃電陷阱的電擊殺死了……',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
