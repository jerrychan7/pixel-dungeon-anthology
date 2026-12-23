// 波兰语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 pl.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: 'Pułapka wydaje przenikliwy dźwięk, który rozbrzmiewa w całym lochu!',
  },
  LightningTrap: {
    name: 'pułapka elektryczna',
    onDeath: 'Zabija cię wyładowanie z pułapki elektrycznej...',
  },
} satisfies Translation<typeof en, 'pl'>;
