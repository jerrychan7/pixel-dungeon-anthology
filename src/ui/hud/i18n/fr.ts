// fr 的译文。取自 pd.ignore 下几个仓库的译文（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Toolbar: {
    examinePrompt: "Choisissez l'endroit à observer",
    wait: 'Attendre',
    search: 'fouiller',
    examine: 'Examiner',
    inventory: 'Inventaire',
  },
  QuickSlot: {
    selectItem: 'Choisissez un objet à mettre en raccourci',
  },
  Banner: {
    gameOver: 'Partie Terminée',
  },
  LootIndicator: {
    pickUp: 'Prendre',
  },
  StatusPane: {
    health: 'Santé',
  },
  Toast: {
    close: 'Fermer',
  },
} satisfies Translation<typeof en, 'fr'>;
