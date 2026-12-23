// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Keyring: {
    name: 'anneau de clé',
    info: "C'est un anneau de clé en cuivre, qui vous permettra de transporter toutes vos clés séparément du reste de vos affaires.",
  },
  ScrollHolder: {
    name: 'étui à parchemins',
    info: "Vous pouvez placer n'importe quel nombre de parchemins dans ce contenant cylindrique. Cela économisera de la place dans votre sac à dos et épargnera vos parchemins du feu.",
  },
  SeedPouch: {
    name: 'Poche à graines',
    info: 'Cette petite poche en velours vous permet de stocker toutes vos graines. Très pratique.',
  },
  WandHolster: {
    name: 'Hotte à baguettes',
    info: "La fine hotte est faite du cuir d'un animal exotique. Elle vous permettra de porter jusqu'à {size} baguettes.",
  },
} satisfies Translation<typeof en, 'fr'>;
