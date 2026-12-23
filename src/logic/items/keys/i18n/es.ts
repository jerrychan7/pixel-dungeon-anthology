// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'llave dorada',
    info: 'Las muescas en esta llave dorada son pequeñas y complejas. ¿Podría abrir algún tipo de cofre?',
  },
  IronKey: {
    fromDepth: 'llave de hierro de la profundidad {depth}',
    name: 'llave de acero',
    info: 'Las muescas en esta antigua llave de hierro están bien gastadas; Su cordón de cuero está maltratado por la edad. ¿Qué puerta podría abrir?',
  },
  SkeletonKey: {
    name: 'llave maestra',
    info: 'Esta llave parece importante: la parte superior tiene la forma de una calavera. Seguramente pueda abrir algunas puertas importantes.',
  },
} satisfies Translation<typeof en, 'es'>;
