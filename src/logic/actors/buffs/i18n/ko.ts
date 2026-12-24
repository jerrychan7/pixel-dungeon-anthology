// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Amok: {
    name: '광란',
  },
  Barkskin: {
    name: '나무껍질',
  },
  Bleeding: {
    name: '출혈',
    death: '당신은 과다출혈로 죽었습니다...',
  },
  Blindness: {
    name: '실명',
  },
  Burning: {
    burnsUp: '{item}이(가) 불타 없어졌습니다!',
    death: '당신은 불타 사망했습니다...',
    name: '연소',
  },
  Charm: {
    name: '매혹',
  },
  Combo: {
    hit: '{count} 연속 명중!',
    name: '연속 타격',
  },
  Cripple: {
    name: '불구',
  },
  Disguise: {
    warrior: '전사로 변장',
    mage: '마법사로 변장',
    rogue: '도적으로 변장',
    huntress: '사냥꾼으로 변장',
  },
  Frost: {
    name: '빙결',
  },
  Fury: {
    name: '격노',
  },
  GasesImmunity: {
    name: '가스 면역',
  },
  Hunger: {
    hungry: '당신은 배가 고픕니다.',
    starving: '당신은 너무 굶주렸습니다!',
    death: '당신은 굶어 죽었습니다...',
    hungryName: '배고픔',
    starvingName: '굶주림',
  },
  Invisibility: {
    name: '투명화',
  },
  Levitation: {
    name: '부유',
  },
  Light: {
    name: '발광',
  },
  MindVision: {
    name: '심안',
  },
  Ooze: {
    killed: '{name}에 의해 죽었습니다...',
    name: '산성 점액',
  },
  Paralysis: {
    name: '마비',
  },
  Poison: {
    name: '중독',
    death: '당신은 중독사했습니다...',
  },
  Rage: {
    name: '분노로 눈이 멂',
  },
  Roots: {
    name: '속박',
  },
  Shadows: {
    name: '그림자 숨기',
  },
  Slow: {
    name: '감속',
  },
  SnipersMark: {
    name: '저격수의 표식',
  },
  Terror: {
    name: '공포',
  },
  Vertigo: {
    name: '현기증',
  },
  Weakness: {
    name: '약화',
  },
} satisfies Translation<typeof en, 'ko'>;
