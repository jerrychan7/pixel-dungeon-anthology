// 巴西葡萄牙语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 pt-BR.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: 'A armadilha emite um som perfurante que ecoa por toda a masmorra!',
  },
  LightningTrap: {
    name: 'Armadilha de raios',
    onDeath: 'Você foi morto por uma descarga de armadilha de raios...',
  },
} satisfies Translation<typeof en, 'pt-BR'>;
