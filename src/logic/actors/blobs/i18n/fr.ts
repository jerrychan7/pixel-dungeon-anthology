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
  SacrificialFire: {
    worthy: '« Votre sacrifice est digne... » ',
    unworthy: '« Votre sacrifice est indigne... » ',
    reward: '« Votre sacrifice est digne, et vous aussi ! » ',
    tileDesc:
      'Un feu sacrificiel brûle ici. Toute créature touchée par ce feu est marquée comme offrande aux esprits du donjon.',
  },
  Marked: {
    name: 'marqué pour le sacrifice',
  },
  ToxicGas: {
    tileDesc: 'Un nuage verdâtre empli de gaz toxique tourbillonne ici.',
    died: 'Vous avez succombé à un gaz toxique...',
  },
  WaterOfAwareness: {
    procced:
      "En buvant une gorgée, vous sentez le savoir affluer dans votre esprit. Vous savez maintenant tout de vos objets équipés. Vous percevez aussi tous les objets de l'étage et connaissez tous ses secrets.",
    tileDesc:
      "Le pouvoir du savoir rayonne de l'eau de ce puits. Prenez-en une gorgée pour révéler tous les secrets des objets équipés.",
  },
  WaterOfHealth: {
    procced: 'En buvant une gorgée, vous sentez vos blessures guérir complètement.',
    tileDesc:
      "Le pouvoir de la santé rayonne de l'eau de ce puits. Prenez-en une gorgée pour soigner vos blessures et calmer votre faim.",
  },
  WaterOfTransmutation: {
    procced: 'En buvant une gorgée, vous sentez que quelque chose change en vous.',
    tileDesc:
      "Le pouvoir du changement rayonne de l'eau de ce puits. Jetez-y un objet pour le transformer en autre chose.",
  },
  Web: {
    tileDesc: "Tout est couvert d'une toile épaisse ici.",
  },
} satisfies Translation<typeof en, 'fr'>;
