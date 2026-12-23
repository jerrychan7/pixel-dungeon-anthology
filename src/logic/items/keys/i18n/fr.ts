// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'clef dorée',
    info: 'Les encoches de cette clé dorée sont petites et complexes. Peut-être que ça peut ouvrir une serrure de coffre ?',
  },
  IronKey: {
    fromDepth: 'Clé de fer du {depth}e étage',
    name: 'clef en fer',
    info: "Les rainures sur cette vieille clef en fer sont bien usées ; le cuir recouvrant sa tête se décompose avec l'âge. Quelle porte pourrait-elle bien ouvrir ?",
  },
  SkeletonKey: {
    name: 'clef squelette',
    info: 'Cette clé doit être importante : son anneau est taillé en forme de crâne. Elle ouvre sûrement une porte importante.',
  },
} satisfies Translation<typeof en, 'fr'>;
