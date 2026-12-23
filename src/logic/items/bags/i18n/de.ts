// de 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 de.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'Schlüsselbund',
    info: 'Das ist ein Schlüsselbund aus Kupfer, der all deine Schlüssel separat zusammenhält.',
  },
  ScrollHolder: {
    name: 'Schriftrollen-Rolle',
    info: 'Du kannst eine beliebige Anzahl an Schriftrollen in diesem röhrenförmigen Behälter aufbewahren. Es spart Platz und beschützt die Schriftrollen vor Feuer.',
  },
  SeedPouch: {
    name: 'Samenbeutel',
    info: 'Dieser kleine Samtbeutel bewahrt alle deine Samen auf. Sehr praktisch.',
  },
  WandHolster: {
    name: 'Stabtasche',
    info: 'Dieser schmale Behälter ist aus Leder von einem exotischen Tier. Er erlaubt es dir {size} Zauberstäbe zu tragen.',
  },
} satisfies Translation<typeof en, 'de'>;
