// Italiano。取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、remixed-dungeon（提交 b2a2e03d4）（均为 GPLv3）。
// 每一条取自哪里见同目录的 it.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  GoldenKey: {
    name: "chiave d'oro",
    info: "Le tacche di questa chiave d'oro sono minute e intricate. Forse apre la serratura di qualche forziere?",
  },
  IronKey: {
    fromDepth: 'chiave di ferro dal piano {depth}',
    name: 'chiave di ferro',
    info: 'Le tacche di questa antica chiave di ferro sono consumate; il suo laccio di cuoio è logorato dal tempo. Quale porta potrebbe aprire?',
  },
  SkeletonKey: {
    name: 'chiave a teschio',
    info: "Questa chiave ha l'aria seria: la testa è a forma di teschio. Probabilmente apre una porta importante.",
  },
} satisfies Translation<typeof en, 'it'>;
