// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'boomerang',
    info: "Ce projectile de bois plat et incurvé reviendra dans la main de son lanceur une fois jeté sur l'ennemi.",
  },
  CurareDart: {
    name: 'flèchette paralysante',
    info: 'Ces méchantes petites fléchettes font peu de dégâts, mais elles peuvent paralyser la cible et la laisser un moment impuissante et immobile.',
  },
  Dart: {
    name: 'fléchette',
    info: "Ces simples pointes de métal sont lestées pour voler droit et piquer leur proie d'un coup de poignet.",
  },
  IncendiaryDart: {
    name: 'fléchette incendiaire',
    info: 'Les pointes de chacune de ces flèchettes sont conçues pour se ficher dans la cible pendant que les composants instables explosent en flammes brillantes.',
  },
  Javelin: {
    name: 'javelot',
    info: 'Cette tige de métal est lestée pour garder sa pointe en avant quand elle fend les airs.',
  },
  MissileWeapon: {
    title: 'Arme à distance',
    yes: 'Oui, je sais ce que je fais',
    no: "Non, j'ai changé d'avis",
    sure: "Voulez vous vraiment vous en équiper en tant qu'arme de mêlée ?",
    average: '\n\nLes dommages moyens de cette arme sont de {damage} points par coup. ',
    encumbered:
      'Votre force insuffisante réduit la précision et la vitesse de vos attaques avec cette arme : {name}.',
    strong: 'Votre excès de force augmente les dégâts de vos attaques avec cette arme : {name}.',
    held: '\n\nVous tenez cette arme prête : {name}.',
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Ces étoiles de métal aux lames acérées infligent des dégâts considérables quand elles atteignent leur cible. On peut les lancer à un rythme très rapide.',
  },
  Tamahawk: {
    name: 'tomahawk',
    info: "Cette hache de jet n'est pas si lourde, mais il faut tout de même une force considérable pour la manier efficacement.",
  },
} satisfies Translation<typeof en, 'fr'>;
