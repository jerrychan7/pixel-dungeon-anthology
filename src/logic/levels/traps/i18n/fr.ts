// 法语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 fr.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: {
    trigger: 'Le piège émet un son perçant qui se réverbère dans le donjon !',
  },
  LightningTrap: {
    name: 'Piège de foudre',
    onDeath: "Vous avez été tué par une décharge d'un piège de foudre...",
  },
} satisfies Translation<typeof en, 'fr'>;
