// ja 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ja.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: '金の鍵',
    info: 'この金の鍵の切り込みは小さく、複雑だ。もしかしたら、どこかのチェストの鍵を開けることができるかもしれない。',
  },
  IronKey: {
    fromDepth: '{depth} 階層の鉄の鍵',
    name: '鉄の鍵',
    info: 'この古い鉄の鍵は歯がすり減っており、ぼろぼろの革のストラップは時代の流れを感じさせる。どんな扉なら開けられるのだろう？',
  },
  SkeletonKey: {
    name: '骸骨の万能鍵',
    info: 'これは厳粛な鍵だ: 頭がドクロの形をしている。おそらく、何か重大なドアを開けることができるのだろう。',
  },
} satisfies Translation<typeof en, 'ja'>;
