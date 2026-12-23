// 捷克语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7，GPLv3），其余自译、未经母语者审校。
// 每一条取自哪里见同目录的 cs.sources.ts。没有译文的键显示英文。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'Zlatý klíč',
    info: 'Zuby na tomto zlatém klíči jsou drobné a složité. Možná otevře zámek nějaké truhly?',
  },
  IronKey: {
    fromDepth: 'železný klíč z podlaží {depth}',
    name: 'Železný klíč',
    info: 'Výřezy na tomto starém železném klíči jsou velmi opotřebované. Stejně tak i jeho kožená šňůrka. Jaké dveře by mohl asi otevřít?',
  },
  SkeletonKey: {
    name: 'Kostěný klíč',
    info: 'Tenhle klíč vypadá vážně: jeho hlavice má tvar lebky. Nejspíš otevírá nějaké vážné dveře.',
  },
} satisfies Translation<typeof en, 'cs'>;
