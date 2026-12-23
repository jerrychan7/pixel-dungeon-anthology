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
    info: 'Estos pequeños y malvados dardos no hacen mucho daño, pero pueden paralizar al objetivo dejándolo indefenso y sin movimiento por algún tiempo.',
  },
  Dart: {
    name: 'dardo',
    info: 'Estas sencillas púas de metal están contrapesadas para volar rectas y clavarse en su presa con un golpe de muñeca.',
  },
  IncendiaryDart: {
    name: 'dardo incendiario',
    info: 'La punta de cada uno de estos dardos está diseñada para pegarse a su objetivo mientras que los componentes inestables que lleva en la cola explotan en brillantes llamas.',
  },
  Javelin: {
    name: 'jabalina',
    info: 'Esta arma metálica está diseñada para mantener la punta por delante mientras viaja por el aire.',
  },
  MissileWeapon: {
    title: 'arma a distancia',
    yes: 'Sí, se lo que estoy haciendo',
    no: 'No, he cambiado de opinión',
    sure: '¿De verdad quieres equiparla como arma cuerpo a cuerpo?',
    average: '\n\nEl daño promedio de esta arma es de {damage} puntos por golpe. ',
    encumbered:
      'Como no tienes la fuerza necesaria, tu precisión y tu velocidad de ataque disminuyen con este objeto: {name}.',
    strong: 'Gracias a tu gran fuerza, tu daño de ataque con {name} ha aumentado.',
    held: '\n\nSostienes la {name} preparada.',
  },
  Shuriken: {
    name: 'shuriken',
    info: 'Estas piezas de metal con forma de estrella y afiladas como cuchillas hacen un daño significativo al golpear a un enemigo. Pueden lanzarse a mucha velocidad.',
  },
  Tamahawk: {
    name: 'hacha arrojadiza',
    info: 'Esta hacha arrojadiza no es demasiado pesada, pero aun así requiere bastante fuerza para ser usada efectivamente.',
  },
} satisfies Translation<typeof en, 'es'>;
