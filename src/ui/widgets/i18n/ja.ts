// ja 的译文。自译。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: '空き',
    depth: '{depth}階',
    strength: '力{strength}',
    strengthTypical: '力{strength}（標準値）',
    tooHeavy: '重すぎる',
    level: 'レベル{level}',
    equipped: '装備中',
    cursed: '呪われている',
    unidentified: '未識別',
    durability: '耐久{green}/{total}',
    broken: '壊れた',
    separator: '、',
  },
} satisfies Translation<typeof en, 'ja'>;
