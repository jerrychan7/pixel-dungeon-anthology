// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: { name: 'ölümcül {item}' },
  Fire: { name: 'alevli {item}' },
  Horror: { name: 'ürkünç {item}' },
  Instability: { name: 'dengesiz {item}' },
  Leech: { name: 'vampirik {item}' },
  Luck: { name: 'şanslı {item}' },
  Paralysis: { name: 'felç eden {item}' },
  Poison: { name: 'zehirli {item}' },
  Shock: { name: 'şok edici {item}' },
  Slowness: { name: 'buz gibi {item}' },
  Tempering: { name: 'tavlanmış {item}' },
} satisfies Translation<typeof en, 'tr'>;
