// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  MeleeWeapon: {
    intro: {
      plain: '이 {name}은(는) {tier}단계 근접 무기입니다. ',
      upgraded: '이 {name}은(는) 강화된 {tier}단계 근접 무기입니다. ',
      degraded: '이 {name}은(는) 약화된 {tier}단계 근접 무기입니다. ',
      broken: '이 {name}은(는) 망가진 {tier}단계 근접 무기입니다. ',
    },
    damage: '평균 피해는 타격당 {damage}입니다. ',
    typicalDamage: '일반적으로 타격당 평균 {damage}의 피해를 주며, 보통 {str}의 힘이 필요합니다. ',
    tooHeavy: '아무래도 이 무기는 당신한테 너무 무겁습니다. ',
    balance: {
      fast: '꽤 빠른 무기입니다. ',
      slow: '꽤 느린 무기입니다. ',
      accurate: '꽤 정확한 무기입니다. ',
      inaccurate: '꽤 부정확한 무기입니다. ',
      fastAccurate: '꽤 빠르고 정확한 무기입니다. ',
      fastInaccurate: '꽤 빠르지만 부정확한 무기입니다. ',
      slowAccurate: '꽤 느리지만 정확한 무기입니다. ',
      slowInaccurate: '꽤 느리고 부정확한 무기입니다. ',
    },
    balancedSpeed: '밸런스를 속도에 맞췄습니다. ',
    balancedAccuracy: '밸런스를 정확도에 맞췄습니다. ',
    enchanted: '마법이 부여되어 있습니다.',
    encumbered: '\n\n당신의 힘 수치가 부족하기 때문에 이 {name}의 정확도와 속도가 감소합니다.',
    strong: '\n\n당신의 힘 수치를 초과하는 만큼 이 {name}의 공격 피해량이 증가합니다.',
    held: '\n\n당신은 {name}을(를) 쥐고 있습니다.',
    heldCursed: '\n\n당신은 {name}을(를) 쥐고 있으며, 저주받은 물건이라 손에서 놓을 수 없습니다.',
    lurking: '\n\n당신은 {name} 안에 숨어있는 악의적인 마법을 느낄 수 있습니다.',
  },
  BattleAxe: {
    name: '전투 도끼',
    info: '거대한 강철 전투 도끼날이 휘두를 때마다 묵직한 힘을 실어 줍니다.',
  },
  Dagger: {
    name: '단검',
    info: '낡은 나무 손잡이가 달린 단순한 단검입니다.',
  },
  Glaive: {
    name: '글레이브',
    info: '이 폴암은 막대기 끝에 날이 달려있는 구조입니다.',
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
    selectWeapon: '강화할 무기를 고르세요',
    reforged: '숏 소드를 재련해 당신의 {item}을(를) 강화했습니다.',
    notBoomerang: '이 방법으로 부메랑을 강화할 수 없습니다.',
    name: '숏 소드',
    info: '이건 엄청 짧은데 단검보다도 몇 인치 짧습니다.',
  },
  Spear: {
    name: '창',
    info: '길쭉한 나무봉 끝에 날카로운 쇠가 붙어있습니다.',
  },
  Sword: {
    name: '검',
    info: '면도날처럼 날카로운 강철 검날이 믿음직스럽게 빛납니다.',
  },
  WarHammer: {
    name: '전쟁 망치',
    info: '이 납과 강철로 된 거대한 망치의 강타를 견딜 수 있는 생물은 거의 없지만, 가장 강인한 모험가만이 이것을 효과적으로 사용할 수 있습니다.',
  },
} satisfies Translation<typeof en, 'ko'>;
