// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    info: "Ce projectile de bois plat et incurvé reviendra dans la main de son lanceur une fois jeté sur l'ennemi.",
  },
  CurareDart: {
    name: 'flèchette paralysante',
  },
  Dart: {
    name: 'fléchette',
  },
  IncendiaryDart: {
    name: 'fléchette incendiaire',
    info: 'Les pointes de chacune de ces flèchettes sont conçues pour se ficher dans la cible pendant que les composants instables explosent en flammes brillantes.',
  },
  Javelin: {
    name: 'javelot',
  },
  MissileWeapon: {
    title: 'Arme à distance',
    yes: 'Oui, je sais ce que je fais',
    no: "Non, j'ai changé d'avis",
    sure: "Voulez vous vraiment vous en équiper en tant qu'arme de mêlée ?",
    average: '\n\nLes dommages moyens de cette arme sont de {damage} points par coup. ',
    encumbered:
      'A cause de votre manque de force, la précision et la vitesse de vos coups avec ce {name} diminuent.',
    strong:
      'Grâce à votre excès de force les dommages de vos attaques avec ce {name} sont augmentés.',
    held: "\n\nVous maintenez le {name} prête à l'emploi.",
  },
} satisfies Translation<typeof en, 'fr'>;
