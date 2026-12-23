// 法语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 fr.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    unknown: "Vous ne savez pas ce qu'il y a ici.",
    nothing: "Il n'y a rien ici.",
    chest: 'Coffre',
    lockedChest: 'Coffre fermé à clé',
    tomb: 'Tombe',
    skeleton: 'Ossements',
    wontKnow:
      "Vous ne pourrez pas savoir ce qu'il y a dedans tant que vous ne l'aurez pas ouvert !",
    owner:
      "Cette tombe ancienne pourrait contenir quelque chose d'utile, cependant il est peu probable que son occupant apprécie qu'on la fouille.",
    remains:
      "Voilà tout ce qu'il reste d'un de vos prédécesseurs. Peut être qu'il serait utile de vérifier qu'il ne reste pas d'objet de valeur.",
  },
} satisfies Translation<typeof en, 'fr'>;
