// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Potion: {
    harmfulTitle: '위험한 물약입니다!',
    beneficialTitle: '이로운 물약입니다.',
    yes: '네. 그렇게 하겠습니다.',
    no: '아니오.  생각을 바꾸었습니다.',
    sureDrink: '정말로 마시겠습니까? 대부분의 상황에서 당신의 적에게 이 물약을 던져야 합니다.',
    sureThrow: '정말로 던지겠습니까? 대부분의 상황에서 그냥 마시는 것이 좋습니다.',
    shatter: '플라스크가 산산조각 나고 {color} 액체가 무해하게 사방으로 튀었습니다.',
    unknownName: '{color} 물약',
    unknownInfo:
      '이 플라스크는 속에 출렁이는 {color} 액체를 담고 있습니다. 마시거나 던지면 과연 무슨 일이 일어날까요?',
    colors: {
      turquoise: '청록색',
      crimson: '진홍색',
      azure: '하늘색',
      jade: '비취색',
      golden: '금색',
      magenta: '자홍색',
      charcoal: '암회색',
      ivory: '상아색',
      amber: '호박색',
      bistre: '암갈색',
      indigo: '남색',
      silver: '은색',
    },
  },
  PotionOfExperience: {
    name: '경험의 물약',
    desc: '많은 사람들의 경험을 적은 이야기를 액체로 만든 것이며, 이 물약을 마시는 즉시 당신의 경험 레벨이 상승합니다.',
  },
  PotionOfFrost: {
    name: '서리의 물약',
    desc: '바깥에 노출시킨다면, 이 화학물은 냉기 구름으로 기화되어서 닿는 생물체들을 그 자리에서 얼려버려서, 움직이는 것을 불가능하게 만들 것입니다.',
  },
  PotionOfHealing: {
    name: '치유 물약',
    desc: '순식간에 체력을 완전히 회복시켜주고 중독을 치료하는 묘약입니다.',
    apply: '상처가 완전히 회복되었습니다.',
  },
  PotionOfInvisibility: {
    name: '투명화의 물약',
    desc: '이 물약을 마시면 잠시동안 당신의 모습을 투명하게 만들어 줄 것입니다. 투명화된 동안 적들은 당신을 볼 수 없을 것입니다. 적의 시야에서 적을 공격하거나 마법 막대 또는 주문서를 사용하면 효과가 풀릴 것입니다.',
    apply: '당신은 손이 투명해지는 것을 보았습니다!',
  },
  PotionOfLevitation: {
    name: '부유의 물약',
    desc: '이 흥미로운 액체를 마시게되면 몸이 공중에 뜨게되어, 함정 위를 수월하게 지나갈 수 있을 것입니다. 하지만 가스나 화염은 대기를 채우기 때문에 공중에 떠 있는 중이라도 무시하고 건너갈 수 없을 것입니다.',
    apply: '당신은 공중으로 떠올랐습니다!',
  },
  PotionOfLiquidFlame: {
    name: '액체 화염 물약',
    desc: '이 물병은 불안정한 화합물로 가득 차 있어 공기와 닿으면 급격한 폭발을 일으키며 주변을 불로 뒤덮습니다.',
  },
  PotionOfMight: {
    name: '용력의 물약',
    apply: '새로운 힘이 당신 몸속으로 밀려듭니다.',
    desc: '이 강력한 액체는 당신의 근육으로 퍼져, 영구적으로 당신에게 1의 힘과 5의 체력을 증가시켜 줄 것입니다.',
    status: '+1 힘, +5 체력',
  },
  PotionOfMindVision: {
    name: '심안의 물약',
    desc: '이 물약을 마시면, 당신의 생각은 잠시 동안 멀리 있는 생물체들의 정신적인 흔적과 동화됩니다. 그래서 벽 너머로 생명체를 탐지할 수 있고, 문이나 벽 너머로 무엇이 있는지 볼 수 있습니다.',
    others: '당신은 어떻게든 다른 존재들의 생각을 느낄 수 있게 되었습니다!',
    alone: '당신은 어떻게든 이 층에서 혼자 남았다는 사실을 알게 되었습니다.',
  },
  PotionOfParalyticGas: {
    name: '마비 가스의 물약',
    desc: '이 용액이 공기에 노출되면 감각을 마비시키는 노란 안개로 기화하게 됩니다. 이 안개를 들이마시면 즉시 온 몸에 마비가 오게 되며, 구름이 사라진 후에도 얼마 동안은 움직일 수가 없게 됩니다. 던져서 먼 거리에 있는 적들에게 이 구름을 씌워 줄 수 있습니다.',
  },
  PotionOfPurity: {
    name: '정화의 물약',
    desc: '이 시약은 유효 범위내의 모든 해로운 가스들을 빠르게 정화합니다. 마셨을 땐 그런 가스들에 대해 면역이 잠시동안 생깁니다.',
    freshness: '당신은 흔치 않은 공기의 상쾌함을 느꼈습니다.',
    noSmell: '잠시동안 아무런 냄새도 맡을 수 없게 되었습니다!',
  },
  PotionOfStrength: {
    name: '힘의 물약',
    desc: '이 강력한 용액은 당신의 근육을 타고 흘러, 당신의 힘을 1만큼 영구적으로 늘립니다.',
    apply: '새로운 힘이 당신 몸속으로 밀려듭니다.',
    status: '+1 힘',
  },
  PotionOfToxicGas: {
    name: '유독 가스의 물약',
    desc: '이 물약 병을 열거나 깨는 순간 내용물이 폭발하여 녹색의 유독성 구름을 남깁니다. 손으로 개봉하는 대신 멀리 있는 적들에게 던질 수 있습니다.',
  },
} satisfies Translation<typeof en, 'ko'>;
