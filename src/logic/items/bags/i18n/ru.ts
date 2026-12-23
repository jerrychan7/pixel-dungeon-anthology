// ru 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 ru.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'кольцо для ключей',
    info: 'Это медное кольцо для ключей позволит хранить все твои ключи отдельно от остальных вещей.',
  },
  ScrollHolder: {
    name: 'футляр для свитков',
    info: 'В этот футляр может поместиться любое количество свитков. Он освободит место в твоём рюкзаке и защитит свитки от огня.',
  },
  SeedPouch: {
    name: 'мешочек для семян',
    info: 'Этот маленький бархатный мешочек вмещает любое количество семян. Полезная вещь.',
  },
  WandHolster: {
    name: 'чехол для палочек',
    info: 'Изящное изделие, сработанное из кожи экзотического зверя, уместит в себе волшебные палочки в количестве до {size}.',
  },
} satisfies Translation<typeof en, 'ru'>;
