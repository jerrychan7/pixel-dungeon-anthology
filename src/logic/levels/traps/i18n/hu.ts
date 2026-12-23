// 匈牙利语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 hu.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: 'A csapdából előtörő fülsüketítő hang végigvisszhangzik a kazamatán!',
  },
  LightningTrap: {
    name: 'villámcsapda',
    onDeath: 'A villámcsapda halálra sokkolt...',
  },
} satisfies Translation<typeof en, 'hu'>;
