// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ItemSlot: {
    empty: 'vuoto',
    depth: 'piano {depth}',
    strength: 'forza {strength}',
    strengthTypical: 'forza {strength} (tipica)',
    tooHeavy: 'troppo pesante',
    level: 'livello {level}',
    equipped: 'in uso',
    cursed: 'con maledizione',
    unidentified: 'da identificare',
    durability: 'durabilità {green} di {total}',
    broken: 'fuori uso',
    separator: ', ',
  },
} satisfies Translation<typeof en, 'it'>;
