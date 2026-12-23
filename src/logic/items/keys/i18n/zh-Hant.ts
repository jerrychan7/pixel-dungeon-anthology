// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: '金鑰匙',
    info: '這把金鑰匙的凸凹紋路很精密，也許能解開些寶箱的鎖？',
  },
  IronKey: {
    fromDepth: '第{depth}層的鐵鑰匙',
    name: '鐵鑰匙',
    info: '這個鐵鑰匙的匙齒已經嚴重磨損;皮製繫帶也久經年歲摧殘。它對應的是哪扇門呢?',
  },
  SkeletonKey: {
    name: '骷髏鑰匙',
    info: '此鑰匙看上來一本正經，它的頭型呈骷髏頭狀。可能能用它打開某些一本正經的門。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
