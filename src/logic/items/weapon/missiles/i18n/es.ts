// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Boomerang: {
    name: 'búmeran',
    info: 'Arrojado al enemigo, este proyectil de madera curvada volverá a las manos del lanzador.',
  },
  CurareDart: {
    name: 'dardo paralizante',
  },
  Dart: {
    name: 'dardo',
  },
  IncendiaryDart: {
    name: 'dardo incendiario',
    info: 'La punta de cada uno de estos dardos está diseñada para pegarse a su objetivo mientras que los componentes inestables que lleva en la cola explotan en brillantes llamas.',
  },
  Javelin: {
    name: 'jabalina',
  },
  MissileWeapon: {
    title: 'arma a distancia',
    yes: 'Sí, se lo que estoy haciendo',
    no: 'No, he cambiado de opinión',
    sure: '¿De verdad quieres equiparla como arma cuerpo a cuerpo?',
    average: '\n\nEl daño promedio de esta arma de {damage} puntos por golpe. ',
    encumbered:
      'Dado que no tienes la fuerza necesaria, tu puntería y tu velocidad de ataque con {name} ha disminuido.',
    strong: 'Gracias a tu gran fuerza, tu daño de ataque con {name} ha aumentado.',
    held: '\n\nSostienes la {name} preparada.',
  },
  Tamahawk: {
    name: 'hacha arrojadiza',
  },
} satisfies Translation<typeof en, 'es'>;
