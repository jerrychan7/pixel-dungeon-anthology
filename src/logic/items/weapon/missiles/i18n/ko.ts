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
  },
  Dart: {
    name: '다트',
  },
  IncendiaryDart: {
    name: '인화성 다트',
    info: '이 다트끝에 있는 스파이크는 목표물에 도달하면 화려한 불꽃을 내며 폭발하도록 설계되어 있습니다.',
  },
  Javelin: {
    name: '투창',
  },
  MissileWeapon: {
    title: '원거리 무기',
    yes: '그래, 뭘 하려는지 알고 있다',
    no: '아니, 생각을 바꿨어',
    sure: '정말로 이걸 근접 무기로 장착하시겠습니까?',
    average: '\n\n평균 데미지는 타격당 {damage} 포인트와 같다. ',
    encumbered: '당신의 부족한 힘 수치 때문에 {name} 의 정확도와 공격속도가 감소됩니다.',
    strong: '당신의 초과한 힘 수치 만큼 {name} 의 데미지가 증가합니다.',
    held: '\n\n당신이 쥐고 있는 {name} 의 준비가 완료되었습니다.',
  },
  Shuriken: {
    name: '수리검',
  },
  Tamahawk: {
    name: '토마호크',
  },
} satisfies Translation<typeof en, 'ko'>;
