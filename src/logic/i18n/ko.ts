// 韩语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 ko.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: '{badge} 배지를 획득했습니다.',
    newSuper: '새로운 슈퍼 배지 획득 : {badge}',
    new: '새로운 배지 획득 : {badge}',
  },
  GameQueries: {
    itemGone: '아이템이 이미 없어졌습니다',
  },
  Journal: {
    wellOfHealth: '체력의 우물',
    wellOfAwareness: '지식의 우물',
    wellOfTransmutation: '변환의 우물',
    sacrificialFire: '제물의 방',
    alchemy: '연금술 솥',
    garden: '정원',
    statue: '움직이는 석상',
    ghost: '슬픈 유령',
    wandmaker: '지팡이 깎는 노인',
    troll: '트롤 대장장이',
    imp: '야심만만한 임프',
  },
  LevelChange: {
    welcome: '픽셀 던전 {depth}층에 오신 것을 환영합니다!',
    welcomeBack: '픽셀 던전 {depth}층에 다시 오신 것을 환영합니다!',
    nightMode: '조심하세요, 던전은 밤 중에 보다 더 위험하답니다.',
    chasm: '당신의 발걸음이 던전에 울려 퍼졌습니다.',
    water: '물 소리가 당신 주위에서 들려옵니다.',
    grass: '당신은 진한 풀 냄새를 맡았습니다.',
    secrets: '이 층엔 많은 비밀이 숨겨져 있는 것 같습니다...',
  },
} satisfies Translation<typeof en, 'ko'>;
