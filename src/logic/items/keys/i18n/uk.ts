// uk 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'золотий ключ',
    info: 'Насічки на цьому золотому ключі дрібні та хитромудрі. Може, він відмикає замок якоїсь скрині?',
  },
  IronKey: {
    fromDepth: 'залізний ключ із поверху {depth}',
    name: 'залізний ключ',
    info: 'Зазубрини на цьому старовинному залізному ключі сильно зношені; його шкіряний ремінець пошкоджений часом. Які двері він може відчинити?',
  },
  SkeletonKey: {
    name: 'скелетний ключ',
    info: 'Цей ключ має поважний вигляд: його голівка у формі черепа. Мабуть, він відмикає якісь поважні двері.',
  },
} satisfies Translation<typeof en, 'uk'>;
