// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: '당신',
    levelUp: '레벨 업!',
    catchFire: '당신에게 불이 붙었습니다!',
    paralysed: '당신은 마비되었습니다!',
    poisoned: '당신은 중독되었습니다!',
    ooze: '산성 점액이 살점을 삼킵니다. 물에서 씻어내야 합니다!',
    cantMove: '당신은 움직일 수 없습니다!',
    weakened: '당신은 약해진 기분이 듭니다!',
    blinded: '당신의 눈이 멀었습니다!',
    furious: '당신은 분노에 휩싸였습니다!',
    furiousStatus: '광란',
    charmed: '당신은 매혹에 걸렸습니다!',
    crippled: '당신은 불구가 되었습니다!',
    bleeding: '당신은 피를 흘립니다!',
    spinning: '주변이 빙글빙글 돕니다!',
    leave: '누구도 쉽사리 픽셀 던전을 빠져나가지 못합니다.',
    somethingElse: '여기에 다른 무언가가 있습니다.',
    lockedChest: '이 상자는 잠겨 있고, 당신에게는 맞는 열쇠가 없습니다.',
    lockedDoor: '맞는 열쇠를 갖고 있지 않습니다.',
    noticed: '당신은 무언가를 눈치챘습니다.',
    search: '탐색',
    newLevel:
      '레벨 {level}에 오신 것을 환영합니다! 이제 더 건강해지고 집중력이 높아졌습니다. 적을 맞히거나 공격을 피하기가 쉬워집니다.',
    youNowHave: '{item}을(를) 얻었습니다',
  },
  WndResurrect: {
    message:
      '당신은 죽었지만, 이 던전을 정복하기 위한 기회가 한 번 더 주어졌습니다. 받아들이겠습니까?',
    yes: '그래, 난 싸우겠어!',
    no: '아니, 포기할래',
  },
  HeroClass: {
    warrior: '전사',
    warriorPerk1: '전사는 11의 힘을 가지고 시작합니다.',
    warriorPerk2:
      '전사는 특별한 숏 소드를 가지고 시작합니다. 이 무기는 나중에 재련하여 다른 근접 무기를 강화하는 데 쓸 수 있습니다.',
    warriorPerk3: '전사는 원거리 무기에 숙련되지 못합니다.',
    warriorPerk4: '전사는 어떤 음식이든 먹으면 약간의 체력을 회복합니다.',
    warriorPerk5: '전사는 힘의 물약을 감정한 채로 시작합니다.',
    mage: '마법사',
    magePerk1:
      '마법사는 특별한 마탄의 마법 막대를 가지고 시작합니다. 이 마법 막대는 나중에 다른 마법 막대를 강화하기 위해 "마법 분해"를 사용할 수 있습니다.',
    magePerk2: '마법사는 마법 막대가 더 빨리 충전됩니다.',
    magePerk3: '음식을 먹으면, 가방 안에 있는 모든 마법 막대가 1스택 충전됩니다.',
    magePerk4: '마법사는 마법 막대를 근접무기로 사용할 수 있습니다.',
    magePerk5: '마법사는 감정의 주문서를 감정한 채로 시작합니다.',
    rogue: '도적',
    roguePerk1: '도적은 은신의 반지+1을 가지고 시작합니다.',
    roguePerk2: '도적은 반지를 착용하자마자 그 반지의 종류를 알아낼 수 있습니다.',
    roguePerk3: '도적은 가벼운 갑옷에 숙련되어 있어, 착용하는 동안 회피율이 상승합니다.',
    roguePerk4: '도적은 숨겨진 함정이나 문을 찾아낼 확률이 높습니다.',
    roguePerk5: '도적은 음식 없이 더 오래 버틸 수 있습니다.',
    roguePerk6: '마법 지도의 주문서를 감정한 채로 시작합니다.',
    huntress: '사냥꾼',
    huntressPerk1: '사냥꾼은 15의 최대 체력을 가지고 시작합니다.',
    huntressPerk2: '사냥꾼은 강화 가능한 특별한 부메랑을 가지고 시작합니다.',
    huntressPerk3:
      '사냥꾼은 투척무기에 숙련되어, 자신의 현재 힘이 투척무기의 요구치보다 높을 경우 피해에 보너스를 받습니다.',
    huntressPerk4: '사냥꾼은 이슬로부터 더 많은 양의 체력을 회복합니다.',
    huntressPerk5: '사냥꾼은 근처의 몬스터가 장애물 뒤에 숨어 있어도 인식할 수 있습니다.',
  },
  HeroSubClass: {
    gladiator: '검투사',
    gladiatorDesc:
      '근접 무기를 이용한 공격에 성공하면 _검투사_는 연타를 시작하고, 다음 공격이 성공할 때마다 추가로 피해를 입힙니다.',
    berserker: '광전사',
    berserkerDesc:
      '_광전사_를 둘러싼 적이 많을수록 공격 속도가 빨라집니다. 부상이 심하면, _광전사_는 광분 상태가 되며 주는 피해가 크게 상승합니다.',
    warlock: '흑마법사',
    warlockDesc: '적을 죽이면, _흑마법사_는 적의 영혼을 흡수하여, 상처를 치료하고 허기를 채웁니다.',
    battlemage: '전투 마법사',
    battlemageDesc:
      '_전투 마법사_는 마법 막대를 들고 싸울 때 착용 중인 마법 막대의 충전량에 비례한 추가 피해를 입힙니다. 공격이 성공할 때마다 착용 중인 마법 막대의 충전량이 1씩 회복됩니다.',
    assassin: '암살자',
    assassinDesc: '기습 공격을 할 경우, _암살자_는 대상에게 추가 피해를 가합니다.',
    freerunner: '프리러너',
    freerunnerDesc:
      '_프리러너_는 대부분의 몬스터보다 거의 두 배 가까이 빠르게 달릴 수 있습니다. 프리러너가 달리는 중에는 회피율이 크게 증가하지만, 그 조건으로 힘에 맞는 장비를 착용 중이며 굶주린 상태가 아니어야 합니다.',
    sniper: '저격수',
    sniperDesc:
      '_저격수_는 적의 갑옷의 취약점을 파악할 수 있어, 원거리 무기를 사용할 시 적의 방어를 효과적으로 무시할 수 있습니다.',
    warden: '숲지기',
    wardenDesc:
      '자연의 힘과 밀접한 교감은 _숲지기_에게 식물로부터 이슬과 씨앗을 수확할 수 있는 능력을 줍니다. 또한, 높게 자란 풀 위에 올라서면 일시적인 갑옷 효과를 부여받습니다.',
  },
  Backpack: {
    name: '배낭',
  },
} satisfies Translation<typeof en, 'ko'>;
