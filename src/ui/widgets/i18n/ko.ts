// ko 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 ko.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: '없음',
    depth: '{depth}층',
    strength: '힘 {strength}',
    strengthTypical: '힘 {strength} (일반)',
    tooHeavy: '너무 무거움',
    level: '레벨 {level}',
    equipped: '착용 중',
    cursed: '저주받음',
    unidentified: '미감정',
    durability: '내구도 {total} 중 {green}',
    broken: '망가짐',
    separator: ', ',
  },
} satisfies Translation<typeof en, 'ko'>;
