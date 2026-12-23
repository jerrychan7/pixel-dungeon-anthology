// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'Llavero',
    info: 'Es un llavero de cobre que te permite mantener tus llaves separadas del resto de tus pertenencias.',
  },
  ScrollHolder: {
    name: 'contenedor de pergaminos',
    info: 'Puedes poner cualquier cantidad de pergaminos en este estuche. Ahorra espacio en tu mochila y protege los pergaminos del fuego.',
  },
  SeedPouch: {
    name: 'bolsa de semillas',
    info: 'Esta pequeña bolsa de terciopelo te permite guardar dentro cualquier cantidad de semillas. Muy útil.',
  },
  WandHolster: {
    name: 'funda para varita',
    info: 'Esta delgada funda está hecha de cuero de un exótico animal. Permite llevar hasta {size} varitas.',
  },
} satisfies Translation<typeof en, 'es'>;
