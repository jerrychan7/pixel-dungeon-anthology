// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  ChargrilledMeat: {
    name: 'carne tierna',
    info: 'Parece un filete decente comestible.',
  },
  Food: {
    eaten: '¡La comida estaba deliciosa!',
    name: 'ración de comida',
    info: 'Nada lujoso aquí: carne seca, algunas galletas - cosas así.',
  },
  FrozenCarpaccio: {
    name: 'carpaccio congelado',
    invisible: '¡Ves tus manos volverse invisibles!',
    refresh: '¡Refrescante!',
    better: '¡Te sientes mejor!',
  },
  MysteryMeat: {
    name: 'carne misteriosa',
    eaten: 'La comida supo... extraña.',
    hot: '¡Oh, está caliente!',
    legs: '¡No puedes sentir tus piernas!',
    notWell: 'No te sientes bien.',
    stuffed: 'Estás lleno.',
    info: '¡Come bajo tu propio riesgo!',
  },
  OverpricedRation: {
    name: 'ración de comida demasiado cara',
    info: 'Es exactamente igual que una ración de comida, pero más pequeña.',
  },
  Pasty: {
    name: 'empanada',
  },
} satisfies Translation<typeof en, 'es'>;
