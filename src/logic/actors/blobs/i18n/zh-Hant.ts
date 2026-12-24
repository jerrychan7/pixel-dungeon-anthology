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
    tileDesc: '此處充斥著麻痺氣體。',
  },
  SacrificialFire: {
    worthy: '「你的祭品值得肯定……」',
    unworthy: '「你的祭品不配……」',
    reward: '「你的祭品值得肯定，你也一樣！」',
    tileDesc: '祭火在此燃燒。任何碰到這團火焰的生物都會被標記為獻給地牢之靈的祭品。',
  },
  Marked: {
    name: '獻祭標記',
  },
  ToxicGas: {
    tileDesc: '此處充斥著青綠色的毒氣。',
    died: '你被毒氣毒死了……',
  },
  WaterOfAwareness: {
    procced:
      '在你小酌一口時，你感覺到知識湧入了你的頭腦。現在你對已裝備的物品瞭如指掌。同時，你察覺到了這一層所有的道具，並且掌握了它們的秘密。',
    tileDesc: '智慧的力量正從這口井的水裡湧出。喝下井水能揭示所有已裝備物品的秘密。',
  },
  WaterOfHealth: {
    procced: '當你小酌一口時，你感覺到傷口完全癒合了。',
    tileDesc: '生命的力量正從這口井的水裡湧出。飲下井水能治療你的傷口並消除你的飢餓。',
  },
  WaterOfTransmutation: {
    procced: '當你小酌一口時，你感覺到自己身上起了某種變化。',
    tileDesc: '變化的力量正在從這口井的水裡湧出。扔進一件物品以將其轉化為其他物品。',
  },
  Web: {
    tileDesc: '這兒蓋滿了黏膩的網。',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
