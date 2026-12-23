// 西班牙语。取自 pd.ignore 下的 shattered-pixel-dungeon（提交 0fbf411d7）和 remixed-dungeon（提交 b2a2e03d4），均为 GPLv3。
// 每一条取自哪里见同目录的 es.sources.ts。没有译文的键显示英文。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Sign: {
    deadEnd: '¡¿Qué haces aquí?!',
    tip1: 'No sobreestimes tu fuerza, usa armas y armaduras que puedas manejar.',
    tip2: 'No todas las puertas en el calabozo son visibles a primera vista. Si estas atascado, busca puertas escondidas.',
    tip3: 'Recuerda que aumentar tu fuerza no es la única manera de acceder a mejor equipamiento, puedes ir por el otro lado bajando su requisito de fuerza con Pergaminos de Mejora.',
    tip4: 'Puedes gastar tu oro en las tiendas de los niveles más profundos de la mazmorra. La primera está en el nivel 6.',
    tip5: '¡Cuidado con Gú!',
    tip6: 'Pixel-Mart - todo lo que necesitas para una aventura exitosa!',
    tip7: 'Identifica tus pociones y pergaminos tan pronto como puedas. No los uses en el momento que en serio los necesites.',
    tip8: 'Estar hambriento no duele, pero estar famélico sí.',
    tip9: 'Los ataques sorpresa tienen más probabilidades de acertar. Por ejemplo, puedes emboscar a tu enemigo detrás de una puerta cerrada cuando sepas que se acerca.',
    tip10: '¡No dejes salir a el Tengu!',
    tip11: 'Pixel-Mart. Gasta dinero. Vive por más.',
    tip12:
      'Cuando te ataquen varios monstruos al mismo tiempo, intenta retirarte detrás de una puerta.',
    tip13: 'Si estás ardiendo mientras levitas, no puedes apagar el fuego en el agua.',
    tip14:
      'No tiene sentido poseer más de un Ankh al mismo tiempo, porque los perderá al resucitar.',
    tip15:
      '¡PELIGRO! ¡La maquinaria pesada puede causar lesiones, pérdida de extremidades o la muerte!',
    tip16: 'Pixel-Mart. Una vida más segura en el calabozo.',
    tip17:
      'Cuando actualizas un arma encantada, existe la posibilidad de destruir ese encantamiento.',
    tip18:
      'Las armas y las armaduras se deterioran más rápido que las varitas y los anillos, pero hay más maneras de arreglarlas.',
    tip19:
      'La única forma de obtener un pergamino de aniquilación es recibirlo como regalo de los espíritus de la mazmorra.',
    tip20: '¡No se permiten armas en presencia de Su Majestad!',
    tip21: 'Pixel-Mart. Precios especiales para cazadores de demonios!',
    burn: 'Al intentar leer la señal, esta estalla en llamas verdosas.',
  },
  Chasm: {
    title: 'Abismo',
    yes: 'Si, sé lo que hago',
    no: 'No, he cambiado de idea',
    jump: '¿De verdad quieres saltar al abismo? Probablemente morirás.',
    onDeath: 'Has muerto por la caída...',
  },
  AlchemyPot: {
    selectSeed: 'Selecciona la semilla que lanzar',
  },
} satisfies Translation<typeof en, 'es'>;
