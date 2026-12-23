// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: "poussière d'os",
    info: "Ce tas de poussière d'os ne se démarque pas plus qu'un tas de poussière lambda. Mais bon, vous sentez qu'il vaudrait mieux vous en débarrasser au plus vite.",
  },
  DarkGold: {
    name: "minerai d'or sombre",
    info: "Ce métal est appelé or sombre non pas à cause de sa couleur (qui est la même que de l'or classique), mais parce qu'il fond à la lumière du soleil, le rendant inutile à la surface.",
  },
  DriedRose: {
    name: 'rose séchée',
    info: 'La rose a séché depuis longtemps, mais elle a gardé tous ses pétales on ne sait comment.',
  },
  DwarfToken: {
    name: 'jeton de nain',
    info: "De nombreux nains et beaucoup de leur grandes créations portent ces petites pièces de métal pour une raison inconnue. Peut-être est-ce un bijou ou une sorte de plaque d'identité. Les coutumes naines ont toujours été particulières.",
  },
  PhantomFish: {
    name: 'poisson fantôme',
    invisible: 'Vous voyez vos mains devenir invisibles !',
    info: "On distingue à peine ce minuscule poisson translucide à l'air libre. Dans l'eau, il devient pour ainsi dire invisible.",
  },
  Pickaxe: {
    noVein: "Il n'y a aucune veine de minerai d'or noir à proximité",
    name: 'pioche',
    info: "Un outil grand et robuste pour casser la roche. Il pourrait sans doute servir d'arme.",
  },
  RatSkull: {
    name: 'crâne de rat géant',
    info: "Cela aurait pu être un beau trophée de chasse, mais l'odeur qui s'en dégage est trop désagréable pour être accroché sur un mur.",
  },
} satisfies Translation<typeof en, 'fr'>;
