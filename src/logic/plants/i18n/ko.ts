// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Plant: {
    info: '{plant}을(를) 심고 싶은 곳에 이 씨앗을 던지십시오.\n\n{desc}',
    seedOf: '{plant}의 씨앗',
  },
  Dreamweed: {
    name: '꿈결초',
    desc: '꿈결초를 만진다면 반짝이는 혼란 가스를 뿜어낼 것입니다.',
  },
  Earthroot: {
    name: '뱀뿌리',
    desc: '생명체가 뱀뿌리를 만지면, 뱀뿌리의 뿌리가 그 생명체 주위에 자연의 갑옷을 만들어 줄 것입니다.',
  },
  EarthrootArmor: {
    name: '자연의 갑옷',
  },
  Fadeleaf: {
    name: '미명초',
    desc: '미명초를 건드리는 생물체는 현재 층의 무작위 위치로 공간이동됩니다.',
  },
  Firebloom: {
    name: '화염초',
    desc: '무언가가 화염초를 건드리면, 꽃이 폭발하여 주변을 불꽃으로 뒤덮습니다.',
  },
  Icecap: {
    name: '눈꽃송이',
    desc: '눈꽃송이를 만진다면 근처의 모든 것을 얼려버리는 꽃가루를 뿜어낼 것입니다.',
  },
  Rotberry: {
    name: '썩은열매',
    desc: '이 나무 열매의 맛은 달콤합니다. 달콤한 죽음의 맛이죠.',
    roar: '그 씨앗은 으르렁하는 소리를 내었고, 그 소리는 던전 전체로 퍼져나갔습니다.',
  },
  Sorrowmoss: {
    name: '슬픔이끼',
    desc: '슬픔이끼(사실 진짜 이끼류는 아닙니다)의 칼날 같은 꽃잎에는 치명적인 독이 발라져 있습니다.',
  },
  Sungrass: {
    name: '태양초',
    desc: '태양초는 그 수액의 회복 효과로 유명합니다.',
  },
  SungrassHealth: {
    name: '자연의 치료',
  },
} satisfies Translation<typeof en, 'ko'>;
