// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Hero: {
    name: 'tú',
    levelUp: '¡Subes de nivel!',
    catchFire: '¡Te quemas!',
    paralysed: '¡Estás paralizado!',
    poisoned: '¡Estás envenenado!',
    cantMove: '¡No puedes moverte!',
    weakened: '¡Te sientes debilitado!',
    blinded: '¡Estás cegado!',
    furious: '¡Te pones furioso!',
    furiousStatus: 'furioso',
    charmed: '¡Estás encantado!',
    crippled: '¡Estás lisiado!',
    bleeding: '¡Estás sangrando!',
    spinning: '¡Todo te da vueltas!',
    somethingElse: 'Hay algo más aquí',
    lockedChest: 'Este cofre está cerrado y no tienes la llave.',
    lockedDoor: 'No tienes una llave que encaje.',
    noticed: 'Has notado algo.',
  },
  WndResurrect: {
    yes: 'Si, ¡lucharé!',
    no: 'No, me rindo',
  },
  HeroClass: {
    warrior: 'guerrero',
    warriorPerk1: 'Los guerreros empiezan con 11 puntos de fuerza',
    warriorPerk2:
      'Los guerreros empiezan con una espada corta, que más tarde puede ser reforjada para mejorar otra arma cuerpo a cuerpo.',
    warriorPerk3: 'Los guerreros son menos eficientes con las armas arrojadizas.',
    warriorPerk4: 'Recuperan vida cuando comen algo de comida.',
    warriorPerk5: 'Pueden identificar Pociones de Fuerza desde el principio.',
    mage: 'mago',
    magePerk1:
      'Los magos comienzan con una varita única de Misiles mágicos. La varita puede ser "desencantada" para mejorar otra varita.',
    magePerk2: 'Los magos recargan sus varitas rápidamente.',
    magePerk3:
      'Cuando comen cualquier cosa se restaura 1 carga de todas las varitas  del inventario.',
    magePerk4: 'Los magos pueden usar las varitas como armas cuerpo a cuerpo.',
    magePerk5: 'Los pergaminos de identificación son reconocidos desde el principio.',
    rogue: 'pícaro',
    roguePerk1: 'Los granujas empiezan con un Anillo de las Sombras +1.',
    roguePerk4: 'Los granujas son mejores identificando puertas secretas y trampas.',
    roguePerk5: 'Los granujas aguantan más sin comer.',
    roguePerk6: 'Los Pergaminos de mapeo mágico son identificados desde el principio.',
    huntress: 'cazadora',
    huntressPerk1: 'Las cazadoras empiezan con 15 puntos de vida.',
    huntressPerk2: 'Las cazadoras empiezan con un boomerang que puede ser mejorado.',
    huntressPerk3:
      'Las cazadoras son mejores con armas arrojadizas, y ganan un bonus de daño al usarlas.',
    huntressPerk4: 'Las cazadoras ganan más vida con las gotas de rocío.',
    huntressPerk5:
      'Las cazadoras sienten a enemigos cercanos incluso si están escondidos tras obstáculos. ',
  },
  HeroSubClass: {
    gladiator: 'gladiador',
    gladiatorDesc:
      'Un ataque con exito con un arma cuerpo a cuerpo permite al _Gladiador_ empezar un combo, con lo que cada golpe consecutivo causa más daño.',
    berserker: 'frenético',
    berserkerDesc:
      'Cuando está seriamente herido, el _Berserker_ entra en un estado de furia salvaje que aumente el daño causado.',
    warlock: 'brujo',
    warlockDesc:
      'Tras matar a un enemigo el _Brujo_ consume su alma. Esto cura sus heridas y llena su estómago.',
    battlemage: 'mago de batalla',
    battlemageDesc:
      'Cuando lucha con una varita, el _Mago de Batalla_ inflige daño adicional dependiendo del número de cargas actual. Cada golpe consecutivo restaura 1 carga de su varita.',
    assassin: 'asesino',
    assassinDesc: 'Cuando ataca por sorpresa, el _Asesino_ inflige daño adicional a su objetivo.',
    freerunner: 'acróbata',
    freerunnerDesc:
      'El _Corredor_ puede moverse casi el doble de rápido que la mayoría de monstruos. Cuando está corriendo es más difícil acertarle. Para ello no puede estar impedido ni hambriento.',
    sniper: 'francotiradora',
    sniperDesc:
      'Los _Tiradores_  son capaces de detectar los puntos débiles de la armadura de su enemigo, ignorándola cuando usan armas arrojadizas.',
    warden: 'guardabosques',
    wardenDesc:
      'Su fuerte conexión con la naturaleza permite a los _Guardabosques_ recolectar gotas de rocío y semillas a partir de plantas. Además, pisar hierba alta les otorga un bonus de armadura temporal.',
  },
  Backpack: {
    name: 'mochila',
  },
} satisfies Translation<typeof en, 'es'>;
