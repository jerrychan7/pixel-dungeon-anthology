// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify: 'Ya conoces bien este objeto ({item}) y lo identificas: {result}.',
    incompatible:
      '¡La interacción con diferentes tipos de magia ha anulado el encantamiento de esta arma!',
    broken: '{item} (se rompió) :{str}',
  },
} satisfies Translation<typeof en, 'es'>;
