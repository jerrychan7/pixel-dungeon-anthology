// zh-Hant 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: '此處充斥著致眩氣體。',
  },
  Fire: {
    tileDesc: '此處正在遭受火焰肆虐。',
  },
  Foliage: {
    tileDesc: '光柱劃破了地下花園中的黑暗。',
  },
  ParalyticGas: {
    tileDesc: '此處充斥著麻痹氣體。',
  },
  ToxicGas: {
    tileDesc: '此處充斥著青綠色的毒氣。',
  },
  WaterOfHealth: {
    procced: '當你小酌一口時，你感覺到你身上的痛苦完全消除了。',
  },
  WaterOfTransmutation: {
    tileDesc: '變化的力量正在從這口井的水裏湧出。扔進一件物品以將其轉化為其他物品。',
  },
  Web: {
    tileDesc: '這兒蓋滿了粘膩的網。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
