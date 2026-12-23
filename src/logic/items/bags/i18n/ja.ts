// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'キーホルダー',
    info: 'これは銅製のキーホルダーで、すべての鍵を他の持ち物とは別に保管できる。',
  },
  ScrollHolder: {
    name: '巻物入れ',
    info: 'この筒状の容器には、巻物を何枚でも入れることが出来る。バックパックの場所を取らず、入れた巻物を火から守ることも出来る。',
  },
  SeedPouch: {
    name: 'シードポーチ',
    info: 'この小さなベルベットのポーチは、いくつでも種をいれることが出来る。とても便利だ。',
  },
  WandHolster: {
    name: 'ワンドホルスター',
    info: 'エキゾチックな動物の革を使用したスリムなホルダー。 {size} 本までの杖をコンパクトに収納することが出来る。',
  },
} satisfies Translation<typeof en, 'ja'>;
