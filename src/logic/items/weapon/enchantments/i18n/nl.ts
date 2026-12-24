// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: {
    name: '{item} van de dood',
  },
  Fire: {
    name: '{item} van vuur',
  },
  Horror: {
    name: '{item} van gruwel',
  },
  Instability: {
    name: '{item} van onstabiliteit',
  },
  Leech: {
    name: '{item} van de vampier',
  },
  Luck: {
    name: '{item} van geluk',
  },
  Paralysis: {
    name: '{item} van verdoving',
  },
  Poison: {
    name: '{item} van gif',
  },
  Shock: {
    name: '{item} van schokken',
  },
  Slowness: {
    name: '{item} van kilte',
  },
  Tempering: {
    name: '{item} van harding',
  },
} satisfies Translation<typeof en, 'nl'>;
