// uk 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 uk.sources.ts。2026-12-24 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'кільце для ключів',
    info: 'Це мідне кільце для ключів дозволяє зберігати всі ключі окремо від решти речей.',
  },
  ScrollHolder: {
    name: 'футляр для сувоїв',
    info: 'У цей тубус можна покласти скільки завгодно сувоїв. Він заощаджує місце в рюкзаку та береже сувої від вогню.',
  },
  SeedPouch: {
    name: 'мішечок для насіння',
    info: 'Маленький оксамитовий мішечок вмістить будь-яку кількість насіння. Дуже корисна річ.',
  },
  WandHolster: {
    name: 'пенал для паличок',
    info: 'Цей тонкий пенал зроблено зі шкіри якоїсь екзотичної тварини. У ньому зручно носити до {size} паличок.',
  },
} satisfies Translation<typeof en, 'uk'>;
