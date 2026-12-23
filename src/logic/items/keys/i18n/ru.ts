// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'золотой ключ',
    info: 'Засечки на этом ключе имеют миниатюрную, замысловатую форму. Наверное, он подойдёт к какому-нибудь сундуку?',
  },
  IronKey: {
    fromDepth: 'железный ключ с {depth} этажа',
    name: 'железный ключ',
    info: 'Бородка этого ключа уже изношена, а кожаный ремешок очень старый. Интересно, какую дверь им можно открыть?',
  },
  SkeletonKey: {
    name: 'костяной ключ',
    info: 'Весьма внушительный ключ: с головкой в форме черепа. Пожалуй, он смог бы открыть некую внушительную дверь.',
  },
} satisfies Translation<typeof en, 'ru'>;
