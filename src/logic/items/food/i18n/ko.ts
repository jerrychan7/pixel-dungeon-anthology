// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: '직화구이 고기',
    info: '괜찮게 구워진 고기가 된 것 같습니다.',
  },
  Food: {
    eaten: '이 음식은 매우 맛있었습니다!',
    name: '비상식량',
    info: '이 비상식량은 평범해 보입니다. 말린 고기, 비스킷 조금 등이 들어 있습니다.',
  },
  FrozenCarpaccio: {
    name: '얼린 생고기',
    invisible: '당신은 손이 투명해지는 것을 보았습니다!',
    harden: '당신은 피부가 단단해지는 것을 느꼈습니다!',
    refresh: '상태 회복!',
    better: '당신의 기분이 나아졌습니다!',
    info: '얼린 생고기 조각입니다. 얇게 썰어서 바로 먹을 수 있고 또 맛도 의외로 좋습니다.',
  },
  MysteryMeat: {
    name: '수상한 고기',
    eaten: '이 음식은...수상한 맛이 났습니다.',
    hot: '앗 뜨거!',
    legs: '당신은 다리에 감각이 없습니다!',
    notWell: '당신은 몸이 아픈 것 같습니다.',
    stuffed: '당신은 속이 막혔습니다.',
    info: '위험을 감수하고 먹어 보십시오!',
  },
  OverpricedRation: {
    name: '비싼 비상 식량',
    eaten: '이 음식은 괜찮은 맛이 났습니다.',
    info: '일반적인 비상식량과 똑같이 생겼지만 크기가 좀 더 작습니다.',
  },
  Pasty: {
    name: '패스티',
    info: '소고기와 감자를 넣어 전통 방법으로 요리한 영국식 패스티입니다.',
  },
} satisfies Translation<typeof en, 'ko'>;
