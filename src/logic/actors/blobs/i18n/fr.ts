// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ConfusionGas: {
    tileDesc: 'Un nuage de gaz de confusion tourbillonne à cet endroit.',
  },
  Fire: {
    tileDesc: 'Un incendie fait rage ici.',
  },
  Foliage: {
    tileDesc: 'Des rayons lumineux percent les ténèbres du jardin souterrain.',
  },
  ParalyticGas: {
    tileDesc: 'Un nuage de gaz paralysant tourbillonne ici.',
  },
  ToxicGas: {
    tileDesc: 'Un nuage verdâtre empli de gaz toxique tourbillonne ici.',
  },
  WaterOfHealth: {
    procced: 'Alors que vous buvez une gorgée, vos blessures guérissent complètement.',
  },
  WaterOfTransmutation: {
    tileDesc:
      "Le pouvoir du changement rayonne de l'eau de ce puits. Jetez y un objet pour le transformer en autre chose.",
  },
  Web: {
    tileDesc: "Tout est couvert d'une toile épaisse ici",
  },
} satisfies Translation<typeof en, 'fr'>;
