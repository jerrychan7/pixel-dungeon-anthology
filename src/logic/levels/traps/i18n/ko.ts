// 韩语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 ko.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: '함정이 던전 전체에 울려퍼지는 꿰뚫는 듯한 소리를 냈습니다!',
  },
  LightningTrap: {
    name: '번개 함정',
    onDeath: '당신은 번개 함정의 방전으로 사망했습니다...',
  },
} satisfies Translation<typeof en, 'ko'>;
