// Ελληνικά。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 el.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Death: { name: '{item} ολέθρου' },
  Fire: { name: '{item} ανάφλεξης' },
  Horror: { name: '{item} φοβέρας' },
  Instability: { name: '{item} αστάθειας' },
  Leech: { name: '{item} αφαίμαξης' },
  Luck: { name: '{item} καλοτυχίας' },
  Paralysis: { name: '{item} παράλυσης' },
  Poison: { name: '{item} δηλητηρίου' },
  Shock: { name: '{item} ηλεκτροπληξίας' },
  Slowness: { name: '{item} ψύχους' },
  Tempering: { name: '{item} σκλήρυνσης' },
} satisfies Translation<typeof en, 'el'>;
