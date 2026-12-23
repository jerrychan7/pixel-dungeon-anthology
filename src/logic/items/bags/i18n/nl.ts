// Nederlands。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 nl.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'sleutelring',
    info: 'Dit is een koperen sleutelring waarmee je al je sleutels apart van de rest van je bezittingen kunt bewaren.',
  },
  ScrollHolder: {
    name: 'rollenkoker',
    info: 'In deze buisvormige koker kun je zoveel rollen stoppen als je wilt. Het scheelt ruimte in je rugzak en beschermt rollen tegen vuur.',
  },
  SeedPouch: {
    name: 'zadenbuidel',
    info: 'Deze kleine fluwelen buidel kan elk aantal zaden bewaren. Erg handig.',
  },
  WandHolster: {
    name: 'toverstafhouder',
    info: 'Deze slanke houder is gemaakt van leer van een exotisch dier. Het maakt het mogelijk om tot {size} toverstaven compact bij je te dragen.',
  },
} satisfies Translation<typeof en, 'nl'>;
