// Ελληνικά。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 el.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify: 'Έχεις εξοικειωθεί αρκετά με το όπλο σου ({item}). Είναι {result}.',
    incompatible: 'Η αλληλεπίδραση διαφόρων ειδών μαγείας εξάλειψε τη μαγική ενίσχυση του όπλου!',
    broken: '{item} (εκτός χρήσης) :{str}',
  },
} satisfies Translation<typeof en, 'el'>;
