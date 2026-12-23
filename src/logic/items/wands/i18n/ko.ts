// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Wand: {
    wood: '이 가는 {wood} 마법 막대는 오래된 것 같습니다. 사용했을 때 어떤 일이 일어날까요?',
    damage: '이 마법 막대를 근접무기로 사용할때 평균 데미지는 타격당 {damage} 입니다.',
    weapon: '당신은 이 마법 막대를 근접 무기로 사용할 수 있습니다.',
    fizzles: '당신의 마법 막대가 지글거리는 것을 보아 충전량이 바닥난 것 같습니다.',
    selfTarget: '당신은 스스로를 겨냥할 수 없다.',
    prompt: '공격할 방향을 선택하세요.',
    unknownName: '{wood} 마법봉',
    woods: {
      holly: '호랑가시나무',
      yew: '주목나무',
      ebony: '흑단',
      cherry: '벚나무',
      teak: '티크나무',
      rowan: '마가목',
      willow: '버드나무',
      mahogany: '마호가니',
      bamboo: '대나무',
      purpleheart: '베니어재',
      oak: '오크나무',
      birch: '자작나무',
    },
  },
  WandOfAmok: {
    name: '광란의 마법 막대',
    nothing: '아무일도 일어나지 않았습니다.',
  },
  WandOfAvalanche: {
    name: '낙석의 마법 막대',
    info: '마법 막대의 발사체가 벽(또는 다른 물체)에 적중한다면 낙석을 일으킬 것이고, 영향을 받는 지역의 모든 생물에게 피해와 기절을 초래할 것입니다.',
  },
  WandOfBlink: {
    name: '점멸의 마법 막대',
    info: '이 마법 막대는 당신이 선택한 방향으로 순간이동 할 수 있게 해 줄 것입니다. 생물과 멈춰있는 장애물은 순간이동을 방해할 것입니다.',
  },
  WandOfDisintegration: {
    name: '붕괴의 마법 막대',
    info: '이 마법 막대는 파괴적인 힘을 지닌 광선을 내뿜어 경로 상의 모든 생물을 꿰뚫을 것입니다. 많은 대상이 맞을수록, 더 많은 피해를 줄 것입니다.',
  },
  WandOfFirebolt: {
    name: '화염 화살의 마법 막대',
    info: '이 마법 막대는 마법의 화염 폭발을 일으킵니다. 가연성 지형에 불을 붙일 것이며, 맞은 생명체는 피해와 함께 불에 타오를 것입니다.',
  },
  WandOfFlock: {
    baa1: '메에!',
    baa2: '메에?',
    baa3: '메에!',
    name: '양떼의 마법 막대',
    sheep: '양',
  },
  WandOfLightning: {
    name: '번개의 마법 막대',
    killed: '당신은 당신이 발사한 번개에 맞아 죽었다...',
  },
  WandOfMagicMissile: {
    selectWand: '강화시킬 마법 막대를 선택하세요.',
    disenchanted:
      '마탄의 마법 막대에 부여된 마법을 분해하고 그것의 정수로 당신의 {item}를 강화시켰습니다.',
    name: '마탄의 마법 막대',
    killed: '마탄의 마법 막대로 자기 자신을 죽였습니다...',
  },
  WandOfPoison: {
    name: '맹독의 마법 막대',
    nothing: '아무일도 일어나지 않았습니다.',
  },
  WandOfReach: {
    transported: '당신은 마법으로 {item} 를 당신의 가방에 넣었다.',
  },
  WandOfRegrowth: {
    name: '재성장의 마법 막대',
    nothing: '아무일도 일어나지 않았습니다.',
    info: '"한 생명이 죽으면 또 다른 생명이 태어나는 법... 그리고 영원한 순환은 언제나 계속될지니!"',
  },
  WandOfSlowness: {
    name: '둔화의 마법 막대',
    nothing: '아무일도 일어나지 않았습니다.',
    info: '이 마법 막대는 생물체의 공격 속도와 이동 속도를 효과가 끝날 때까지 절반으로 줄여버릴 것입니다.',
  },
  WandOfTeleportation: {
    name: '순간이동의 마법 막대',
    teleported: '{name}이/가 {target}를 어딘가로 순간이동시켰습니다.',
    nothing: '아무일도 일어나지 않았습니다.',
    info: '이 마법 막대에서 나온 광선은 생물체의 의지와 상관없이 현재 층의 무작위 장소로 순간이동시킬 것입니다',
  },
} satisfies Translation<typeof en, 'ko'>;
