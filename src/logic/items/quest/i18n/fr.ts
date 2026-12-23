// fr 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 fr.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: "poussière d'os",
    info: "Ce tas de poussière cadavérique ne se démarque pas plus qu'un tas de poussière lambda. Mais bon, vous sentez qu'il vaudrait mieux vous en débarrasser au plus vite.",
  },
  DarkGold: {
    name: "minerai d'or sombre",
    info: "Ce métal est appelé or sombre non pas à cause de sa couleur (qui est la même que de l'or classique), mais parce qu'il fond à la lumière du soleil, le rendant inutile à la surface.",
  },
  DriedRose: {
    name: 'rose séchée',
  },
  DwarfToken: {
    name: 'jeton de nain',
    info: "De nombreux nains et beaucoup de leur grandes créations portent ces petites pièces de métal pour une raison inconnue. Peut-être est-ce un bijou ou une sorte de plaque d'identité. Les coutumes naines ont toujours été particulières.",
  },
  PhantomFish: {
    invisible: 'Vous voyez vos mains devenir invisibles !',
  },
  Pickaxe: {
    noVein: "Il n'y a aucune veine de minerai d'or noir à proximité",
    name: 'pioche',
  },
  RatSkull: {
    name: 'crâne de rat géant',
    info: "Cela aurait pu être un beau trophée de chasse, mais l'odeur qui s'en dégage est trop désagréable pour être accroché sur un mur.",
  },
} satisfies Translation<typeof en, 'fr'>;
