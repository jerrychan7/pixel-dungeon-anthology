// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  CorpseDust: {
    name: 'polvo cadavérico',
    info: 'Este montón de polvo cadavérico no parece diferente de cualquier otra bola de polvo. Sin embargo, sabes de alguna manera que cuanto antes te deshagas de él, mejor.',
  },
  DarkGold: {
    name: 'mineral de oro oscuro',
    info: 'A este metal se le llama oscuro, no por su color (que es el mismo que el del oro normal), sino porque se funde al exponerlo a la luz del día, haciéndolo inútil en la superficie.',
  },
  DriedRose: {
    name: 'rosa marchita',
    info: 'Esta rosa se secó hace mucho, pero de alguna manera aún conserva sus pétalos.',
  },
  DwarfToken: {
    name: 'token de enano',
    info: 'Muchos enanos y algunas de sus mayores creaciones llevan estas pequeñas piezas de metal de propósito desconocido. Tal vez son joyería o algún tipo de identificación. Los enanos son gente extraña.',
  },
  PhantomFish: {
    name: 'pez fantasma',
    invisible: '¡Ves tus manos volverse invisibles!',
    info: 'Apenas puedes ver este pequeño pez translúcido en el aire. En el agua se vuelve prácticamente invisible.',
  },
  Pickaxe: {
    noVein: 'No hay ninguna veta de oro oscuro cerca',
    name: 'pico',
    info: 'Es una herramienta grande y robusta para romper rocas. Probablemente pueda usarse como arma.',
  },
  RatSkull: {
    name: 'cráneo de rata gigante',
    info: 'Podría ser un buen trofeo de caza, pero huele demasiado mal como para colgarlo en una pared.',
  },
} satisfies Translation<typeof en, 'es'>;
