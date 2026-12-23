// 繁体中文。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 zh-Hant.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    unknown: '你不知道那裡有什麼。',
    nothing: '那裏甚麼也沒有。',
    chest: '寶箱',
    lockedChest: '上鎖的寶箱',
    tomb: '墳墓',
    skeleton: '遺骸',
    wontKnow: '打開前你是看不見裡面有什麼的!',
    owner: '這個墳墓裡或許埋葬著一些有用的東西，但墓主肯定是不會讓你拿走的。',
    remains: '你的某個先輩存在過的唯一證明。或許能找到點什麼值錢的東西。',
    mobStatus: '{status}。',
  },
  heroSheet: {
    title: '{level}級{className}',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
