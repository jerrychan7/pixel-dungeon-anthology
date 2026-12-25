// zh-Hant 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 zh-Hant.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: '無',
    depth: '第{depth}層',
    strength: '力量{strength}',
    strengthTypical: '力量{strength}（通常值）',
    tooHeavy: '太重',
    level: '等級{level}',
    equipped: '已裝備',
    cursed: '受詛咒',
    unidentified: '未鑑定',
    durability: '耐久{green}/{total}',
    broken: '損壞',
    separator: '，',
  },
} satisfies Translation<typeof en, 'zh-Hant'>;
