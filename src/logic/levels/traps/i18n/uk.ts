// 乌克兰语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 uk.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: 'Пастка видає пронизливий звук, що лунає по всьому підземеллю!',
  },
  LightningTrap: {
    name: 'електрична пастка',
    onDeath: 'Тебе вбиває розряд електричної пастки...',
  },
} satisfies Translation<typeof en, 'uk'>;
