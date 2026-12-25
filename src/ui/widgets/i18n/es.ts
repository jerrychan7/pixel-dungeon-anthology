// es 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: 'nada',
    depth: 'piso {depth}',
    strength: 'fuerza {strength}',
    strengthTypical: 'fuerza {strength} (típica)',
    tooHeavy: 'demasiado pesado',
    level: 'nivel {level}',
    equipped: 'en uso',
    cursed: 'con maldición',
    unidentified: 'sin identificar',
    durability: 'durabilidad {green} de {total}',
    broken: 'se rompió',
    separator: ', ',
  },
} satisfies Translation<typeof en, 'es'>;
