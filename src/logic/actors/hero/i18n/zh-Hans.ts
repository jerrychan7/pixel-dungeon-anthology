// 中文。取自 pd.ignore 下几个仓库的简体中文（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    newLevel: '恭喜升到{level}级！你现在变得更加健康且专注。命中敌人和躲避敌人攻击都变得更加简单。',
    youNowHave: '你得到了{item}。',
  },
  Backpack: {
    name: '背包',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
