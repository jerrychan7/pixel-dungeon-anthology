// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '이 {name} 은/는 일반 {tier}차 근접 무기입니다.-업그레이드시 +차수 데미지- ',
      upgraded: '이 {name} 은/는 향상된 {tier}차 근접 무기입니다.-업그레이드시 +차수 데미지- ',
      degraded: '이 {name} 은/는 하향된 {tier}차 근접 무기입니다.-업그레이드시 +차수 데미지- ',
    },
    damage: '평균 데미지는 타격당 {damage}입니다. ',
    typicalDamage:
      '일반적으로 평균 데미지는 타격 당 {damage}입니다 . 이것을 사용하기 위해서는 힘이 {str}가 필요합니다. ',
    tooHeavy: '아무래도 이 무기는 당신한테 너무 무겁습니다. ',
    balance: {
      fast: '이 무기는 보다 빠른 무기입니다. ',
      slow: '이 무기는 보다 느린 무기입니다. ',
      accurate: '이 무기는 보다 정확한 무기입니다. ',
      inaccurate: '이 무기는 보다 부정확한 무기입니다. ',
      fastAccurate: '이 무기는 보다 빠른 그리고 정확한 무기입니다. ',
      fastInaccurate: '이 무기는 보다 빠른 하지만 부정확한 무기입니다. ',
      slowAccurate: '이 무기는 보다 느린 하지만 정확한 무기입니다. ',
      slowInaccurate: '이 무기는 보다 느린 그리고 부정확한 무기입니다. ',
    },
    balancedSpeed: '밸런스를 속도에 맞췄다. ',
    balancedAccuracy: '밸런스를 정확도에 맞췄다. ',
    enchanted: '인챈트 되어 있음.',
    encumbered: '\n\n당신의 힘 수치가 부족하기 때문에 이 {name} 의 정확도와 속도가 감소합니다.',
    strong: '\n\n당신의 힘 수치를 초과하는 만큼 이 {name} 의 공격 피해량이 증가합니다.',
    held: '\n\n당신이 쥐고 있는 {name}의 준비가 완료되었습니다.',
    heldCursed:
      '\n\n당신이 쥐고 있는 {name}의 준비가 완료되었습니다., 그리고 이 저주때문에 당신은 전혀 움직일 수 없습니다.',
    lurking: '\n\n당신은 {name} 안에 숨어있는 악의적인 마법을 느낄 수 있습니다.',
  },
  BattleAxe: {
    name: '전투 도끼',
    info: '이 전투 도끼의 엄청난 스틸 헤드는 각각의 스트로크 뒤에 상당한 영향력을 줍니다.',
  },
  Dagger: {
    name: '단검',
    info: '낡은 나무 손잡이가 달린 단순한 단검입니다.',
  },
  Glaive: {
    name: '글레이브',
    info: '이 폴암은 막대기 끝에 날이 달려있는 구조 입니다.',
  },
  Knuckles: {
    name: '너클더스터',
    info: '이 너클은 쇠로된 조각이 주먹에 꼭 맞도록 만들어져 있습니다.',
  },
  Longsword: {
    name: '장검',
    info: '이 우뚝 솟은 칼날은 모든 동작에 그 무게를 실어 큰 피해를 입힙니다.',
  },
  Mace: {
    name: '메이스',
    info: '이 무기의 아이언 헤드는 상당한 피해를 입힙니다.',
  },
  Quarterstaff: {
    name: '육척봉',
    info: '단단한 나무로 만들어진 지팡이이며, 끝 부분에 금속으로 된 테로 둘러져 있습니다.',
  },
  ShortSword: {
    selectWeapon: '업그레이드할 무기를 고르세요',
    reforged: '다시 제련해서 당신의 {item} 를 숏소드로 업그레이드 합니다.',
    notBoomerang: '이 방법으로 부메랑을 업그레이드 할 수 없습니다.',
    name: '숏 소드',
    info: '이건 엄청 짧은데 단검보다도 몇 인치 짧습니다.',
  },
  Spear: {
    name: '창',
    info: '길쭉한 나무봉 끝에 날카로운 쇠가 붙어있습니다.',
  },
  Sword: {
    name: '검',
  },
  WarHammer: {
    name: '전쟁 망치',
    info: '몇몇 생물들은 이 납과 철로 우뚝솓아있는 무게감있는 타격을 버틸 수 있겠지만, 강인한 모험가는 이걸 효과적으로 사용할 수 있다.',
  },
} satisfies Translation<typeof en, 'ko'>;
