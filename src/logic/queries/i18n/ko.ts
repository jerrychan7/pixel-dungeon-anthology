// 韩语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 ko.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: '수정 상자',
    inside: '안에 {item}이(가) 보이지만, 상자를 열려면 황금 열쇠가 필요합니다.',
    unknown: '무엇이 있는지 알 수 없습니다.',
    nothing: '여긴 아무것도 없습니다.',
    sale: '판매 중: {item} - {price}g',
    chest: '보물 상자',
    lockedChest: '잠긴 보물 상자',
    tomb: '무덤',
    skeleton: '해골 잔해',
    wontKnow: '열기 전까진 안에 무엇이 들어있는지 알 수 없습니다!',
    owner:
      '이 고대 무덤 속엔 왠지 쓸만한 물건이 들어 있을 것 같습니다. 하지만 대부분 무덤 주인은 파헤쳐지는걸 싫어할 것입니다.',
    remains: '당신의 전임자의 잔해입니다. 귀중품이 있는지 뒤져 볼 만한 가치가 있어 보입니다.',
    needKey: '열어 보기 전에는 안에 뭐가 있는지 알 수 없습니다! 열려면 황금 열쇠가 필요합니다.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: '레벨 {level} 의 {className}',
  },
} satisfies Translation<typeof en, 'ko'>;
