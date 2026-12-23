// 西班牙语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 es.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  AlarmTrap: { trigger: '¡La trampa emite un sonido penetrante que hace eco en toda la mazmorra!' },
  LightningTrap: {
    name: 'trampa eléctrica',
    onDeath: 'Has muerto por la descarga de una trampa eléctrica...',
  },
} satisfies Translation<typeof en, 'es'>;
