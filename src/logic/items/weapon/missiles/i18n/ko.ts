// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: '부메랑',
    info: '이 구부러진 나무 부메랑은 적에게 던지면 던진 사람의 손으로 되돌아옵니다.',
  },
  CurareDart: {
    name: '큐라레 다트',
    info: '이 작고 사악한 다트는 많은 피해를 주지 않지만 대상을 마비시켜 잠시동안 무력화되게 할 수 있습니다.',
  },
  Dart: {
    name: '다트',
    info: '이 단순한 금속 가시는 똑바로 날아가도록 무게가 맞춰져 있어, 손목을 튕기는 것만으로 사냥감을 찌릅니다.',
  },
  IncendiaryDart: {
    name: '인화성 다트',
    info: '이 다트끝에 있는 스파이크는 목표물에 도달하면 화려한 불꽃을 내며 폭발하도록 설계되어 있습니다.',
  },
  Javelin: {
    name: '투창',
    info: '이 긴 금속 창은 날아가는 동안 끝의 뾰족한 촉이 가장 앞을 향하도록 무게가 맞춰져 있습니다.',
  },
  MissileWeapon: {
    title: '원거리 무기',
    yes: '그래, 뭘 하려는지 알고 있다',
    no: '아니, 생각을 바꿨어',
    sure: '정말로 이걸 근접 무기로 장착하시겠습니까?',
    average: '\n\n평균 피해는 타격당 {damage} 포인트와 같습니다. ',
    encumbered: '당신의 부족한 힘 수치 때문에 {name}의 정확도와 공격속도가 감소됩니다.',
    strong: '당신의 초과한 힘 수치 만큼 {name}의 피해가 증가합니다.',
    held: '\n\n당신이 쥐고 있는 {name}의 준비가 완료되었습니다.',
  },
  Shuriken: {
    name: '수리검',
    info: '면도날 같은 칼날이 달린 별 모양의 금속 조각은 목표에 맞으면 큰 피해를 줍니다. 연달아 매우 빠르게 던질 수 있습니다.',
  },
  Tamahawk: {
    name: '토마호크',
    info: '이 던지는 도끼는 무겁진 않지만 사용하는데 꽤 많은 힘이 필요합니다.',
  },
} satisfies Translation<typeof en, 'ko'>;
