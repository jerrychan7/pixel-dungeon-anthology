// 西班牙语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 es.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  describeCell: {
    crystalChest: 'Cofre de cristal',
    inside: 'Dentro puedes ver {item}, pero para abrir el cofre necesitas una llave dorada.',
    unknown: 'No sabes lo que hay ahí.',
    nothing: 'No hay nada aquí.',
    sale: 'EN VENTA: {item} - {price} de oro',
    chest: 'Cofre',
    lockedChest: 'Cofre cerrado con llave',
    tomb: 'Tumba',
    skeleton: 'Restos de huesos',
    wontKnow: '¡No sabrás lo que hay dentro hasta que lo abras!',
    owner:
      'Esta antigua tumba puede contener algo útil. Pero seguramente a su dueño no le gustará que la mires.',
    remains:
      'Esto es todo lo que queda de uno de tus predecesores. Quizás merece la pena comprobar si hay algo de valor.',
    needKey:
      '¡No sabrás lo que hay dentro hasta que lo abras! Pero para abrirlo necesitas una llave dorada.',
    mobStatus: '{status}.',
  },
  heroSheet: {
    title: 'Nivel {level} {className}',
  },
} satisfies Translation<typeof en, 'es'>;
