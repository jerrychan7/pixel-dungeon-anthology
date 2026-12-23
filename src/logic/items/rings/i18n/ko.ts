// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: '{item}에 충분히 익숙해져 감정할 수 있게 되었습니다. 이것은 {result}입니다.',
    unequipTitle: '반지 하나 빼기',
    unequipMessage: '반지는 두 개까지만 낄 수 있습니다. 착용 중인 반지 중 하나를 빼야 합니다.',
    known: '이것은 {item} 입니다.',
    tightens: '{item}이(가) 당신의 손가락을 고통스럽게 조여옵니다.',
    broken: '망가진 {item}',
    unknownName: '{gem} 반지',
    unknownInfo:
      '이 금속 고리는 어둠 속에서 빛나는 커다란 {gem} 보석으로 장식되어 있습니다. 착용했을 때 어떤 효과가 나타날까요?',
    onFinger: '{desc}\n\n당신은 손가락에 {name}을(를) 끼고 있습니다.',
    onFingerCursed:
      '{desc}\n\n당신은 손가락에 {name}을(를) 끼고 있으며, 저주받은 물건이라 뺄 수 없습니다.',
    lurking: '{desc}\n\n당신의 {name} 안에 숨어있는 마법의 기운을 느낄 수 있습니다.',
    gems: {
      diamond: '다이아몬드',
      opal: '오팔',
      garnet: '가넷',
      ruby: '루비',
      amethyst: '자수정',
      topaz: '토파즈',
      onyx: '줄마노',
      tourmaline: '토르말린',
      emerald: '에메랄드',
      sapphire: '사파이어',
      quartz: '석영',
      agate: '마노',
    },
  },
  RingOfAccuracy: {
    name: '정확성의 반지',
    info: '이 반지는 당신의 공격이 적중할 확률을 높여줍니다.',
  },
  RingOfDetection: {
    name: '감지의 반지',
    info: '이 반지를 착용시 검색에 턴을 소모하지 않고 함정과 비밀의 문을 발견할 수 있습니다. 역강화된 반지는 당신의 감각을 둔화시켜 함정과 비밀의 문을 찾기 위해 검색해도 발견하기 어렵게 만듭니다.',
  },
  RingOfElements: {
    name: '원소의 반지',
    info: '이 반지는 부정적인 효과의 지속시간을 감소시키고 화염, 전격, 가스 등에 대한 저항력을 높여줍니다.',
  },
  RingOfEvasion: {
    name: '회피의 반지',
    info: '이 반지는 적의 공격을 회피할 확률을 상승시켜 줍니다.',
  },
  RingOfHaggler: {
    name: '흥정꾼의 반지',
    info: '사실, 이 반지는 어떤 마법적 효과도 지니고 있지 않습니다. 그러나 이 반지의 소유주가 도둑길드 소속이라는 것을 상점 주인에게 알리는 역할을 합니다. 그들은 이 반지에 대한 보증으로 할인을 제공합니다. 이 반지는 강화해도 추가 보너스를 제공하지 않습니다.',
  },
  RingOfHaste: {
    name: '신속의 반지',
    info: '이 반지는 착용자의 시간의 흐름을 가속해 더 많은 행동을 할 수 있도록 합니다.',
  },
  RingOfHerbalism: {
    name: '약초의 반지',
    info: '이 반지는 수풀에서 이슬과 씨앗을 발견할 확률을 높여줍니다.',
  },
  RingOfMending: {
    name: '회복의 반지',
    info: '이 반지는 신체의 재생속도를 증가시켜 빠르게 체력을 회복합니다. 역강화된 반지는 자연재생을 감소시키거나 중지시킵니다.',
  },
  RingOfPower: {
    name: '힘의 반지',
    info: '당신의 마법 막대가 이 반지에서 나오는 힘의 장막에 의해 더 강해질 것입니다. 역강화된 반지는 당신의 마법 막대의 힘을 약화시킵니다.',
  },
  RingOfSatiety: {
    name: '포만의 반지',
    info: '이 반지는 당신이 음식없이 오랫동안 행동할 수 있게 해줍니다. 역강화된 반지는 반대의 효과를 줍니다.',
  },
  RingOfShadows: {
    name: '은신의 반지',
    info: '이 반지를 착용하면 적들이 당신을 발견할 확률을 줄여 줍니다. 역강화된 반지는 당신의 존재를 적들에게 알려줍니다.',
  },
  RingOfThorns: {
    name: '가시의 반지',
    info: '이 반지는 실제로 가시를 돋아나게 하지는 않습니다. 그러나 적이 공격하는 피해의 일부분을 다시 적에게 되돌려줍니다. 이 반지는 강화해도 추가 보너스를 제공하지 않습니다.',
  },
} satisfies Translation<typeof en, 'ko'>;
