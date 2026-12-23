// zh-Hans 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: '金钥匙',
    info: '这个金色钥匙的凹刻精妙而复杂。或许它能用来打开某种宝箱锁？',
  },
  IronKey: {
    fromDepth: '{depth}层铁钥匙',
    name: '铁钥匙',
    info: '这个铁钥匙的匙齿已经严重磨损；皮制系带也久经年岁摧残。它对应的是哪扇门呢?',
  },
  SkeletonKey: {
    name: '骷髅钥匙',
    info: '这个钥匙看起来不能等闲视之：其顶端被制成头骨的形状。或许它能打开什么不得了的大门。',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
