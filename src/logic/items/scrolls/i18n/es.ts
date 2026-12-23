// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3）：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7）、remixed-dungeon（提交 b2a2e03d4）。
// 每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Scroll: {
    blinded: 'No puedes leer un pergamino estando cegado.',
    unknownName: 'pergamino "{rune}"',
    unknownInfo:
      'Este pergamino es indescifrable, y porta el título de la runa {rune}. ¿Quién sabe qué hará cuando se lea en voz alta?',
  },
  InventoryScroll: {
    warning: '¿De verdad quieres cancelar el uso de este pergamino? Se consumirá de todas formas.',
    yes: 'Sí, estoy seguro.',
    no: 'No, he cambiado de idea',
    title: 'Selecciona un objeto',
  },
  ScrollOfChallenge: {
    name: 'Pergamino de Desafío',
    roar: '¡El pergamino emite un rugido desafiante que resuena por toda la mazmorra!',
    info: 'Cuando se lea en voz alta, este pergamino emitirá un rugido desafiante que despertará a todos los monstruos y los conducirá a la posición del lector.',
  },
  ScrollOfEnchantment: {
    glows: 'un objeto tuyo brilla en la oscuridad: {item}',
    name: 'pergamino de encantamiento',
    title: 'Elige un objeto que encantar',
    info: 'Este pergamino puede imbuir un arma o una armadura con un encantamiento aleatorio, otorgándole un poder especial.',
  },
  ScrollOfIdentify: {
    name: 'pergamino de identificación',
    title: 'Selecciona el objeto a identificar',
    itIs: 'Es {item}',
    info: 'Revela permanentemente todos los secretos de un objeto.',
  },
  ScrollOfLullaby: {
    name: 'pergamino de canción de cuna',
    melody: 'El pergamino emite una melodía tranquilizadora.',
    one: '{name}: ¡la melodía tranquilizadora del pergamino le hace dormir!',
    many: '¡El pergamino emite una melodía tranquilizadora y los monstruos se duermen!',
    info: 'Una melodía tranquilizadora sumirá en un sueño profundo a todas las criaturas en tu campo de visión, permitiéndote efectuar un ataque por sorpresa sobre ellas.',
  },
  ScrollOfMagicMapping: {
    layout: 'Ahora eres consciente del mapeado de este piso.',
    name: 'pergamino de mapeo mágico',
    info: 'Cuando se lea este pergamino, se grabará en tu memoria una imagen de claridad cristalina, alertándote sobre el mapeado de este piso y revelando todos los secretos ocultos. Las ubicaciones de los ítems y criaturas seguirán siendo desconocidas.',
  },
  ScrollOfMirrorImage: {
    name: 'pergamino de reflejo',
    info: 'El encantamiento de este pergamino creará gemelos ilusorios del lector, los cuales perseguirán a sus enemigos.',
  },
  ScrollOfPsionicBlast: {
    name: 'Pergamino de estallido Psiónico',
    info: 'Este pergamino contiene energía destructiva, que puede ser canalizada psiónicamente para infligir daño masivo a todas las criaturas que estén en tu campo visual. Además, un destello de luz cegará temporalmente a todos los que estén en el área de efecto, incluyendo al lector del pergamino.',
  },
  ScrollOfRecharging: {
    name: 'pergamino de recarga',
    nothing: 'Una oleada de energía recorre tu mochila, pero no pasa nada',
    info: 'Al ser liberado, el poder en bruto de este pergamino recargará al máximo todas las varitas del lector.',
    charged: {
      one: 'Una oleada de energía recorre tu mochila, recargando tu varita',
      other: 'Una oleada de energía recorre tu mochila, recargando tus varitas',
    },
  },
  ScrollOfRemoveCurse: {
    cleansed: 'Tu mochila brilla con una luz purificadora, y una energía malévola se dispersa.',
    notCleansed: 'Tu mochila brilla con una luz purificadora, pero no pasa nada.',
    name: 'pergamino de eliminar maldición',
    info: 'El encantamiento en este pergamino eliminará instantáneamente cualquier encantamiento maligno que te impida deshacerte de tus armas, armaduras, anillos y objetos.',
  },
  ScrollOfTeleportation: {
    teleported: 'En un abrir y cerrar de ojos, fuiste teletransportado a otra ubicación del piso.',
    noTeleport: '¡La fuerte aura mágica de este lugar impide que te teletransportes!',
    name: 'pergamino de teletransporte',
    info: 'El hechizo en este pergamino transporta instantáneamente al lector a un lugar al azar en el piso actual de la mazmorra. Puede ser utilizado para escapar de una situación peligrosa, pero un lector poco afortunado podría transportarse a sí mismo a un lugar aún más peligroso.',
  },
  ScrollOfTerror: {
    name: 'pergamino de terror',
    flash: 'El pergamino emite un brillante resplandor de luz roja.',
    one: '{name}: ¡huye ante el brillante resplandor rojo del pergamino!',
    many: '¡El pergamino emite un brillante resplandor de luz roja y los monstruos huyen!',
    info: 'Un destello de luz roja abrumará a todas las criaturas en tu campo visual, aterrorizándolas y haciendo que se den la vuelta y huyan. Atacar a un enemigo que está huyendo disipará el efecto.',
  },
  ScrollOfUpgrade: {
    looksBetter: 'tu {item} ciertamente se ve mejor ahora',
    name: 'pergamino de mejora',
    title: 'Selecciona un objeto para mejorarlo',
    info: 'Este pergamino mejorará un solo objeto, aumentando su calidad. Una varita incrementará su poder y su número de cargas; un arma infligirá más daño o será más precisa; una armadura desviará golpes adicionales; el efecto de un anillo se intensificará. Además, las armas y armaduras requerirán menos fuerza para usarlas, y cualquier maldición en el objeto será eliminada.',
  },
  ScrollOfWipeOut: {
    blinded: 'No puedes leer un pergamino estando cegado.',
    name: 'pergamino de aniquilación',
    info: 'Lee este pergamino para desatar la ira de los espíritus de la mazmorra y matar todo lo que hay en el piso actual. Bueno, casi todo. Puede que algunas de las criaturas más poderosas no se vean afectadas.',
  },
} satisfies Translation<typeof en, 'es'>;
