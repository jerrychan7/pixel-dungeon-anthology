// 韩语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 ko.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Badges: {
    endorsed: '{badge} 뱃지를 획득했다.',
    newSuper: '새로운 슈퍼 뱃지 획득 : {badge}',
    new: '새로운 뱃지 획득 : {badge}',
  },
  Journal: {
    wellOfHealth: '회복의 우물',
    wellOfAwareness: '지식의 우물',
    wellOfTransmutation: '변환의 우물',
    alchemy: '연금술 솥',
    garden: '정원',
    statue: '움직이는 석상',
    ghost: '슬픈 유령',
    wandmaker: '지팡이 깎는 노인',
    troll: '트롤 대장장이',
    imp: '야심만만한 임프',
  },
  LevelChange: {
    nightMode: '조심하세요, 던전은 밤 중에 보다 더 위험하답니다.',
    chasm: '당신의 발걸음이 던전에 울려 퍼졌다.',
    water: '물 소리가 당신 주위에서 들려옵니다.',
    grass: '당신은 진한 풀 냄새를 맡았다.',
    secrets: '이 층엔 많은 비밀이 숨겨져 있는 것 같다...',
  },
  DeathSubject: {
    wandOfMagicMissile: '마탄의 마법 막대',
    wandOfLightning: '번개의 마법 막대',
    wandOfAvalanche: '낙석의 마법 막대',
    wandOfFirebolt: '화염 화살의 마법 막대',
  },
} satisfies Translation<typeof en, 'ko'>;
