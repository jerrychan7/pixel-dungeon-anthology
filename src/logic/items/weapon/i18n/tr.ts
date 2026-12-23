// Türkçe。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 tr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify: '{item} artık tanımlayacak kadar tanıdık geliyor. Sonuç: {result}.',
    incompatible: 'Farklı büyü türlerinin etkileşimi bu silahın efsununu bozdu!',
    broken: 'kırık {item} :{str}',
  },
} satisfies Translation<typeof en, 'tr'>;
