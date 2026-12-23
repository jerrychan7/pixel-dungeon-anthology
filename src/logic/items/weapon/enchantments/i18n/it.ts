// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} letale',
  },
  Fire: {
    name: '{item} di fiamma',
  },
  Horror: {
    name: '{item} inquietante',
  },
  Instability: {
    name: '{item} instabile',
  },
  Leech: {
    name: '{item} del vampiro',
  },
  Luck: {
    name: '{item} della fortuna',
  },
  Paralysis: {
    name: '{item} stordente',
  },
  Poison: {
    name: '{item} del veleno',
  },
  Shock: {
    name: '{item} folgorante',
  },
  Slow: {
    name: '{item} agghiacciante',
  },
  Tempering: {
    name: '{item} di tempra',
  },
} satisfies Translation<typeof en, 'it'>;
