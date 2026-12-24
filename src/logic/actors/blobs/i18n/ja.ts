// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: '混乱ガスが渦巻いている。',
  },
  Fire: {
    tileDesc: '炎が猛烈に燃えている。',
  },
  Foliage: {
    tileDesc: '地下庭園の暗がりの中に光がさしている。',
  },
  ParalyticGas: {
    tileDesc: '麻痺ガスが渦巻いている。',
  },
  SacrificialFire: {
    worthy: '「お前の生贄には価値がある...」',
    unworthy: '「お前の生贄には価値がない...」',
    reward: '「お前の生贄には価値がある、お前自身にも！」',
    tileDesc:
      '生贄の炎が燃えている。この炎に触れた生き物は、ダンジョンの精霊への供物として印を付けられる。',
  },
  Marked: {
    name: '生贄の印',
  },
  ToxicGas: {
    tileDesc: '緑色の毒ガスが渦巻いている。',
    died: '毒ガスで死んだ…',
  },
  WaterOfAwareness: {
    procced:
      '一口飲むと、知識が頭の中に流れ込んでくるのを感じる。あなたは今、装備しているアイテムのすべてを知っている。また、あなたはこの階にあるすべてのアイテムを感知し、その秘密のすべてを知っている。',
    tileDesc:
      'この井戸の水からは知識の力が放たれている。一口飲めば、装備したアイテムの秘密がすべて明らかになるだろう。',
  },
  WaterOfHealth: {
    procced: '一口飲んだとたん、傷が完治したようだ。',
    tileDesc:
      'この井戸の水からは再生の力が放たれている。一口飲めばあなたの傷を癒やし、空腹を満たしてくれるだろう。',
  },
  WaterOfTransmutation: {
    procced: '一口飲んだとたん、自分の中で何かが変わるのを感じた。',
    tileDesc:
      'この井戸の水からは変化の力が放たれている。アイテムを井戸に投げ入れると、別のものに変わるだろう。',
  },
  Web: {
    tileDesc: 'ここではすべてが分厚い蜘蛛の巣で覆われている。',
  },
} satisfies Translation<typeof en, 'ja'>;
