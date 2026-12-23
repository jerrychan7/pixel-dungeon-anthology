// ko 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: '열쇠고리',
    info: '이것은 열쇠들이 가방에서 자리를 차지하지 않도록, 따로 보관할 수 있는 구리로 된 열쇠고리 입니다.',
  },
  ScrollHolder: {
    name: '주문서 보관함',
    info: '이 관 형태의 보관함에 두루마리를 보관할 수 있습니다. 이 보관함은 공간을 절약하고 화재로부터 두루마리를 보호합니다.',
  },
  SeedPouch: {
    name: '씨앗 주머니',
    info: '이 작은 벨벳 주머니는 씨앗들을 저장할 수 있습니다. 매우 편리합니다.',
  },
  WandHolster: {
    name: '마법 막대 보관함',
    info: '이 얇은 마법 막대 보관함은 이국적인 동물의 가죽으로 만들었습니다. 이것은 당신에게 {size}개의 마법 막대를 보관할 수 있게 해줍니다.',
  },
} satisfies Translation<typeof en, 'ko'>;
