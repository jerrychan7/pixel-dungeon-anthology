// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: 'chave dourada',
    info: 'Os entalhes nesta chave dourada são minúsculos e intrincados. Talvez ela possa abrir a fechadura de algum baú?',
  },
  IronKey: {
    fromDepth: 'chave de ferro do nível {depth}',
    name: 'chave de ferro',
    info: 'Os entalhes nesta chave de ferro antiga estão bem desgastados; seu cordão de couro está desgastado pela idade. Que porta poderia abrir?',
  },
  SkeletonKey: {
    name: 'chave de crânio',
    info: 'Esta chave parece importante: sua cabeça tem a forma de uma caveira. Provavelmente, ele pode abrir alguma porta importante.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
