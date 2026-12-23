// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: '당신의 {item}이(가) 몸을 고통스럽게 조여옵니다',
    identify:
      '당신은 이제 {item}을(를) 감정할 수 있을 만큼 충분히 익숙해졌습니다. 이것은 {result}입니다.',
    broken: '망가진 {item} :{str}',
    incompatible: '서로 다른 마법의 상호 작용으로 인해 이 갑옷에 적힌 상형문자가 사라졌습니다!',
    enchanted: '마법이 부여되어 있습니다.',
    absorb: '\n\n이 {name}은(는) 공격 당 최대 {absorb} 피해를 흡수할 수 있습니다. ',
    encumberedWorn: '\n\n힘이 부족하여 움직임이 느려지고 방어능력이 떨어졌습니다. ',
    encumberedUnworn:
      '\n\n이 갑옷을 입기 위한 힘이 부족하여 착용하면 움직임이 느려지고 방어 능력이 떨어질 것입니다. ',
    typical:
      '\n\n일반적인 {name}은(는) 최대 {absorb} 피해를 흡수하고 힘 {str}을(를) 필요로 합니다. ',
    tooHeavy: '아마 당신에게는 갑옷이 너무 무거워 보입니다. ',
    wearing: '\n\n당신은 {name}을(를) 착용하고 있습니다.',
    wearingCursed: '\n\n당신은 {name}을(를) 착용하고 있으며, 저주받은 물건이라 벗을 수 없습니다.',
    lurking: '\n\n{name} 안에 해로운 마법이 숨어 있음을 느낄 수 있습니다.',
  },
  ClassArmor: {
    lowHealth: '체력이 너무 낮습니다!',
    notEquipped: '이 갑옷의 능력을 발동하기 위해선 이걸 먼저 입어야만 합니다!',
    info: '굉장해 보이는군!',
  },
  ClothArmor: {
    name: '천 갑옷',
    info: '이 가벼운 갑옷은 기본적인 보호를 제공합니다.',
  },
  HuntressArmor: {
    noEnemies: '시야 내에 적이 없습니다.',
    notHuntress: '이 갑옷은 사냥꾼만 착용 가능합니다.',
    name: '사냥꾼의 망토',
    info: '이 망토를 착용한 사냥꾼은 귀검 부채를 만들어낼 수 있습니다. 각 칼날 하나마다 시야에 들어온 적 하나씩을 노리고, 장착 중인 근접 무기의 공격력에 따라 피해를 줍니다.',
  },
  LeatherArmor: {
    name: '가죽 갑옷',
    info: '그을려진 몬스터의 가죽으로 만든 갑옷입니다. 천 갑옷 만큼 가볍지는 않지만 훨씬 더 나은 보호 효과를 제공해 줍니다.',
  },
  MageArmor: {
    notMage: '이 갑옷은 마법사만 착용 가능합니다',
    name: '마법사의 로브',
    info: '이 화려한 로브를 입고 있는 마법사는 용암 분출 주문을 사용할 수 있습니다. 시야 내 모든 적에게 불을 붙이고 움직일 수 없게 합니다.',
  },
  MailArmor: {
    name: '사슬 갑옷',
    info: '금속 고리를 서로 엮어 만든 갑옷으로 단단하지만 유연한 갑옷입니다.',
  },
  PlateArmor: {
    name: '판금 갑옷',
    info: '거대한 철판들이 이어져 갑옷으로 만들어졌습니다. 이 갑옷의 엄청난 무게를 견딜 수 있는 모험가들에게 다른 갑옷과는 비교할 수도 없는 방어력을 제공해 줍니다.',
  },
  RogueArmor: {
    fov: '시야 내의 빈 위치에만 이동할 수 있습니다.',
    notRogue: '이 갑옷은 도적만 착용 가능합니다',
    name: '도적의 의복',
    prompt: '이동할 위치 선택',
    info: '이 어둠의 의복을 입으면, 도적은 "연막탄"이라는 기술을 부릴 수 있게 됩니다(폭발물을 사용하지는 않습니다). 적들의 눈을 멀게 하고 옆으로 회피합니다.',
  },
  ScaleArmor: {
    name: '미늘 갑옷',
    info: '강철 미늘들이 가죽 조끼에 엮여져 유연하지만 견고한 갑옷을 만들었습니다.',
  },
  WarriorArmor: {
    notWarrior: '이 갑옷은 전사만 착용 가능합니다.',
    name: '전사의 갑주',
    prompt: '도약할 방향을 선택하라.',
    info: '이 갑옷이 보기엔 무거워 보일지 모르나 착용한 전사에게 영웅의 도약을 가능케 합니다. 영웅의 도약으로 목표 지점을 강하게 내리치며 주변의 모든 적을 기절시킬 수 있습니다.',
  },
} satisfies Translation<typeof en, 'ko'>;
