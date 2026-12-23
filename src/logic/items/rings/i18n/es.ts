// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Ring: {
    identify: 'te has familiarizado suficientemente con tu {item} y lo identificas. Es {result}.',
    unequipTitle: 'Quitarse un anillo',
    unequipMessage:
      'Solo puedes llevar dos anillos a la vez. Quítate uno de los que tienes equipados.',
    known: 'Esto es un {item}',
    tightens: 'Tu {item} se aprieta dolorosamente alrededor de tu dedo',
    broken: '{item} (se rompió)',
    unknownName: 'anillo {gem}',
    unknownInfo:
      'Este anillo está adornado con una gran gema {gem} que brilla en la oscuridad. ¿Quién sabe qué efecto tendrá al usarlo?',
    onFinger: '{desc}\n\nLlevas en el dedo este anillo: {name}.',
    onFingerCursed:
      '{desc}\n\nLlevas en el dedo este anillo: {name}. Está maldito y no puedes quitártelo.',
    lurking: '{desc}\n\nPuedes sentir una malevolente magia acechando dentro del {name}.',
    gems: {
      diamond: 'de diamante',
      opal: 'de ópalo',
      garnet: 'de granate',
      ruby: 'de rubí',
      amethyst: 'de amatista',
      topaz: 'de topacio',
      onyx: 'de ónix',
      tourmaline: 'de turmalina',
      emerald: 'de esmeralda',
      sapphire: 'de zafiro',
      quartz: 'de cuarzo',
      agate: 'de ágata',
    },
  },
  RingOfAccuracy: {
    name: 'anillo de precisión',
    info: 'Este anillo aumenta la probabilidad de golpear al enemigo.',
  },
  RingOfDetection: {
    name: 'Anillo de Detección',
    info: 'Este anillo permitirá al portador detectar objetos secretos, como puertas y trampas, sin malgastar tiempo en buscar. Un anillo de detección degradado embotará tus sentidos, haciendo más difícil encontrar secretos por mucho que busques.',
  },
  RingOfElements: {
    name: 'anillo de los elementos',
    info: 'Este anillo te da protección ante diferentes elementos, como fuego, electricidad, gas... etc. Además reduce la duración de los efectos negativos.',
  },
  RingOfEvasion: {
    name: 'anillo de evasión',
    info: 'Este anillo aumenta la probabilidad de esquivar los ataques enemigos.',
  },
  RingOfHaggler: {
    name: 'Anillo del Regateador',
    info: 'De hecho este anillo no tiene ningún efecto mágico, pero demuestra a los tenderos y vendedores que el dueño del anillo es miembro del Gremio de los Ladrones. Normalmente estarán a favor de hacer un descuento a cambio de inmunidad temporal garantizada. Mejorar este anillo no dará ningún efecto adicional.',
  },
  RingOfHaste: {
    name: 'anillo de velocidad',
    info: 'Este anillo acelera el flujo del tiempo del portador, permitiéndole a uno llevar a cabo todas las acciones un poco más rápido.',
  },
  RingOfHerbalism: {
    name: 'Anillo del Herbalismo',
    info: 'Este anillo incrementa tus probabilidades de recoger rocío y semillas de la hierba que pises.',
  },
  RingOfMending: {
    name: 'Anillo de Remendadura',
    info: 'Este anillo incrementa las propiedades regenerativas del cuerpo, permitiéndole a uno recuperar la salud perdida a un ritmo acelerado. Los anillos degradados disminuirán o incluso detendrán la recuperación natural de salud.',
  },
  RingOfPower: {
    name: 'Anillo de Poder',
    info: 'Tus varitas se volverán más poderosas en el campo de energía que irradia este Anillo de Poder. Los anillos de poder degradados debilitarán tus varitas.',
  },
  RingOfSatiety: {
    name: 'Anillo de Saciedad',
    info: 'Llevando este anillo puedes aguantar más sin comer. Un Anillo de Saciedad degradado causará el efecto contrario.',
  },
  RingOfShadows: {
    name: 'Anillo de Sombras',
    info: 'Será menos probable que los enemigos te noten si llevas un Anillo de Sombras. Los anillos de sombras degradados alertarán a enemigos que de otra manera no hubieran notado tu presencia.',
  },
  RingOfThorns: {
    name: 'Anillo de Espinas',
    info: 'Aunque este anillo no provee de espinas reales, el enemigo que te ataque será herido con una fracción del daño que inflige. Mejorar este anillo no dará ventajas adicionales.',
  },
} satisfies Translation<typeof en, 'es'>;
