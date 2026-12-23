// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: '여기에 혼란 가스 구름이 소용돌이치고 있다.',
  },
  Fire: {
    tileDesc: '여기에 불이 맹렬하게 타고 있다.',
  },
  Foliage: {
    tileDesc: '지하 정원의 어둠에 한 줄기 빛이 내리쬔다.',
  },
  ParalyticGas: {
    tileDesc: '여기에 마비 가스 구름이 소용돌이치고 있다.',
  },
  ToxicGas: {
    tileDesc: '여기에 초록색 유독성 가스 구름이 소용돌이치고 있다.',
  },
  WaterOfHealth: {
    procced: '한 모금을 마시는 순간, 당신의 모든 상처가 완전히 나았다.',
  },
  WaterOfTransmutation: {
    tileDesc: '변화의 힘이 우물에서 흘러나옵니다. 뭔가를 그 안으로 던져넣어 보세요.',
  },
  Web: {
    tileDesc: '모든것이 두꺼운 거미줄로 덮여 있습니다.',
  },
} satisfies Translation<typeof en, 'ko'>;
