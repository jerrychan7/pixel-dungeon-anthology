// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: '시체 먼지',
    info: '이 시체 먼지 덩어리는 다른 먼지 덩어리랑 별 차이 없어 보입니다. 하지만 당신은 사악한 에너지가 이것을 감싸고 있는 것을 느낍니다. 가능한 한 빨리 없애 버리는 게 좋을 것입니다.',
  },
  DarkGold: {
    name: '어두운 금 원석',
    info: '이 금속이 이러한 이름이 붙은 이유는 사실 평범한 금과 별로 달라 보이지 않지만, 태양빛 아래에 두면 녹아버려 쓸모가 없어져 버리기 때문입니다.',
  },
  DriedRose: {
    name: '메마른 장미',
    info: '긴 시간 동안 메마른 장미이지만, 어째선지 모든 꽃잎을 유지하고 있습니다.',
  },
  DwarfToken: {
    name: '드워프 주화',
    info: '많은 드워프들과 그들이 만든 커다란 피조물들은 알 수 없는 이유로 이 작은 금속 조각을 들고 다닙니다. 아마도 보석의 일종이거나 신원 확인용으로 사용한 것으로 보입니다. 좀 수상한 종족이네요.',
  },
  PhantomFish: {
    name: '환영 물고기',
    invisible: '당신은 손이 투명해지는 것을 보았습니다!',
    info: '공중에서는 이 작고 반투명한 물고기를 거의 알아볼 수 없습니다. 물속에서는 사실상 보이지 않게 됩니다.',
  },
  Pickaxe: {
    noVein: '근처에 캘 수 있는 어두운 금 원석이 없습니다.',
    name: '곡괭이',
    info: '이 크고 튼튼한 도구는 바위를 파괴하기 위한 도구입니다. 아마 무기로도 사용할 수 있을 것 같네요.',
  },
  RatSkull: {
    name: '거대 쥐의 두개골',
    info: '아주 좋은 사냥 기념품이 될 수 있겠지만...벽에 걸어놓기에는 악취가 너무 심합니다.',
  },
} satisfies Translation<typeof en, 'ko'>;
