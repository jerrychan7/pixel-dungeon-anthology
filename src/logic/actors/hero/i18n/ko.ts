// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: '당신',
    levelUp: '레벨 업!',
    catchFire: '당신에게 불이 붙었다!',
    paralysed: '당신은 마비되었다!',
    poisoned: '당신은 중독되었다!',
    cantMove: '당신은 움직일 수 없다!',
    weakened: '당신은 약해진 기분이 든다!',
    blinded: '당신의 눈이 멀었다!',
    furious: '당신은 분노에 휩싸였다!',
    furiousStatus: '광란',
    charmed: '당신은 매혹에 걸렸다!',
    crippled: '당신은 불구가 되었다!',
    bleeding: '당신은 피를 흘린다!',
    spinning: '주변이 빙글빙글 돈다!',
    somethingElse: '여기에 다른 무언가가 있다.',
    lockedChest: '이 상자는 잠겨 있고, 당신에게는 맞는 열쇠가 없다.',
    lockedDoor: '맞는 열쇠를 갖고 있지 않다.',
    noticed: '당신은 무언가를 눈치챘다.',
  },
  WndResurrect: {
    yes: '그래, 난 싸우겠어!',
    no: '아니, 포기할래',
  },
  HeroClass: {
    warrior: '전사',
    warriorPerk1: '전사는 11의 힘을 가지고 시작합니다.',
    warriorPerk2:
      '전사는 특별한 단검을 가지고 시작합니다. 이 무기는 나중에 재련하여 다른 근접 무기를 업그레이드하는데 쓸 수 있습니다.',
    warriorPerk3: '전사는 원거리 무기에 숙련되지 못합니다.',
    warriorPerk4: '전사는 어떤 음식이든 먹으면 약간의 체력을 회복합니다.',
    warriorPerk5: '전사는 힘의 물약을 식별한 채로 시작한다. ',
    mage: '마법사',
    magePerk1:
      '마법사는 특별한 마탄의 지팡이를 가지고 시작합니다. 이 지팡이는 나중에 다른 지팡이를 강화하기 위해 "마법 해체"를 사용할 수 있습니다.',
    magePerk2: '마법사는 지팡이가 더 빨리 충전됩니다.',
    magePerk3: '음식을 먹으면, 가방 안에 있는 모든 지팡이가 1스택 충전됩니다.',
    magePerk4: '마법사는 지팡이를 근접무기로 사용할 수 있습니다.',
    magePerk5: '마법사는 식별의 주문서를 식별한 채로 시작합니다.',
    rogue: '도적',
    roguePerk1: '도적은 그림자의 반지+1을 가지고 시작한다.',
    roguePerk4: '도적은숨겨진 함정이나 문을 찾아낼 확률이 높다.',
    roguePerk5: '도적은 음식 없이 더 오래 버틸 수 있다.',
    roguePerk6: '마법 지도 주문서를 식별한 채로 시작한다.',
    huntress: '사냥꾼',
    huntressPerk1: '사냥꾼은 15의 최대 체력을 가지고 시작합니다.',
    huntressPerk2: '사냥꾼은 강화 가능한 특별한 부메랑을 가지고 시작합니다.',
    huntressPerk3:
      '사냥꾼은 투척무기에 숙련되어, 자신의 현재 힘이 투척무기의 요구치보다 높을 경우 데미지에 보너스를 받습니다.',
    huntressPerk4: '사냥꾼은 이슬로부터 더 많은 양의 체력을 회복합니다.',
    huntressPerk5: '사냥꾼은 근처에 있는 적이 장애물 뒤에 숨어 있어도 인식할 수 있습니다.',
  },
  HeroSubClass: {
    gladiator: '검투사',
    gladiatorDesc:
      '근접 무기를 이용한 공격에 성공하면 _검투사_는 연타를 시작하고, 다음 공격이 성공할 때마다 추가로 데미지를 입힌다.',
    berserker: '광전사',
    berserkerDesc: '부상이 심하면, _광전사_는 광분 상태가 되며 공격력이 크게 상승한다.',
    warlock: '흑마법사',
    warlockDesc: '적을 죽이면, _흑마법사_는 적의 영혼을 흡수하여, 상처를 치료하고 허기를 채운다.',
    battlemage: '전투 마법사',
    battlemageDesc:
      ' _전투 마법사_는 지팡이를 들고 싸울 때 착용 중인 지팡이의 충전량에 비례한 추가 데미지를 입힙니다. 공격이 성공할 때 마다 착용 중인 지팡이의 충전량이 1씩 회복됩니다.',
    assassin: '암살자',
    assassinDesc: '기습 공격을 할 경우, _암살자_는 대상에게 추가 데미지를 가합니다.',
    freerunner: '프리러너',
    freerunnerDesc:
      '_프리러너_는 대부분의 몬스터보다 거의 두 배 가까이 빠르게 달릴 수 있습니다. 프리러너가 달리는 중에는 회피율이 크게 증가하지만, 그 조건으로 힘에 맞는 장비를 착용 중이며 굶주린 상태가 아니어야 합니다.',
    sniper: '저격수',
    sniperDesc:
      '_저격수_는 적의 갑옷의 취약점을 파악할 수 있어, 원거리 무기를 사용할 시 적의 방어를 효과적으로 무시할 수 있습니다.',
    warden: '숲지기',
    wardenDesc:
      '자연의 힘과 밀접한 교감은 _숲지기_에게 식물로부터 이슬과 씨앗을 수확할 수 있는 능력을 줍니다. 또한, 높게 자란 풀 위에 올라서면 일시적인 방어력 버프를 부여받습니다.',
  },
  Backpack: {
    name: '배낭',
  },
} satisfies Translation<typeof en, 'ko'>;
