// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Armor: {
    equipCursed: 'tu {item} se encoge alrededor de ti dolorosamente',
    identify: 'te has familiarizado con {item} y la identificas. Es {result}.',
    incompatible:
      '¡La interacción de diferentes tipos de magia ha borrado el glifo de esta armadura!',
    enchanted: 'Está encantada.',
    absorb: '\n\nEsta {name} absorbe hasta {absorb} puntos de daño por ataque. ',
    encumberedWorn:
      '\n\nDado que no tienes la fuerza necesaria, tu velocidad de movimiento y tu defensa se han reducido. ',
    encumberedUnworn:
      '\n\nDado que no tienes la fuerza necesaria, esta armadura reducirá tu velocidad de movimiento y tu defensa. ',
    typical:
      '\n\nLa típica {name} te protege de hasta {absorb} puntos de daño por ataque y requiere {str} puntos de fuerza. ',
    tooHeavy: 'Probablemente esta armadura pese demasiado para ti. ',
    wearing: '\n\nEstás vistiendo una {name}.',
    wearingCursed: '\n\nEstás vistiendo una {name}, y como esta maldita, no puedes quitártela.',
    lurking: '\n\nPuedes sentir una malevolente magia acechando dentro de la {name}.',
  },
  ClassArmor: {
    lowHealth: '¡Tu vida es demasiado baja!',
    notEquipped: '¡Necesitas ponerte esta armadura para usar su poder especial!',
    info: '¡Esta cosa es increíble!',
  },
  ClothArmor: {
    name: 'armadura de tela',
    info: 'Esta armadura liviana ofrece protección básica.',
  },
  HuntressArmor: {
    noEnemies: 'No hay enemigos a la vista',
    notHuntress: '¡Sólo las cazadoras pueden usar esta armadura!',
    name: 'capa de cazadora',
    info: 'Una cazadora vestida con esta capa puede crear un abanico de cuchillas espectrales. Cada cuchilla fijará a un enemigo del campo de visión de la cazadora, inflingiéndole una cantidad de daño que dependerá del arma que lleve equipada.',
  },
  LeatherArmor: {
    name: 'armadura de cuero',
    info: 'Armadura hecha de piel curtida de monstruo. No es tan liviana como una armadura de tela, pero proporciona una mejor protección.',
  },
  MageArmor: {
    notMage: '¡Sólo los magos pueden usar esta armadura!',
    name: 'túnica de mago',
  },
  MailArmor: {
    name: 'armadura de malla',
    info: 'Eslabones de metal entrelazados conforman una fuerte pero flexible armadura.',
  },
  PlateArmor: {
    name: 'armadura laminada',
    info: 'Enormes láminas de metal se unen formando un traje que brinda una protección incomparable a cualquier aventurero lo suficientemente fuerte como para soportar su asombroso peso.',
  },
  RogueArmor: {
    fov: 'Sólo puedes saltar a una casilla vacía de tu campo de visión',
    notRogue: '¡Sólo los granujas puede usar esta armadura!',
    name: 'ropa de granuja',
    prompt: 'Escoge dónde quieres saltar',
  },
  ScaleArmor: {
    name: 'armadura de escamas',
    info: 'Las escamas metálicas cosidas en un chaleco de cuero crean una flexible, pero protectora armadura.',
  },
  WarriorArmor: {
    notWarrior: '¡Sólo los guerreros pueden usar esta armadura!',
    name: 'armadura de guerrero',
    prompt: 'Escoge una dirección para saltar',
  },
} satisfies Translation<typeof en, 'es'>;
