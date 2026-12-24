// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'héroe',
    levelUp: '¡Subes de nivel!',
    catchFire: '¡Te quemas!',
    paralysed: '¡La parálisis te impide moverte!',
    poisoned: '¡Te han envenenado!',
    ooze: 'El cieno cáustico te devora la carne. ¡Lávalo!',
    cantMove: '¡No puedes moverte!',
    weakened: '¡Te sientes débil!',
    blinded: '¡No ves nada!',
    furious: '¡La furia te invade!',
    furiousStatus: 'furioso',
    charmed: '¡Te han encantado!',
    crippled: '¡Te han lisiado!',
    bleeding: '¡Estás sangrando!',
    spinning: '¡Todo te da vueltas!',
    leave: 'Uno no se marcha de Pixel Dungeon así como así.',
    somethingElse: 'Hay algo más aquí',
    lockedChest: 'Este cofre está cerrado y no tienes la llave.',
    lockedDoor: 'No tienes una llave que encaje.',
    noticed: 'Has notado algo.',
    search: 'buscar',
    newLevel:
      '¡Has llegado al nivel {level}! Ahora tienes más salud y concentración. Te resulta más fácil acertar a los enemigos y esquivar sus ataques.',
    youNowHave: 'Has obtenido: {item}',
  },
  WndResurrect: {
    message:
      'Has muerto, pero se te ha dado otra oportunidad de vencer esta mazmorra. ¿La aprovecharás?',
    yes: 'Sí, ¡lucharé!',
    no: 'No, me rindo',
  },
  HeroClass: {
    warrior: 'guerrero',
    warriorPerk1: 'Los guerreros empiezan con 11 puntos de fuerza',
    warriorPerk2:
      'Los guerreros empiezan con una espada corta, que más tarde puede ser reforjada para mejorar otra arma cuerpo a cuerpo.',
    warriorPerk3: 'Los guerreros son menos eficientes con las armas arrojadizas.',
    warriorPerk4: 'Recuperan vida cuando comen algo de comida.',
    warriorPerk5: 'Pueden identificar la Poción de fuerza desde el principio.',
    mage: 'mago',
    magePerk1:
      'Los magos comienzan con una varita de proyectiles mágicos única. La varita puede ser "desencantada" para mejorar otra varita.',
    magePerk2: 'Los magos recargan sus varitas rápidamente.',
    magePerk3:
      'Cuando comen cualquier cosa se restaura 1 carga de todas las varitas del inventario.',
    magePerk4: 'Los magos pueden usar las varitas como armas cuerpo a cuerpo.',
    magePerk5: 'El pergamino de identificación es reconocido desde el principio.',
    rogue: 'pícaro',
    roguePerk1: 'Los pícaros empiezan con un Anillo de Sombras +1.',
    roguePerk2: 'Los pícaros identifican el tipo de un anillo al equipárselo.',
    roguePerk3:
      'Los pícaros son más eficientes con armaduras ligeras, y esquivan mejor cuando llevan una.',
    roguePerk4: 'Los pícaros son mejores identificando puertas secretas y trampas.',
    roguePerk5: 'Los pícaros aguantan más sin comer.',
    roguePerk6: 'El pergamino de mapeo mágico está identificado desde el principio.',
    huntress: 'cazadora',
    huntressPerk1: 'Las cazadoras empiezan con 15 puntos de vida.',
    huntressPerk2: 'Las cazadoras empiezan con un búmeran único que puede ser mejorado.',
    huntressPerk3:
      'Las cazadoras son mejores con armas arrojadizas, y ganan daño adicional por el exceso de fuerza al usarlas.',
    huntressPerk4: 'Las cazadoras ganan más vida con cada gota de rocío.',
    huntressPerk5:
      'Las cazadoras sienten a los monstruos cercanos incluso si están escondidos tras obstáculos.',
  },
  HeroSubClass: {
    gladiator: 'gladiador',
    gladiatorDesc:
      'Un ataque con éxito con un arma cuerpo a cuerpo permite al _Gladiador_ empezar un combo, con lo que cada golpe consecutivo causa más daño.',
    berserker: 'frenético',
    berserkerDesc:
      'Cuantos más enemigos rodean al _Frenético_, más rápido ataca. Cuando está seriamente herido, el _Frenético_ entra en un estado de furia salvaje que aumenta mucho el daño que causa.',
    warlock: 'brujo',
    warlockDesc:
      'Tras matar a un enemigo, el _Brujo_ consume su alma. Esto cura sus heridas y sacia su hambre.',
    battlemage: 'mago de batalla',
    battlemageDesc:
      'Cuando lucha con una varita, el _Mago de Batalla_ inflige daño adicional dependiendo del número de cargas actual. Cada golpe que acierta restaura 1 carga de su varita.',
    assassin: 'asesino',
    assassinDesc: 'Cuando ataca por sorpresa, el _Asesino_ inflige daño adicional a su objetivo.',
    freerunner: 'acróbata',
    freerunnerDesc:
      'El _Acróbata_ puede moverse casi el doble de rápido que la mayoría de monstruos. Cuando está corriendo es mucho más difícil acertarle. Para ello no puede llevar una carga excesiva ni estar famélico.',
    sniper: 'francotiradora',
    sniperDesc:
      'La _Francotiradora_ es capaz de detectar los puntos débiles de la armadura del enemigo, ignorándola cuando usa armas arrojadizas.',
    warden: 'guardabosques',
    wardenDesc:
      'Su fuerte conexión con la naturaleza permite a las _Guardabosques_ recolectar de las plantas semillas y alguna que otra gota de rocío. Además, pisar hierba alta les otorga un bonus de armadura temporal.',
  },
  Backpack: {
    name: 'mochila',
  },
} satisfies Translation<typeof en, 'es'>;
