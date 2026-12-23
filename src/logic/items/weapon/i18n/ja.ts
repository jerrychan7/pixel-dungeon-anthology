// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify: 'あなたは今 {item} を識別するために十分精通している。これは {result} だ。',
    incompatible: '異なる魔法の相互作用によってエンチャントは武器から消え去ってしまった！',
    broken: '壊れた{item} :{str}',
  },
} satisfies Translation<typeof en, 'ja'>;
