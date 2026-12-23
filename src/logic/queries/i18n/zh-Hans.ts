// 中文。取自 pd.ignore 下几个仓库的简体中文（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hans.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: '水晶宝箱',
    inside: '你看得见里面的{item}，但你需要一枚金钥匙才能打开它。',
    unknown: '你不清楚那里有什么。',
    nothing: '这里什么都没有。',
    sale: '出售：{item} - {price}金币',
    chest: '宝箱',
    lockedChest: '上锁的宝箱',
    tomb: '坟墓',
    skeleton: '遗骸',
    wontKnow: '打开前你是看不见里面有什么的！',
    owner: '这个坟墓里或许埋葬着一些有用的东西，但墓主肯定是不会让你拿走的。',
    remains: '你的某个先辈存在过的唯一证明。或许能找到点什么值钱的东西。',
    needKey: '打开前你是看不见里面有什么的！你需要一枚金钥匙才能打开它。',
    mobStatus: '{status}。',
  },
  heroSheet: {
    title: '{level}级{className}',
  },
} satisfies Translation<typeof en, 'zh-Hans'>;
