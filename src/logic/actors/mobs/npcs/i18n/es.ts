// es 的译文。取自 pd.ignore 下几个仓库（均为 GPLv3），取用次序：shattered-pixel-dungeon（提交 0fbf411d7）、
// espd（提交 a370e2d7，只有简体中文）、remixed-dungeon（提交 b2a2e03d4）。每一条取自哪里见同目录的 es.sources.ts。2026-12-23 整理。

import type { en } from './en';
import type { Translation } from '@shared/i18n';

export default {
  Bee: {
    name: 'abeja dorada',
    desc: 'A pesar de su pequeño tamaño, las abejas doradas tienden a proteger a su amo ferozmente. Sin embargo, no viven mucho tiempo.',
  },
  Blacksmith: {
    name: 'herrero troll',
    gold1:
      '¡Eh, humano! ¿Quieres ser útil? Coge este pico y extrae algo de _mineral de oro oscuro_ para mi. _15 piezas_ deberían bastar. ¿Qué dices? ¿Qué como voy a pagarte? Serás avaricioso... \n Vale, vale, no tengo dinero, pero puedo forjar algo para ti. Siéntete afortunado, ya que soy el único herrero de por aquí.',
    blood1:
      '¡Eh, humano! ¿Quieres ser útil? Coge este pico y _mata a un murciélago_ con él. Necesito su sangre en la punta del pico. ¿Qué dices? ¿Qué como voy a pagarte? Serás avaricioso... \nVale, vale, no tengo dinero, pero puedo forjar algo para ti. Siéntete afortunado, ya que soy el único herrero de por aquí.',
    noPickaxe: '¡Dime que es una broma! ¡¿Dónde esta mi pico?!',
    gold2: 'Mineral de oro oscuro. 15 piezas. En serio, ¿es tan difícil?',
    blood2: 'Te dije que necesitaba la sangre del murciélago en el pico. ¡Venga, venga!',
    completed: 'Oh, has vuelto... Mejor tarde que nunca.',
    getLost: 'Estoy ocupado. ¡Pierdete!',
    looksBetter: 'tu {item} parece estar mejor ahora',
    differentItems: 'Selecciona 2 objetos diferentes, ¡no 2 veces el mismo objeto!',
    sameType: '¡Selecciona 2 objetos del mismo tipo!',
    identify: 'Necesito saber con qué estoy trabajando, ¡identifícalo primero!',
    cursed: '¡No trabajo con objetos malditos!',
    junk: 'Esto es basura, ¡es de una calidad pésima!',
    cannotReforge: '¡No puedo reforjar esos objetos!',
    desc: 'Este herrero troll es como cualquier otro troll: alto, musculoso y con una piel parecida a piedra en color y tacto. El herrero troll está trabajando con herramientas extremadamente pequeñas.',
  },
  Ghost: {
    name: 'fantasma triste',
    defenseVerb: 'esquivado',
    desc: 'El fantasma es apenas visible. Parece como un punto amorfo de luz tenue con una cara triste.',
    rose1:
      'Hola, aventurero... Una vez fui como tú: fuerte y con confianza... Y ahora estoy muerto... Pero no puedo dejar este lugar... No hasta que tenga mi _rosa marchita_... Es muy importante para mí... Un monstruo la robó de mi cuerpo...',
    rose2: 'Por favor... Ayúdame... _Encuentra la rosa_...',
    rose3:
      '¡Sí! ¡¡¡Sí!!! ¡Por favor dámela! Y podrás coger uno de estos objetos, quizás te sean útiles en tu viaje...',
    rat1: 'Hola aventurero... Una vez fui como tu, fuerte y seguro... Y ahora estoy muerto... Pero no puedo dejar este lugar... No hasta que tenga mi venganza... Mata a la _rata fétida_ que acabó conmigo...',
    rat2: 'Por favor... Ayúdame... _Mata a la abominación_...',
    rat3: '¡Sí! Esa horrible criatura está muerta y puedo descansar al fin... Por favor, coge uno de esos objetos, quizá te sean útiles en tu viaje...',
    curse1:
      'Hola, aventurero... Una vez fui como tú: fuerte y lleno de confianza... Y ahora estoy muerto... Pero no puedo dejar este lugar, porque me ata una horrible maldición... Por favor... Ayúdame... _Destruye la maldición_...',
    curse2:
      '¡Gracias, {hero}! La maldición se ha roto y por fin puedo descansar... Por favor, coge uno de estos objetos, quizá te sean útiles en tu viaje...',
    yes: 'Sí, lo haré por ti',
    no: 'No, no puedo ayudarte',
    weapon: 'arma de Fantasma',
    armor: 'armadura de Fantasma',
    farewell: '¡Hasta pronto aventurero!',
  },
  Imp: {
    name: 'diablillo ambicioso',
    defenseVerb: 'esquivado',
    desc: 'Los diablillos son demonios menores. No destacan por su fuerza ni por su talento mágico, pero son bastante inteligentes y sociales. Muchos diablillos prefieren vivir entre no-demonios.',
    golems1:
      '¿Eres un aventurero? ¡Me encantan los aventureros! Siempre puedes confiar en ellos si quieres matar algo. ¿Tengo razón? Por una recompensa, claro ;)\nEn mi caso, son _golems_ lo que hay que matar. Verás, voy a empezar un pequeño negocio aquí, ¡pero esos estúpidos golems son un problema para el negocio! Es muy difícil negociar con bultos de granito errantes, ¡malditos sean! Así que por favor, mata a... digamos _6 de ellos_ y te daré una recompensa.',
    monks1:
      '¿Eres un aventurero? ¡Me encantan los aventureros! Siempre puedes confiar en ellos si quieres matar algo. ¿Tengo razón? Por una recompensa, claro ;)\nEn mi caso quiero acabar con estos _monjes_. Verás, voy a empezar un pequeño negocio aquí, pero esos lunáticos nunca compran nada y espantan a otros clientes. Así que por favor, mata a...digamos _8 de ellos_ y te daré una recompensa.',
    golems2: '¿Cómo vas con tu safari de golems?',
    monks2:
      '¡Oh, sigues vivo! Ya sabía yo que tu kung-fu era fuerte!  ;) Pero no te olvides de coger esos simbolos de los monjes.',
    cya: '¡Nos vemos, {hero}!',
    hey: '¡Psst, {hero}!',
    message:
      '¡Oh sí! ¡Eres mi héroe!\nEn cuanto a tu recompensa, no tengo dinero ahora mismo, pero tengo algo mejor para ti. Este es el anillo de mi familia: mi abuelo lo tomó del dedo de un paladín muerto.',
    reward: 'Tomar el anillo',
  },
  ImpShopkeeper: {
    greetings: '¡Hola, amigo!',
    name: 'diablillo ambicioso',
    desc: 'Diablillos son demonios menores. Ellos no son notables ni por su fuerza, ni por su talento mágico, pero ellos son bastante inteligentes y sociales. Muchos diablillos prefieren vivir y hacer negocios entre no-demonios.',
  },
  MirrorImage: {
    name: 'reflejo',
    desc: 'La ilusión se parece a ti, pero es mas pálida y vibra un poco.',
  },
  RatKing: {
    name: 'rey rata',
    notSleeping: '¡No estoy durmiendo!',
    nonsense: '¿Qué? No tengo tiempo para este sinsentido. ¡Mi reino no se va a reinar solo!',
    desc: 'Esta rata es un poco más grande que una rata marsupial normal, y lleva una pequeña corona en la cabeza.',
  },
  Shopkeeper: {
    name: 'tendero',
    desc: 'Este tipo gordo parece más apropiado para un distrito de intercambio en una gran ciudad que para una mazmorra. Sus precios explican por qué prefiere hacer negocios aquí.',
  },
  Wandmaker: {
    name: 'viejo artesano de varitas',
    defenseVerb: 'absorbido',
    desc: 'Este viejo pero robusto caballero tiene una expresión un tanto confusa. Está protegido por un escudo mágico.',
    message:
      '¡Oh, veo que lo has conseguido! Espero que no te haya causado demasiados problemas. Como prometí, puedes escoger una de mis varitas de alta calidad.',
    battle: 'Varita de Batalla',
    nonBattle: 'Varita no de batalla',
    farewell: '¡Buena suerte en tu aventura, {hero}!',
    berry1:
      '¡Oh, qué agradable sorpresa conocer a alguien decente en un sitio así! He venido a buscar un ingrediente raro: una _semilla de Putrebaya_. Como uso magia, puedo defenderme de los monstruos de la zona, pero me pierdo enseguida, es muy embarazoso. ¿Quizá podrías ayudarme? Estaría encantado de pagar tu servicio con una de mis mejores varitas.',
    berry2:
      '¿Ha habido suerte con la _semilla de Putrebaya_, {hero}? ¿No? No te preocupes, no tengo prisa.',
    dust1:
      '¡Oh, qué agradable sorpresa conocer a alguien decente en un sitio así! He venido a buscar un ingrediente raro: _polvo cadavérico_. Se puede obtener de los restos de esqueletos, y hay bastantes en la mazmorra. Como uso magia, puedo defenderme de los monstruos de la zona, pero me pierdo enseguida, es muy embarazoso. ¿Quizá podrías ayudarme? Estaría encantado de pagar tu servicio con una de mis mejores varitas.',
    dust2:
      '¿Ha habido suerte con el _polvo cadavérico_, {hero}? Las pilas de huesos son los sitios más obvios donde buscar.',
    fish1:
      '¡Oh, qué agradable sorpresa encontrar a alguien decente en un sitio así! He venido a buscar un ingrediente raro: un _pez fantasma_. Se puede atrapar con las manos, pero es muy difícil verlo en el agua. Como uso magia, puedo defenderme bien de los monstruos de la zona, pero me pierdo enseguida, es muy embarazoso. ¿Quizá podrías ayudarme? Estaría encantado de pagar tu servicio con una de mis mejores varitas.',
    fish2:
      '¿Ha habido suerte con el _pez fantasma_, {hero}? Puedes intentar buscarlo en alguno de los estanques de por aquí.',
  },
} satisfies Translation<typeof en, 'es'>;
