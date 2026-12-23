// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Weapon: {
    identify:
      'Je bent nu vertrouwd genoeg met je wapen ({item}) om het te identificeren. Het is: {result}.',
    incompatible:
      'Interactie van verschillende soorten magie heeft de betovering van dit wapen ongedaan gemaakt!',
    broken: '{item} (kapot) :{str}',
  },
} satisfies Translation<typeof en, 'nl'>;
