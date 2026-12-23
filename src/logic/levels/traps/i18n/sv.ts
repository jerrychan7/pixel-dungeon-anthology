// 瑞典语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 sv.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: 'Fällan avger ett genomträngande ljud som ekar genom hela fängelsehålan!',
  },
  LightningTrap: {
    name: 'blixtfälla',
    onDeath: 'Du dödades av en urladdning från en blixtfälla...',
  },
} satisfies Translation<typeof en, 'sv'>;
