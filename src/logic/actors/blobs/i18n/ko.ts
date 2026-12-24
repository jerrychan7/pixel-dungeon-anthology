// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: '여기에 혼란 가스 구름이 소용돌이치고 있습니다.',
  },
  Fire: {
    tileDesc: '여기에 불이 맹렬하게 타고 있습니다.',
  },
  Foliage: {
    tileDesc: '지하 정원의 어둠에 한 줄기 빛이 내리쬡니다.',
  },
  ParalyticGas: {
    tileDesc: '여기에 마비 가스 구름이 소용돌이치고 있습니다.',
  },
  SacrificialFire: {
    worthy: '"너의 제물은 가치가 있구나..." ',
    unworthy: '"너의 제물은 가치가 없구나..." ',
    reward: '"너의 제물은 가치가 있고, 너 또한 그러하다!" ',
    tileDesc:
      '제물의 불이 타오르고 있습니다. 이 불에 닿은 생명체는 모두 던전의 영혼들에게 바칠 제물로 표시됩니다.',
  },
  Marked: {
    name: '제물 표식',
  },
  ToxicGas: {
    tileDesc: '여기에 초록색 유독성 가스 구름이 소용돌이치고 있습니다.',
    died: '당신은 유독 가스 때문에 죽었습니다...',
  },
  WaterOfAwareness: {
    procced:
      '한 모금 마시자, 머릿속이 맑아지며 지식이 쏟아져 들어옵니다. 이제 장착한 아이템에 대한 모든 정보를 알게 됩니다. 또 현재 층에 있는 모든 아이템과 비밀을 알 수 있게 되었습니다.',
    tileDesc:
      '지식의 힘이 우물에서 흘러나옵니다. 한 모금 마시면 당신이 장착한 아이템의 모든 정보를 알게 됩니다.',
  },
  WaterOfHealth: {
    procced: '한 모금을 마시는 순간, 당신의 모든 상처가 완전히 나았습니다.',
    tileDesc:
      '이 우물의 물에서 체력을 되살리는 힘이 뿜어져 나옵니다. 한 모금 마시면 상처를 치료하고 허기를 채울 수 있습니다.',
  },
  WaterOfTransmutation: {
    procced: '한 모금을 마시는 순간, 당신 안에서 무언가가 바뀌는 것을 느꼈습니다.',
    tileDesc: '변화의 힘이 우물에서 흘러나옵니다. 뭔가를 그 안에 던져 넣어 보세요.',
  },
  Web: {
    tileDesc: '모든 것이 두꺼운 거미줄로 덮여 있습니다.',
  },
} satisfies Translation<typeof en, 'ko'>;
