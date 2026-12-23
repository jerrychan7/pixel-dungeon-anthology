// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: 'Past vydala pronikavý zvuk, který se ozývá po celé kobce!',
  },
  LightningTrap: {
    name: 'blesková past',
    onDeath: 'Zabil tě výboj bleskové pasti...',
  },
} satisfies Translation<typeof en, 'cs'>;
