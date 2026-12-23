// pt-BR 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'chaveiro',
    info: 'Este é um chaveiro de cobre, que lhe permite manter todas as suas chaves separadamente do resto de seus pertences.',
  },
  ScrollHolder: {
    name: 'canudo de pergaminhos',
    info: 'Você pode colocar qualquer número de pergaminhos neste recipiente tubular. Ele economiza espaço em sua mochila e protege pergaminhos do fogo.',
  },
  SeedPouch: {
    name: 'bolsa de sementes',
    info: 'Esta pequena bolsa de veludo permite armazenar qualquer quantidade de sementes dentro. É muito conveniente.',
  },
  WandHolster: {
    name: 'estojo de varinhas',
    info: 'Este suporte fino é feito de couro de algum animal exótico. Ele permite levar de forma compacta até {size} varinhas.',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
